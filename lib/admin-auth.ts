import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "portfolio_admin";
const SESSION_SECONDS = 60 * 60 * 12;

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function secret() {
  return process.env.ADMIN_SESSION_SECRET ?? "";
}

export function adminIsConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && secret().length >= 32);
}

export function passwordIsValid(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(expected && safeEqual(password, expected));
}

export function createAdminToken() {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = `admin.${expires}`;
  const signature = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function tokenIsValid(token?: string) {
  if (!token || !adminIsConfigured()) return false;
  const [role, expiresText, signature] = token.split(".");
  const expires = Number(expiresText);
  if (role !== "admin" || !signature || !Number.isFinite(expires) || expires < Date.now() / 1000) return false;
  const expected = createHmac("sha256", secret()).update(`${role}.${expiresText}`).digest("base64url");
  return safeEqual(signature, expected);
}

export async function isAdmin() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  return tokenIsValid(token);
}

export function requestIsAdmin(request: Request) {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE}=([^;]+)`));
  return tokenIsValid(match ? decodeURIComponent(match[1]) : undefined);
}
