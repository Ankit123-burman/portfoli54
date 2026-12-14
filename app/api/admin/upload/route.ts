import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { requestIsAdmin } from "@/lib/admin-auth";

const allowedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);

export async function POST(request: Request) {
  if (!requestIsAdmin(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "Choose an image." }, { status: 400 });
  const extension = allowedTypes.get(file.type);
  if (!extension || file.size > 5 * 1024 * 1024) {
    return Response.json({ error: "Use a JPG, PNG, WebP, or GIF under 5 MB." }, { status: 400 });
  }
  const directory = path.join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  const filename = `${crypto.randomUUID()}.${extension}`;
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()));
  return Response.json({ url: `/uploads/${filename}` });
}
