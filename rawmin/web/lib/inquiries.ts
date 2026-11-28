import { isPostgresConfigured, queryPostgres, initPostgresSchema } from "./db";

export type InquiryInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  country?: string;
  category?: string;
  lookingFor?: string;
  quantity?: string;
  message: string;
  referenceFile?: string;
};

export type Inquiry = InquiryInput & {
  id: string | number;
  createdAt: string;
  emailStatus?: "sent" | "failed" | "pending";
  status?: string;
};

type Result = { ok: true; spam: boolean; data: InquiryInput } | { ok: false; error: string };

// In-memory development store used ONLY when DATABASE_URL is not configured during offline local testing
const devInquiries = new Map<string | number, Inquiry>();

const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function validate(body: unknown): Result {
  const b = (body ?? {}) as Record<string, unknown>;
  // Honeypot check
  if (s(b.website, 200)) {
    return {
      ok: true,
      spam: true,
      data: { name: "", company: "", email: "", phone: "", message: "" },
    };
  }

  const data: InquiryInput = {
    name: s(b.name, 120),
    company: s(b.company, 160),
    email: s(b.email, 160),
    phone: s(b.phone, 40),
    country: s(b.country, 100) || "India",
    category: s(b.category, 100) || "General",
    lookingFor: s(b.lookingFor, 120) || "Custom Formulation",
    quantity: s(b.quantity, 100),
    message: s(b.message, 3000),
    referenceFile: s(b.referenceFile, 255),
  };

  if (data.name.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!data.company) return { ok: false, error: "Please enter your company or brand name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { ok: false, error: "Please enter a valid email address." };
  if (data.phone.length < 6) return { ok: false, error: "Please enter a valid phone number." };
  if (data.message.length < 3) return { ok: false, error: "Please tell us your product requirements." };

  return { ok: true, spam: false, data };
}

export async function isDuplicateSubmission(email: string, phone: string, message: string): Promise<boolean> {
  // 1. PostgreSQL check (Workers / Production / Staging)
  if (isPostgresConfigured()) {
    try {
      await initPostgresSchema();
      const result = await queryPostgres(
        `SELECT id FROM enquiries
         WHERE email = $1 AND phone = $2 AND message = $3
         AND created_at >= NOW() - INTERVAL '5 minutes'
         LIMIT 1`,
        [email, phone, message]
      );
      return (result.rowCount ?? 0) > 0;
    } catch (pgErr) {
      console.error("[PG DEDUP CHECK ERROR]", pgErr);
      if (process.env.NODE_ENV === "production") {
        throw pgErr;
      }
    }
  }

  // 2. Development In-Memory Deduplication
  const fiveMinAgo = Date.now() - 5 * 60 * 1000;
  for (const item of devInquiries.values()) {
    if (
      item.email === email &&
      item.phone === phone &&
      item.message === message &&
      new Date(item.createdAt).getTime() >= fiveMinAgo
    ) {
      return true;
    }
  }

  return false;
}

export async function saveInquiry(d: InquiryInput): Promise<Inquiry> {
  const now = new Date().toISOString();

  // 1. PostgreSQL Persistence Layer (Cloudflare Workers, Staging & Production)
  if (isPostgresConfigured()) {
    await initPostgresSchema();
    const result = await queryPostgres(
      `INSERT INTO enquiries (
        full_name, company, email, phone, country,
        product_category, service_type, quantity, message,
        status, quotation_sent, consent, email_status,
        created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'new', false, false, 'pending', NOW(), NOW())
      RETURNING id, created_at`,
      [
        d.name,
        d.company,
        d.email,
        d.phone,
        d.country || "India",
        d.category || "General",
        d.lookingFor || "Custom Formulation",
        d.quantity || "",
        d.message,
      ]
    );

    const row = result.rows[0];
    const rec: Inquiry = {
      id: row.id,
      createdAt: row.created_at ? new Date(row.created_at).toISOString() : now,
      emailStatus: "pending",
      status: "new",
      ...d,
    };
    return rec;
  }

  // 2. Production Environment Guard
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_DEV_FALLBACK !== "true") {
    throw new Error(
      "[DATABASE CONFIG ERROR] DATABASE_URL (or Hyperdrive binding) is strictly required in production/staging environments."
    );
  }

  // 3. Local Development in-memory fallback
  const id = Date.now();
  const rec: Inquiry = {
    id,
    createdAt: now,
    emailStatus: "pending",
    status: "new",
    ...d,
  };
  devInquiries.set(id, rec);
  return rec;
}

export async function updateInquiryEmailStatus(
  id: string | number,
  emailStatus: "sent" | "failed" | "pending"
): Promise<void> {
  // 1. PostgreSQL Update
  if (isPostgresConfigured()) {
    try {
      await initPostgresSchema();
      await queryPostgres(
        `UPDATE enquiries SET email_status = $1, updated_at = NOW() WHERE id = $2`,
        [emailStatus, id]
      );
      return;
    } catch (pgErr) {
      console.error("[PG EMAIL STATUS UPDATE ERROR]", pgErr);
      if (process.env.NODE_ENV === "production") throw pgErr;
    }
  }

  // 2. Development in-memory update
  const item = devInquiries.get(id);
  if (item) {
    item.emailStatus = emailStatus;
    devInquiries.set(id, item);
  }
}

export async function listInquiries(): Promise<Inquiry[]> {
  // 1. PostgreSQL Listing
  if (isPostgresConfigured()) {
    await initPostgresSchema();
    const result = await queryPostgres(`SELECT * FROM enquiries ORDER BY id DESC`);
    return result.rows.map((r) => ({
      id: r.id,
      name: r.full_name,
      company: r.company,
      email: r.email,
      phone: r.phone,
      country: r.country || "India",
      category: r.product_category,
      lookingFor: r.service_type,
      quantity: r.quantity || "",
      message: r.message,
      status: r.status,
      emailStatus: r.email_status || "pending",
      createdAt: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
    }));
  }

  // 2. Production Guard
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_DEV_FALLBACK !== "true") {
    throw new Error(
      "[DATABASE CONFIG ERROR] DATABASE_URL (or Hyperdrive binding) is strictly required in production/staging environments."
    );
  }

  // 3. Development in-memory listing
  return Array.from(devInquiries.values()).reverse();
}

export async function getInquiryById(id: string | number): Promise<Inquiry | null> {
  // 1. PostgreSQL Retrieval
  if (isPostgresConfigured()) {
    await initPostgresSchema();
    const result = await queryPostgres(`SELECT * FROM enquiries WHERE id = $1`, [id]);
    if (result.rows.length === 0) return null;
    const r = result.rows[0];
    return {
      id: r.id,
      name: r.full_name,
      company: r.company,
      email: r.email,
      phone: r.phone,
      country: r.country || "India",
      category: r.product_category,
      lookingFor: r.service_type,
      quantity: r.quantity || "",
      message: r.message,
      status: r.status,
      emailStatus: r.email_status || "pending",
      createdAt: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
    };
  }

  // 2. Development in-memory lookup
  return devInquiries.get(id) || null;
}
