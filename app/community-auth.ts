import { ensureCommunityTables, getCommunityDb } from "../db/community";

const COOKIE_NAME = "museum_session";
const ITERATIONS = 210000;
const SESSION_SECONDS = 60 * 60 * 24 * 30;

export type CommunityUser = { id: number; maskedPhone: string };

const bytesToBase64 = (bytes: Uint8Array) => {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
};

const base64ToBytes = (value: string) => {
  const binary = atob(value);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
};

async function pbkdf2(password: string, salt: Uint8Array, iterations = ITERATIONS) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256));
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(left: Uint8Array, right: Uint8Array) {
  if (left.length !== right.length) return false;
  let mismatch = 0;
  for (let i = 0; i < left.length; i += 1) mismatch |= left[i] ^ right[i];
  return mismatch === 0;
}

export function normalizePhone(value: string) {
  const phone = value.trim().replace(/[\s()-]/g, "");
  return /^\+?[0-9]{7,15}$/.test(phone) ? phone : null;
}

export function maskPhone(phone: string) {
  if (phone.length <= 7) return `${phone.slice(0, 2)}***${phone.slice(-2)}`;
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
}

export async function createPassword(password: string) {
  if (password.length < 8 || password.length > 128) throw new Error("密码须为 8–128 个字符");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { hash: bytesToBase64(await pbkdf2(password, salt)), salt: bytesToBase64(salt), iterations: ITERATIONS };
}

export async function verifyPassword(password: string, hash: string, salt: string, iterations: number) {
  return timingSafeEqual(await pbkdf2(password, base64ToBytes(salt), iterations), base64ToBytes(hash));
}

export async function createSession(userId: number, request: Request) {
  const tokenBytes = crypto.getRandomValues(new Uint8Array(32));
  const token = bytesToBase64(tokenBytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const tokenHash = await sha256(token);
  const expiresAt = new Date(Date.now() + SESSION_SECONDS * 1000).toISOString();
  await getCommunityDb().prepare("INSERT INTO community_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(tokenHash, userId, expiresAt).run();
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_SECONDS}${secure}`;
}

export async function getCommunityUser(request: Request): Promise<CommunityUser | null> {
  await ensureCommunityTables();
  const cookie = request.headers.get("cookie") ?? "";
  const token = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE_NAME}=`))?.slice(COOKIE_NAME.length + 1);
  if (!token) return null;
  const tokenHash = await sha256(token);
  const row = await getCommunityDb().prepare(`SELECT u.id, u.phone FROM community_sessions s
    JOIN community_users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > CURRENT_TIMESTAMP`).bind(tokenHash).first<{ id:number; phone:string }>();
  return row ? { id: row.id, maskedPhone: maskPhone(row.phone) } : null;
}

export async function deleteSession(request: Request) {
  const cookie = request.headers.get("cookie") ?? "";
  const token = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE_NAME}=`))?.slice(COOKIE_NAME.length + 1);
  if (token) await getCommunityDb().prepare("DELETE FROM community_sessions WHERE token_hash = ?").bind(await sha256(token)).run();
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) throw new Error("请求来源无效");
}
