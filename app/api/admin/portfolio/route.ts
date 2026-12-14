import { requestIsAdmin } from "@/lib/admin-auth";
import { getPortfolio, sanitizePortfolio, savePortfolio } from "@/lib/portfolio-store";

export async function GET(request: Request) {
  if (!requestIsAdmin(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return Response.json(await getPortfolio());
}

export async function PUT(request: Request) {
  if (!requestIsAdmin(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const data = sanitizePortfolio(await request.json().catch(() => null));
  if (!data || !data.name || !data.headlinePrimary || !data.headlineSecondary) {
    return Response.json({ error: "Name and headline are required." }, { status: 400 });
  }
  await savePortfolio(data);
  return Response.json({ ok: true, data });
}
