import { clientAddress, rateLimit } from "@/lib/rate-limit";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
}[character] ?? character));

export async function POST(request: Request) {
  if (!rateLimit(`contact:${clientAddress(request)}`, 5, 15 * 60 * 1000)) {
    return Response.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }
  const input = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!input) return Response.json({ error: "Invalid request." }, { status: 400 });
  if (clean(input.website, 200)) return Response.json({ ok: true });

  const name = clean(input.name, 100);
  const email = clean(input.email, 320);
  const subject = clean(input.subject, 150);
  const message = clean(input.message, 5000);
  if (!name || !emailPattern.test(email) || !message) {
    return Response.json({ error: "Please enter your name, a valid email, and a message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return Response.json({ error: "Email delivery is not configured yet." }, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio contact: ${subject || `Message from ${name}`}`,
      html: `<h2>New portfolio message</h2><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Subject:</strong> ${escapeHtml(subject || "No subject")}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });
  if (!response.ok) {
    console.error("Resend rejected contact email", response.status, await response.text());
    return Response.json({ error: "The message could not be sent. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
