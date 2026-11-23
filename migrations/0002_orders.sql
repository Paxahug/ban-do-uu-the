CREATE TABLE IF NOT EXISTS orders (
  order_code TEXT NOT NULL PRIMARY KEY,
  amount INTEGER NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'PENDING',
  payment_link_id TEXT,
  transaction_ref TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  paid_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);
