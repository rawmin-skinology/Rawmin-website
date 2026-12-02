import { ensureD1Schema, getD1Database } from "./db";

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

// In-memory store strictly restricted to non-production local development when D1 is unavailable
const devInquiries = new Map<string | number, Inquiry>();
const devRateLimits = new Map<string, number[]>();

const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function mapDbRow(r: Record<string, unknown>): Inquiry {
  return {
    id: r.id as string | number,
    name: String(r.full_name || ""),
    company: String(r.company || ""),
    email: String(r.email || ""),
    phone: String(r.phone || ""),
    country: String(r.country || "India"),
    category: String(r.product_category || "General"),
    lookingFor: String(r.service_type || "Custom Formulation"),
    quantity: String(r.quantity || ""),
    message: String(r.message || ""),
    status: String(r.status || "new"),
    emailStatus: (r.email_status as Inquiry["emailStatus"]) || "pending",
    createdAt: r.created_at ? new Date(String(r.created_at)).toISOString() : new Date().toISOString(),
  };
}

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

function assertDevFallbackAllowed(): void {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "[DATABASE CONFIG ERROR] Cloudflare D1 binding DB is strictly required in production."
    );
  }
}

export async function checkAndRecordRateLimit(
  key: string,
  maxHits: number,
  windowMs: number
): Promise<boolean> {
  const now = Date.now();
  const cutoff = now - windowMs;

  const d1 = await getD1Database();
  if (d1) {
    await ensureD1Schema(d1);
    await d1.prepare(`DELETE FROM rate_limits WHERE ts < ?`).bind(cutoff).run();
    const countRow = await d1
      .prepare(`SELECT COUNT(*) AS cnt FROM rate_limits WHERE key = ? AND ts >= ?`)
      .bind(key, cutoff)
      .first<{ cnt: number }>();
    const count = Number(countRow?.cnt ?? 0);
    if (count >= maxHits) {
      return false;
    }
    await d1.prepare(`INSERT INTO rate_limits (key, ts) VALUES (?, ?)`).bind(key, now).run();
    return true;
  }

  const recent = (devRateLimits.get(key) || []).filter((t) => t >= cutoff);
  if (recent.length >= maxHits) {
    return false;
  }
  recent.push(now);
  devRateLimits.set(key, recent);
  return true;
}

export async function isDuplicateSubmission(email: string, phone: string, message: string): Promise<boolean> {
  const fiveMinAgoIso = new Date(Date.now() - 5 * 60 * 1000).toISOString();

  const d1 = await getD1Database();
  if (d1) {
    await ensureD1Schema(d1);
    const existing = await d1
      .prepare(
        `SELECT id FROM enquiries
         WHERE email = ? AND phone = ? AND message = ?
         AND created_at >= ?
         LIMIT 1`
      )
      .bind(email, phone, message, fiveMinAgoIso)
      .first<{ id: number }>();
    return Boolean(existing?.id);
  }

  assertDevFallbackAllowed();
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

  const d1 = await getD1Database();
  if (d1) {
    await ensureD1Schema(d1);
    const row = await d1
      .prepare(
        `INSERT INTO enquiries (
          full_name, company, email, phone, country,
          product_category, service_type, quantity, message,
          status, quotation_sent, consent, email_status,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 0, 0, 'pending', ?, ?)
        RETURNING id, created_at`
      )
      .bind(
        d.name,
        d.company,
        d.email,
        d.phone,
        d.country || "India",
        d.category || "General",
        d.lookingFor || "Custom Formulation",
        d.quantity || "",
        d.message,
        now,
        now
      )
      .first<{ id: number; created_at: string }>();

    if (!row?.id) {
      throw new Error("[D1 INSERT ERROR] Failed to persist inquiry row.");
    }
    return {
      id: row.id,
      createdAt: row.created_at || now,
      emailStatus: "pending",
      status: "new",
      ...d,
    };
  }

  assertDevFallbackAllowed();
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
  const now = new Date().toISOString();

  const d1 = await getD1Database();
  if (d1) {
    await ensureD1Schema(d1);
    await d1
      .prepare(`UPDATE enquiries SET email_status = ?, updated_at = ? WHERE id = ?`)
      .bind(emailStatus, now, Number(id))
      .run();
    return;
  }

  assertDevFallbackAllowed();
  const item = devInquiries.get(id);
  if (item) {
    item.emailStatus = emailStatus;
    devInquiries.set(id, item);
  }
}

export async function listInquiries(): Promise<Inquiry[]> {
  const d1 = await getD1Database();
  if (d1) {
    await ensureD1Schema(d1);
    const res = await d1.prepare(`SELECT * FROM enquiries ORDER BY id DESC`).all();
    return (res.results || []).map(mapDbRow);
  }

  assertDevFallbackAllowed();
  return Array.from(devInquiries.values()).reverse();
}

export async function getInquiryById(id: string | number): Promise<Inquiry | null> {
  const d1 = await getD1Database();
  if (d1) {
    await ensureD1Schema(d1);
    const row = await d1
      .prepare(`SELECT * FROM enquiries WHERE id = ? LIMIT 1`)
      .bind(Number(id))
      .first();
    return row ? mapDbRow(row) : null;
  }

  assertDevFallbackAllowed();
  return devInquiries.get(id) || null;
}

export async function deleteInquiryById(id: string | number): Promise<boolean> {
  const d1 = await getD1Database();
  if (d1) {
    await ensureD1Schema(d1);
    const existing = await getInquiryById(id);
    if (!existing) return false;
    await d1.prepare(`DELETE FROM enquiries WHERE id = ?`).bind(Number(id)).run();
    return true;
  }

  assertDevFallbackAllowed();
  return devInquiries.delete(id);
}
