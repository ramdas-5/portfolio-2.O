import crypto from "node:crypto";

const COOKIE = "blog_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  return process.env.SESSION_SECRET || "";
}

function b64url(value) {
  return Buffer.from(value).toString("base64url");
}

function sign(payload) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  if (x.length !== y.length) return false;
  return crypto.timingSafeEqual(x, y);
}

/** Signed, stateless session token. No database table needed for one admin. */
export function createSessionToken(email) {
  const payload = b64url(
    JSON.stringify({ sub: email, exp: Date.now() + MAX_AGE * 1000 }),
  );
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token) {
  if (!token || !secret()) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  if (!safeEqual(signature, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data || !data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

function readCookie(req, name) {
  const header = req.headers?.cookie || "";
  const match = header
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

export function getSession(req) {
  return verifySessionToken(readCookie(req, COOKIE));
}

export function isAdmin(req) {
  return Boolean(getSession(req));
}

/** Single-admin credentials, compared in constant time. */
export function checkCredentials(email, password) {
  const expectedEmail = process.env.ADMIN_EMAIL || "";
  const expectedPassword = process.env.ADMIN_PASSWORD || "";
  if (!expectedEmail || !expectedPassword) return false;
  return (
    safeEqual(String(email || "").trim().toLowerCase(), expectedEmail.trim().toLowerCase()) &&
    safeEqual(String(password || ""), expectedPassword)
  );
}

function cookieAttributes() {
  const secure =
    process.env.NODE_ENV === "production" || process.env.VERCEL ? "; Secure" : "";
  return `Path=/; HttpOnly; SameSite=Lax${secure}`;
}

export function setSessionCookie(res, token) {
  res.setHeader(
    "Set-Cookie",
    `${COOKIE}=${encodeURIComponent(token)}; ${cookieAttributes()}; Max-Age=${MAX_AGE}`,
  );
}

export function clearSessionCookie(res) {
  res.setHeader(
    "Set-Cookie",
    `${COOKIE}=; ${cookieAttributes()}; Max-Age=0`,
  );
}
