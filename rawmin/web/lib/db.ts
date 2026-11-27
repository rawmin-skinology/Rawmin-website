import { Pool, PoolConfig } from "pg";

let pool: Pool | null = null;
let schemaInitialized = false;

export function isPostgresConfigured(): boolean {
  const url = process.env.DATABASE_URL;
  return Boolean(url && (url.startsWith("postgres://") || url.startsWith("postgresql://")));
}

export function getPostgresPool(): Pool {
  if (pool) return pool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString || !isPostgresConfigured()) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "[DATABASE CONFIG ERROR] DATABASE_URL is strictly required in production/staging environments. Ephemeral SQLite/JSON fallback is forbidden in production."
      );
    }
    throw new Error("[DATABASE CONFIG ERROR] DATABASE_URL is not configured.");
  }

  const isLocalhost = connectionString.includes("localhost") || connectionString.includes("127.0.0.1");
  const poolConfig: PoolConfig = {
    connectionString,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
    ssl: !isLocalhost ? { rejectUnauthorized: false } : undefined,
  };

  pool = new Pool(poolConfig);

  pool.on("error", (err) => {
    console.error("[POSTGRESQL POOL UNEXPECTED ERROR]", err);
  });

  return pool;
}

export async function closePostgresPool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
    schemaInitialized = false;
  }
}

export async function initPostgresSchema(): Promise<void> {
  if (schemaInitialized) return;
  const pgPool = getPostgresPool();
  const client = await pgPool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS enquiries (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(120) NOT NULL,
        company VARCHAR(160) NOT NULL,
        email VARCHAR(254) NOT NULL,
        phone VARCHAR(30) NOT NULL,
        country VARCHAR(80) DEFAULT 'India',
        product_category VARCHAR(60) NOT NULL,
        service_type VARCHAR(60) NOT NULL,
        quantity VARCHAR(80),
        message TEXT NOT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'new',
        assigned_to VARCHAR(80),
        internal_notes TEXT,
        quotation_sent BOOLEAN NOT NULL DEFAULT FALSE,
        consent BOOLEAN NOT NULL DEFAULT FALSE,
        email_status VARCHAR(20) NOT NULL DEFAULT 'pending',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
      );

      CREATE INDEX IF NOT EXISTS ix_enquiries_email ON enquiries (email);
      CREATE INDEX IF NOT EXISTS ix_enquiries_status ON enquiries (status);
      CREATE INDEX IF NOT EXISTS ix_enquiries_status_created ON enquiries (status, created_at DESC);
    `);
    schemaInitialized = true;
  } finally {
    client.release();
  }
}
