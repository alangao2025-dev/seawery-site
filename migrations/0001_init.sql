CREATE TABLE IF NOT EXISTS briefs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  country TEXT,
  product TEXT NOT NULL,
  problem TEXT NOT NULL,
  stage TEXT,
  qty TEXT,
  timeline TEXT,
  market TEXT,
  files_link TEXT,
  nda INTEGER NOT NULL DEFAULT 0,
  source_page TEXT,
  ip TEXT,
  country_cf TEXT,
  user_agent TEXT,
  status TEXT NOT NULL DEFAULT 'new'
);
CREATE INDEX IF NOT EXISTS idx_briefs_created ON briefs (created_at);
CREATE INDEX IF NOT EXISTS idx_briefs_ip ON briefs (ip, created_at);
