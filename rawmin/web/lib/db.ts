import { getCloudflareContext } from "@opennextjs/cloudflare";

let d1SchemaInitialized = false;

export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[]; success: boolean }>;
  run(): Promise<{ success: boolean; meta?: Record<string, unknown> }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
  exec(query: string): Promise<unknown>;
}

/**
 * Resolves the Cloudflare D1 binding (`env.DB`) when running inside OpenNext / Cloudflare Workers.
 */
export async function getD1Database(): Promise<D1DatabaseLike | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as unknown as Record<string, unknown> | undefined;
    const db = env?.DB as D1DatabaseLike | undefined;
    if (db && typeof db.prepare === "function") {
      return db;
    }
  } catch {
    // Outside Cloudflare Workers context (e.g., standard local Node dev)
  }
  return null;
}

export async function ensureD1Schema(db: D1DatabaseLike): Promise<void> {
  if (d1SchemaInitialized) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        company TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        country TEXT DEFAULT 'India',
        product_category TEXT NOT NULL,
        service_type TEXT NOT NULL,
        quantity TEXT DEFAULT '',
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        assigned_to TEXT,
        internal_notes TEXT,
        quotation_sent INTEGER NOT NULL DEFAULT 0,
        consent INTEGER NOT NULL DEFAULT 0,
        email_status TEXT NOT NULL DEFAULT 'pending',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      )`
    )
    .run();
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS rate_limits (
        key TEXT NOT NULL,
        ts INTEGER NOT NULL
      )`
    )
    .run();
  d1SchemaInitialized = true;
}
