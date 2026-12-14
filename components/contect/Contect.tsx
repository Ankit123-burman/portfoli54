"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      form.reset();
      setStatus("success");
      setMessage("Thanks! Your message has been sent.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your message.");
    }
  }

  const fieldClass = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-neutral-600 focus:border-red-400/70 focus:bg-white/10";
  return (
    <section id="contact" className="mt-24 pb-12" aria-labelledby="contact-heading">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-400">Get in touch</p>
      <h2 id="contact-heading" className="mt-2 text-5xl font-bold text-white md:text-6xl">LET&apos;S WORK</h2>
      <h2 className="text-5xl font-bold text-[#353334] md:text-6xl">TOGETHER</h2>
      <p className="mt-4 max-w-2xl text-neutral-400">Have a BIM project, studio leadership opportunity, or consulting requirement? Send the details and I&apos;ll reply by email.</p>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-5 sm:grid-cols-2 sm:p-7">
        <input className={fieldClass} name="name" placeholder="Your name" required maxLength={100} />
        <input className={fieldClass} name="email" type="email" placeholder="Email address" required maxLength={320} />
        <input className={`${fieldClass} sm:col-span-2`} name="subject" placeholder="Subject" maxLength={150} />
        <textarea className={`${fieldClass} min-h-36 resize-y sm:col-span-2`} name="message" placeholder="Tell me about your project..." required maxLength={5000} />
        <input className="hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <button disabled={status === "sending"} className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-400 px-5 py-3 font-semibold text-neutral-950 transition hover:bg-red-300 disabled:cursor-wait disabled:opacity-60"><Send size={18} /> {status === "sending" ? "Sending..." : "Send message"}</button>
          <p className={status === "error" ? "text-sm text-red-400" : "text-sm text-emerald-400"} role="status">{message}</p>
        </div>
      </form>
    </section>
  );
}
