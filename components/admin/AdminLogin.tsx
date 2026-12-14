"use client";

import { FormEvent, useState } from "react";
import { LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const result = (await response.json()) as { error?: string };
    setLoading(false);
    if (!response.ok) return setError(result.error || "Unable to sign in.");
    router.refresh();
  }

  return <main className="flex min-h-dvh items-center justify-center bg-neutral-950 p-4 text-white">
    <form onSubmit={login} className="w-full max-w-md rounded-3xl border border-white/10 bg-neutral-900 p-8 shadow-2xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-400 text-neutral-950"><LockKeyhole /></div>
      <h1 className="mt-6 text-3xl font-bold">Portfolio admin</h1><p className="mt-2 text-neutral-400">Sign in to update your website content.</p>
      {!configured && <p className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-300">Add ADMIN_PASSWORD and a 32+ character ADMIN_SESSION_SECRET to .env.local first.</p>}
      <label className="mt-6 block text-sm font-semibold" htmlFor="password">Admin password</label>
      <input id="password" name="password" type="password" required autoFocus className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-red-400" />
      {error && <p className="mt-3 text-sm text-red-400" role="alert">{error}</p>}
      <button disabled={loading || !configured} className="mt-5 w-full rounded-xl bg-red-400 px-4 py-3 font-bold text-neutral-950 transition hover:bg-red-300 disabled:opacity-50">{loading ? "Signing in..." : "Sign in"}</button>
    </form>
  </main>;
}
