import { db } from './db.js'

const MIGRATIONS = [
  `CREATE TABLE IF NOT EXISTS quotes (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    text       TEXT    NOT NULL,
    author     TEXT    NOT NULL,
    sport      TEXT    NOT NULL,
    category   TEXT    NOT NULL,
    likes      INTEGER NOT NULL DEFAULT 0,
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
  )`,

  `CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    email         TEXT    NOT NULL UNIQUE,
    password_hash TEXT    NOT NULL,
    created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
  )`,

  `CREATE TABLE IF NOT EXISTS favorites (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
    quote_id   INTEGER NOT NULL REFERENCES quotes(id) ON DELETE CASCADE,
    created_at TEXT    NOT NULL DEFAULT (datetime('now')),
    UNIQUE (user_id, quote_id)
  )`,

  // Indexes for frequent query patterns
  `CREATE INDEX IF NOT EXISTS idx_quotes_category  ON quotes(category)`,
  `CREATE INDEX IF NOT EXISTS idx_quotes_sport      ON quotes(sport)`,
  `CREATE INDEX IF NOT EXISTS idx_favorites_user    ON favorites(user_id)`,
  `CREATE INDEX IF NOT EXISTS idx_favorites_quote   ON favorites(quote_id)`,
]

export async function runMigrations() {
  await db.batch(MIGRATIONS, 'write')
  console.log('[Migrations] All tables ready')
}
