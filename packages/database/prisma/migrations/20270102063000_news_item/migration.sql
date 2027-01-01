CREATE TABLE IF NOT EXISTS content.news_item (
  id text PRIMARY KEY,
  published_at timestamptz NOT NULL,
  payload jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS news_item_latest ON content.news_item (published_at DESC, id);
