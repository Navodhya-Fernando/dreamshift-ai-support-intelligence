-- Remy's own tables. The live bot's tables are not touched.
-- No names, emails or phone numbers are stored: they are removed before saving.
CREATE TABLE IF NOT EXISTS remy_chats (
  session_id TEXT PRIMARY KEY,
  env TEXT NOT NULL DEFAULT 'production',
  started_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  questions INTEGER NOT NULL DEFAULT 0,
  page TEXT, source TEXT, medium TEXT, campaign TEXT, country TEXT,
  need TEXT, industry TEXT, role TEXT, visa TEXT, timing TEXT,
  package TEXT, objection TEXT, summary TEXT,
  form_at TEXT, person_at TEXT, resource_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_remy_chats_started ON remy_chats(env, started_at);

CREATE TABLE IF NOT EXISTS remy_turns (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL REFERENCES remy_chats(session_id),
  at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  topic TEXT,
  answered INTEGER,
  problems TEXT,
  model TEXT, ms INTEGER, tokens_in INTEGER, tokens_out INTEGER
);
CREATE INDEX IF NOT EXISTS idx_remy_turns_session ON remy_turns(session_id);
CREATE INDEX IF NOT EXISTS idx_remy_turns_at ON remy_turns(at);

CREATE TABLE IF NOT EXISTS remy_opens (
  session_id TEXT PRIMARY KEY,
  env TEXT NOT NULL DEFAULT 'production',
  at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_remy_opens_at ON remy_opens(env, at);
