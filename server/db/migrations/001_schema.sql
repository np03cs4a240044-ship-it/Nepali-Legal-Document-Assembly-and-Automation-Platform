-- Follows the ER diagram in the proposal (Figure 3).
-- Additions beyond it: questions table, is_active flags, sort_order, timestamps.

CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'lawyer', 'admin')),
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX users_email_unique ON users (lower(email));

CREATE TABLE templates (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  doc_type      TEXT NOT NULL CHECK (doc_type IN ('rental', 'employment', 'partnership')),
  language_pair TEXT NOT NULL DEFAULT 'ne-en',
  author_id     INTEGER REFERENCES users(id),
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE questions (
  id          SERIAL PRIMARY KEY,
  template_id INTEGER NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  field_key   TEXT NOT NULL,
  label_en    TEXT NOT NULL,
  label_ne    TEXT NOT NULL,
  input_type  TEXT NOT NULL CHECK (input_type IN ('text', 'number', 'date', 'boolean')),
  sort_order  INTEGER NOT NULL DEFAULT 0,
  UNIQUE (template_id, field_key)
);

CREATE TABLE clause_rules (
  id              SERIAL PRIMARY KEY,
  template_id     INTEGER NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  -- NULL means always include. Example: {"field":"security_deposit","op":"gt","value":0}
  condition_logic JSONB,
  clause_text_en  TEXT NOT NULL,
  clause_text_ne  TEXT NOT NULL,
  sort_order      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE documents (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id),
  template_id INTEGER NOT NULL REFERENCES templates(id),
  status      TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'confirmed')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE document_versions (
  id               SERIAL PRIMARY KEY,
  document_id      INTEGER NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  version_no       INTEGER NOT NULL CHECK (version_no > 0),
  content_snapshot JSONB NOT NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (document_id, version_no)
);

CREATE TABLE classification_logs (
  id                      SERIAL PRIMARY KEY,
  user_id                 INTEGER NOT NULL REFERENCES users(id),
  input_text              TEXT NOT NULL,
  recommended_template_id INTEGER REFERENCES templates(id),
  created_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX ON clause_rules (template_id);
CREATE INDEX ON documents (user_id);
