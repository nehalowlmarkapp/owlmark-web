// D1 schema. Every statement is idempotent; the Worker runs them once per instance.
export const schema = [
  `CREATE TABLE IF NOT EXISTS waitlist (email TEXT PRIMARY KEY, grades TEXT, consent_version TEXT NOT NULL, created_at TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS parents (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, created_at INTEGER NOT NULL,
     terms_version TEXT, consent_version TEXT, consent_at INTEGER, consent_confirm_sent_at INTEGER, last_login_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS login_tokens (hash TEXT PRIMARY KEY, email TEXT NOT NULL, created_at INTEGER NOT NULL,
     expires_at INTEGER NOT NULL, used_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS login_tokens_email ON login_tokens (email, created_at)`,
  `CREATE TABLE IF NOT EXISTS sessions (id_hash TEXT PRIMARY KEY, parent_id TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS sessions_parent ON sessions (parent_id)`,
  `CREATE TABLE IF NOT EXISTS kids (id TEXT PRIMARY KEY, parent_id TEXT NOT NULL, nick TEXT NOT NULL, grade TEXT NOT NULL,
     color INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS kids_parent ON kids (parent_id)`,
  `CREATE TABLE IF NOT EXISTS results (id TEXT PRIMARY KEY, kid_id TEXT NOT NULL, parent_id TEXT NOT NULL, t0 INTEGER NOT NULL,
     t1 INTEGER, grade TEXT, test TEXT, mode TEXT, got INTEGER, n INTEGER, cats TEXT, missed TEXT, created_at INTEGER NOT NULL)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS results_kid_t0 ON results (kid_id, t0)`,
  `CREATE INDEX IF NOT EXISTS results_parent ON results (parent_id)`,
  `CREATE TABLE IF NOT EXISTS subscriptions (parent_id TEXT PRIMARY KEY, customer_id TEXT, sub_id TEXT, status TEXT,
     interval TEXT, period_end INTEGER, cancel_at_period_end INTEGER, updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS subscriptions_customer ON subscriptions (customer_id)`,
  `CREATE TABLE IF NOT EXISTS contact_messages (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, name TEXT, topic TEXT, message TEXT NOT NULL, created_at INTEGER NOT NULL)`
];
