-- Cloudflare D1 Schema for RAWMIN Skinology
-- Applies to both rawmin-db-staging and rawmin-db-production

CREATE TABLE IF NOT EXISTS enquiries (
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
);

CREATE INDEX IF NOT EXISTS ix_enquiries_email ON enquiries (email);
CREATE INDEX IF NOT EXISTS ix_enquiries_status ON enquiries (status);
CREATE INDEX IF NOT EXISTS ix_enquiries_status_created ON enquiries (status, created_at DESC);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT NOT NULL,
  ts INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_rate_limits_key_ts ON rate_limits (key, ts);
