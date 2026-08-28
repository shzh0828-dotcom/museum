import { env } from "cloudflare:workers";

export function getCommunityDb(): D1Database {
  if (!env.DB) throw new Error("评论数据库暂时不可用");
  return env.DB;
}

export async function ensureCommunityTables() {
  const db = getCommunityDb();
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS community_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      phone TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      password_iterations INTEGER NOT NULL DEFAULT 210000,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS community_sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES community_users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_community_sessions_user ON community_sessions(user_id)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_community_sessions_expiry ON community_sessions(expires_at)"),
    db.prepare(`CREATE TABLE IF NOT EXISTS museum_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      museum_slug TEXT NOT NULL,
      user_id INTEGER NOT NULL REFERENCES community_users(id) ON DELETE CASCADE,
      rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL CHECK(length(comment) BETWEEN 2 AND 1000),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, museum_slug)
    )`),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_museum_reviews_museum_updated ON museum_reviews(museum_slug, updated_at)"),
    db.prepare(`CREATE TABLE IF NOT EXISTS community_login_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      phone TEXT NOT NULL,
      ip_address TEXT NOT NULL,
      attempted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_login_attempts_phone_ip_time ON community_login_attempts(phone, ip_address, attempted_at)"),
  ]);
}
