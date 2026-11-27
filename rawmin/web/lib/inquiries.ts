import { appendFile, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { isPostgresConfigured, getPostgresPool, initPostgresSchema } from "./db";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let DatabaseSyncClass: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  DatabaseSyncClass = require("node:sqlite").DatabaseSync;
} catch {
  DatabaseSyncClass = null;
}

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

const jsonlFile = () => path.join(process.cwd(), "data", "inquiries.jsonl");

function getDbPaths(): string[] {
  const primary = path.join(process.cwd(), "data", "rawmin.db");
  const secondary = path.resolve(process.cwd(), "..", "Downloads", "rawmin-skinology", "rawmin", "api", "rawmin.db");
  const paths = [primary];
  if (existsSync(secondary)) {
    paths.push(secondary);
  }
  return paths;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getDatabase(): any {
  if (process.env.NODE_ENV === "production" && !isPostgresConfigured()) {
    throw new Error(
      "[DATABASE CONFIG ERROR] DATABASE_URL is strictly required in production/staging environments. Ephemeral SQLite fallback is blocked."
    );
  }
  if (!DatabaseSyncClass) {
    throw new Error("node:sqlite is not available in this Node runtime");
  }
  const dbPath = path.join(process.cwd(), "data", "rawmin.db");
  const db = new DatabaseSyncClass(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name VARCHAR(120) NOT NULL,
      company VARCHAR(160) NOT NULL,
      email VARCHAR(254) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      country VARCHAR(80),
      product_category VARCHAR(60) NOT NULL,
      service_type VARCHAR(60) NOT NULL,
      quantity VARCHAR(80),
      message TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'new',
      assigned_to VARCHAR(80),
      internal_notes TEXT,
      quotation_sent BOOLEAN NOT NULL DEFAULT 0,
      consent BOOLEAN NOT NULL DEFAULT 0,
      email_status VARCHAR(20) NOT NULL DEFAULT 'pending',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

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
  // 1. PostgreSQL check if configured
  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      await initPostgresSchema();
      const result = await pool.query(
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

  // 2. Local SQLite check (Development fallback)
  try {
    const db = getDatabase();
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    const row = db
      .prepare(`
        SELECT id FROM enquiries
        WHERE email = ? AND phone = ? AND message = ? AND created_at >= ?
        LIMIT 1
      `)
      .get(email, phone, message, fiveMinutesAgo);

    db.close();
    return Boolean(row);
  } catch (err) {
    console.warn("[DEDUP CHECK ERROR]", err);
    return false;
  }
}

export async function saveInquiry(d: InquiryInput): Promise<Inquiry> {
  const now = new Date().toISOString();

  // 1. PostgreSQL Persistence Layer (Staging & Production)
  if (isPostgresConfigured()) {
    const pool = getPostgresPool();
    await initPostgresSchema();
    const result = await pool.query(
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
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "[DATABASE CONFIG ERROR] DATABASE_URL is strictly required in production/staging environments. Ephemeral SQLite/JSON fallback is blocked."
    );
  }

  // 3. Local SQLite Database Insertion (Local Development)
  let insertedId: number | string = Date.now();
  try {
    const db = getDatabase();
    const result = db.prepare(`
      INSERT INTO enquiries (
        full_name, company, email, phone, country,
        product_category, service_type, quantity, message,
        status, quotation_sent, consent, email_status,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 0, 0, 'pending', ?, ?)
    `).run(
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
    );

    if (result && result.lastInsertRowid) {
      insertedId = Number(result.lastInsertRowid);
    }
    db.close();
  } catch (dbErr) {
    console.error("[SQLITE SAVE ERROR]", dbErr);
  }

  const rec: Inquiry = {
    id: insertedId,
    createdAt: now,
    emailStatus: "pending",
    status: "new",
    ...d,
  };

  // 4. Audit Trail JSONL (Local Development Backup)
  try {
    await mkdir(path.dirname(jsonlFile()), { recursive: true });
    await appendFile(jsonlFile(), JSON.stringify(rec) + "\n", "utf8");
  } catch (jsonlErr) {
    console.error("[JSONL BACKUP ERROR]", jsonlErr);
  }

  return rec;
}

export async function updateInquiryEmailStatus(
  id: string | number,
  emailStatus: "sent" | "failed" | "pending"
): Promise<void> {
  // 1. PostgreSQL Update
  if (isPostgresConfigured()) {
    try {
      const pool = getPostgresPool();
      await initPostgresSchema();
      await pool.query(
        `UPDATE enquiries SET email_status = $1, updated_at = NOW() WHERE id = $2`,
        [emailStatus, id]
      );
      return;
    } catch (pgErr) {
      console.error("[PG EMAIL STATUS UPDATE ERROR]", pgErr);
      if (process.env.NODE_ENV === "production") throw pgErr;
    }
  }

  // 2. Local SQLite Update
  const dbPaths = getDbPaths();
  for (const p of dbPaths) {
    try {
      if (existsSync(p)) {
        const db = new DatabaseSyncClass(p);
        db.prepare(`UPDATE enquiries SET email_status = ?, updated_at = ? WHERE id = ?`).run(
          emailStatus,
          new Date().toISOString(),
          id
        );
        db.close();
      }
    } catch (err) {
      console.error(`[EMAIL STATUS UPDATE ERROR ON ${p}]`, err);
    }
  }
}

export async function listInquiries(): Promise<Inquiry[]> {
  // 1. PostgreSQL Listing
  if (isPostgresConfigured()) {
    const pool = getPostgresPool();
    await initPostgresSchema();
    const result = await pool.query(`SELECT * FROM enquiries ORDER BY id DESC`);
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
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "[DATABASE CONFIG ERROR] DATABASE_URL is strictly required in production/staging environments. Ephemeral SQLite fallback is blocked."
    );
  }

  // 3. Local SQLite Listing
  try {
    const db = getDatabase();
    const rows = db.prepare(`SELECT * FROM enquiries ORDER BY id DESC`).all() as Array<{
      id: number;
      full_name: string;
      company: string;
      email: string;
      phone: string;
      country: string | null;
      product_category: string;
      service_type: string;
      quantity: string | null;
      message: string;
      status: string;
      email_status: "sent" | "failed" | "pending";
      created_at: string;
    }>;
    db.close();

    if (rows && rows.length > 0) {
      return rows.map((r) => ({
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
        createdAt: r.created_at,
      }));
    }
  } catch (err) {
    console.error("[SQLITE LIST INQUIRIES ERROR]", err);
  }

  // 4. Local JSONL Fallback
  try {
    const content = await readFile(jsonlFile(), "utf8");
    return content
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l))
      .reverse();
  } catch {
    return [];
  }
}

export async function getInquiryById(id: string | number): Promise<Inquiry | null> {
  // 1. PostgreSQL Retrieval
  if (isPostgresConfigured()) {
    const pool = getPostgresPool();
    await initPostgresSchema();
    const result = await pool.query(`SELECT * FROM enquiries WHERE id = $1`, [id]);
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

  // 2. Local SQLite Retrieval
  try {
    const db = getDatabase();
    const r = db.prepare(`SELECT * FROM enquiries WHERE id = ?`).get(id) as
      | {
          id: number;
          full_name: string;
          company: string;
          email: string;
          phone: string;
          country: string | null;
          product_category: string;
          service_type: string;
          quantity: string | null;
          message: string;
          status: string;
          email_status: "sent" | "failed" | "pending";
          created_at: string;
        }
      | undefined;
    db.close();

    if (r) {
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
        createdAt: r.created_at,
      };
    }
  } catch (err) {
    console.error("[GET INQUIRY ERROR]", err);
  }
  return null;
}
