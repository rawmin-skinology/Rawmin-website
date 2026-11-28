import { Client, Pool, PoolConfig, QueryResult, QueryResultRow } from "pg";

let schemaInitialized = false;

export function getDatabaseUrl(): string | undefined {
  return process.env.HYPERDRIVE_URL || process.env.DATABASE_URL;
}

export function isPostgresConfigured(): boolean {
  const url = getDatabaseUrl();
  return Boolean(url && (url.startsWith("postgres://") || url.startsWith("postgresql://")));
}

function getSslConfig(url: string) {
  const isLocalhost = url.includes("localhost") || url.includes("127.0.0.1");
  return isLocalhost ? undefined : { rejectUnauthorized: false };
}

/**
 * Executes a callback with a dedicated PostgreSQL client that is guaranteed
 * to connect and terminate cleanly per request.
 * 
 * In Cloudflare Workers isolates, persistent idle pool sockets freeze when the isolate
 * pauses, causing dead connections, timeouts, or TCP socket leaks.
 * A per-request lifecycle ensures zero hanging sockets.
 */
export async function withPostgresClient<T>(
  fn: (client: Client) => Promise<T>
): Promise<T> {
  const connectionString = getDatabaseUrl();
  if (!connectionString || !isPostgresConfigured()) {
    throw new Error(
      "[DATABASE CONFIG ERROR] DATABASE_URL (or Hyperdrive binding) is required for PostgreSQL access."
    );
  }

  const client = new Client({
    connectionString,
    ssl: getSslConfig(connectionString),
    connectionTimeoutMillis: 5000,
  });

  await client.connect();
  try {
    return await fn(client);
  } finally {
    try {
      await client.end();
    } catch {
      // Ignore socket close errors during teardown
    }
  }
}

/**
 * Convenience helper to run a single parameterized query with clean connection lifecycle.
 */
export async function queryPostgres<R extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<R>> {
  return withPostgresClient((client) => client.query<R>(text, params));
}

// Backward-compatible pool instance with low connection count and aggressive idle timeout
let sharedPool: Pool | null = null;

export function getPostgresPool(): Pool {
  if (sharedPool) return sharedPool;

  const connectionString = getDatabaseUrl();
  if (!connectionString || !isPostgresConfigured()) {
    throw new Error("[DATABASE CONFIG ERROR] DATABASE_URL is not configured.");
  }

  const poolConfig: PoolConfig = {
    connectionString,
    max: 2, // Keep connection count minimal for serverless / isolates
    idleTimeoutMillis: 1000, // Reclaim sockets quickly
    connectionTimeoutMillis: 5000,
    ssl: getSslConfig(connectionString),
  };

  sharedPool = new Pool(poolConfig);
  sharedPool.on("error", (err) => {
    console.error("[POSTGRESQL POOL UNEXPECTED ERROR]", err);
  });

  return sharedPool;
}

export async function closePostgresPool(): Promise<void> {
  if (sharedPool) {
    await sharedPool.end();
    sharedPool = null;
    schemaInitialized = false;
  }
}

export async function initPostgresSchema(): Promise<void> {
  if (schemaInitialized) return;
  await withPostgresClient(async (client) => {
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
  });
}
