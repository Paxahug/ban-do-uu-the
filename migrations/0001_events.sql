CREATE TABLE beta_events (
  event_id TEXT NOT NULL PRIMARY KEY,
  event_name TEXT NOT NULL,
  session_id TEXT NOT NULL,
  attempt_id TEXT,
  quiz_id TEXT NOT NULL,
  quiz_version TEXT NOT NULL,
  offer_version TEXT NOT NULL,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  is_qa INTEGER NOT NULL CHECK (is_qa IN (0, 1)),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX beta_events_funnel
ON beta_events (is_qa, quiz_version, event_name, received_at);
