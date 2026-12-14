import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminIsConfigured, createAdminToken, passwordIsValid } from "@/lib/admin-auth";
import { clientAddress, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!adminIsConfigured()) {
    return NextResponse.json({ error: "Admin credentials are not configured." }, { status: 503 });
  }
  if (!rateLimit(`login:${clientAddress(request)}`, 8, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  }
  const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
  if (!body || typeof body.password !== "string" || !passwordIsValid(body.password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}
