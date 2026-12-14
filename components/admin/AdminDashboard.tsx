"use client";

import { ChangeEvent, useState } from "react";
import { ExternalLink, LogOut, Plus, Save, Trash2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import type { PortfolioData } from "@/lib/portfolio-types";

const inputClass = "mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-white outline-none focus:border-red-400";
const labelClass = "block text-sm font-medium text-neutral-300";

export default function AdminDashboard({ initialData }: { initialData: PortfolioData }) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const setField = (field: keyof PortfolioData, value: PortfolioData[keyof PortfolioData]) => setData((current) => ({ ...current, [field]: value }));

  async function save() {
    setSaving(true); setStatus("");
    const response = await fetch("/api/admin/portfolio", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const result = (await response.json()) as { error?: string; data?: PortfolioData };
    setSaving(false);
    if (!response.ok) return setStatus(result.error || "Could not save changes.");
    if (result.data) setData(result.data);
    setStatus("Changes saved. Refresh the portfolio to see them.");
    router.refresh();
  }

  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); router.refresh(); }

  async function upload(event: ChangeEvent<HTMLInputElement>, onComplete: (url: string) => void) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("Uploading image...");
    const form = new FormData(); form.set("file", file);
    const response = await fetch("/api/admin/upload", { method: "POST", body: form });
    const result = (await response.json()) as { error?: string; url?: string };
    if (!response.ok || !result.url) return setStatus(result.error || "Upload failed.");
    onComplete(result.url); setStatus("Image uploaded. Save changes to publish it.");
  }

  return <main className="min-h-dvh bg-neutral-950 text-white">
    <header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/90 backdrop-blur-xl"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4"><div><h1 className="text-xl font-bold">Portfolio admin</h1><p className="text-xs text-neutral-500">Edit and publish your content</p></div><div className="flex gap-2"><a href="/home" target="_blank" className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm"><ExternalLink size={16} /> <span className="hidden sm:inline">View site</span></a><button onClick={logout} className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm"><LogOut size={16} /> <span className="hidden sm:inline">Log out</span></button></div></div></header>
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <AdminSection title="Profile and headline" description="Your main introduction and profile card."><div className="grid gap-4 md:grid-cols-2">
        <Field label="Name"><input className={inputClass} value={data.name} onChange={(e) => setField("name", e.target.value)} /></Field>
        <Field label="Profile image path"><input className={inputClass} value={data.profileImage} onChange={(e) => setField("profileImage", e.target.value)} placeholder="Upload an image below" /></Field>
        <Field label="Headline first line"><input className={inputClass} value={data.headlinePrimary} onChange={(e) => setField("headlinePrimary", e.target.value)} /></Field>
        <Field label="Headline second line"><input className={inputClass} value={data.headlineSecondary} onChange={(e) => setField("headlineSecondary", e.target.value)} /></Field>
        <Field label="Bio" wide><textarea className={`${inputClass} min-h-28`} value={data.bio} onChange={(e) => setField("bio", e.target.value)} /></Field>
        <Field label="Phone"><input className={inputClass} value={data.phone} onChange={(e) => setField("phone", e.target.value)} /></Field>
        <Field label="Location"><input className={inputClass} value={data.location} onChange={(e) => setField("location", e.target.value)} /></Field>
        <Field label="Languages" wide><input className={inputClass} value={data.languages.join(", ")} onChange={(e) => setField("languages", e.target.value.split(",").map((language) => language.trim()).filter(Boolean))} placeholder="English, Hindi" /></Field>
        <Field label="Resume URL"><input className={inputClass} value={data.resumeUrl} onChange={(e) => setField("resumeUrl", e.target.value)} placeholder="https://... or /resume.pdf" /></Field>
        <label className="flex cursor-pointer items-center justify-center gap-2 self-end rounded-xl border border-dashed border-white/20 px-4 py-3 text-sm text-neutral-300 hover:border-red-400"><Upload size={17} /> Upload profile image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={(e) => upload(e, (url) => setField("profileImage", url))} /></label>
      </div></AdminSection>

      <AdminSection title="Social links"><div className="grid gap-4 md:grid-cols-2">{Object.entries(data.socials).map(([key, value]) => <Field key={key} label={key[0].toUpperCase() + key.slice(1)}><input className={inputClass} value={value} onChange={(e) => setData((current) => ({ ...current, socials: { ...current.socials, [key]: e.target.value } }))} /></Field>)}</div></AdminSection>

      <AdminSection title="Stats" description="The numbers below your introduction."><div className="grid gap-4 md:grid-cols-3">{data.stats.map((stat, index) => <div key={index} className="rounded-xl bg-black/20 p-4"><input aria-label="Stat value" className={inputClass} value={stat.value} onChange={(e) => setData((current) => ({ ...current, stats: current.stats.map((item, itemIndex) => itemIndex === index ? { ...item, value: e.target.value } : item) }))} /><input aria-label="Stat label" className={inputClass} value={stat.label} onChange={(e) => setData((current) => ({ ...current, stats: current.stats.map((item, itemIndex) => itemIndex === index ? { ...item, label: e.target.value } : item) }))} /><button onClick={() => setField("stats", data.stats.filter((_, itemIndex) => itemIndex !== index))} className="mt-3 text-sm text-red-400">Remove</button></div>)}</div><button onClick={() => setField("stats", [...data.stats, { value: "1+", label: "NEW STAT" }])} className="mt-4 flex items-center gap-2 text-sm text-red-400"><Plus size={16} /> Add stat</button></AdminSection>

      <AdminSection title="Skills" description="Separate skills with commas."><textarea className={`${inputClass} min-h-24`} value={data.skills.join(", ")} onChange={(e) => setField("skills", e.target.value.split(",").map((skill) => skill.trim()).filter(Boolean))} /></AdminSection>

      <AdminSection title="Experience"><div className="grid gap-4">{data.experiences.map((experience, index) => <div key={experience.id} className="rounded-2xl border border-white/10 bg-black/20 p-4"><div className="grid gap-4 md:grid-cols-3"><Field label="Company"><input className={inputClass} value={experience.company} onChange={(e) => updateExperience(index, "company", e.target.value)} /></Field><Field label="Role"><input className={inputClass} value={experience.role} onChange={(e) => updateExperience(index, "role", e.target.value)} /></Field><Field label="Period"><input className={inputClass} value={experience.period} onChange={(e) => updateExperience(index, "period", e.target.value)} /></Field><Field label="Description" wide><textarea className={`${inputClass} min-h-28`} value={experience.description} onChange={(e) => updateExperience(index, "description", e.target.value)} /></Field></div><button onClick={() => setField("experiences", data.experiences.filter((_, itemIndex) => itemIndex !== index))} className="mt-3 flex items-center gap-2 text-sm text-red-400"><Trash2 size={15} /> Remove experience</button></div>)}</div><button onClick={() => setField("experiences", [...data.experiences, { id: crypto.randomUUID(), company: "", role: "", period: "", description: "" }])} className="mt-4 flex items-center gap-2 text-sm text-red-400"><Plus size={16} /> Add experience</button></AdminSection>

      <AdminSection title="Education"><div className="grid gap-4">{data.education.map((education, index) => <div key={education.id} className="rounded-2xl border border-white/10 bg-black/20 p-4"><div className="grid gap-4 md:grid-cols-3"><Field label="Qualification"><input className={inputClass} value={education.qualification} onChange={(e) => updateEducation(index, "qualification", e.target.value)} /></Field><Field label="Institution"><input className={inputClass} value={education.institution} onChange={(e) => updateEducation(index, "institution", e.target.value)} /></Field><Field label="Period"><input className={inputClass} value={education.period} onChange={(e) => updateEducation(index, "period", e.target.value)} /></Field></div><button onClick={() => setField("education", data.education.filter((_, itemIndex) => itemIndex !== index))} className="mt-3 flex items-center gap-2 text-sm text-red-400"><Trash2 size={15} /> Remove education</button></div>)}</div><button onClick={() => setField("education", [...data.education, { id: crypto.randomUUID(), qualification: "", institution: "", period: "" }])} className="mt-4 flex items-center gap-2 text-sm text-red-400"><Plus size={16} /> Add education</button></AdminSection>

      <AdminSection title="Projects"><div className="grid gap-4">{data.projects.map((project, index) => <div key={project.id} className="rounded-2xl border border-white/10 bg-black/20 p-4"><div className="grid gap-4 md:grid-cols-2"><Field label="Project title"><input className={inputClass} value={project.title} onChange={(e) => updateProject(index, "title", e.target.value)} /></Field><Field label="Project URL"><input className={inputClass} value={project.url} onChange={(e) => updateProject(index, "url", e.target.value)} placeholder="https://..." /></Field><Field label="Description" wide><textarea className={`${inputClass} min-h-24`} value={project.description} onChange={(e) => updateProject(index, "description", e.target.value)} /></Field><Field label="Image path"><input className={inputClass} value={project.image} onChange={(e) => updateProject(index, "image", e.target.value)} /></Field><label className="flex cursor-pointer items-center justify-center gap-2 self-end rounded-xl border border-dashed border-white/20 px-4 py-3 text-sm"><Upload size={17} /> Upload project image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={(e) => upload(e, (url) => updateProject(index, "image", url))} /></label></div><button onClick={() => setField("projects", data.projects.filter((_, itemIndex) => itemIndex !== index))} className="mt-3 flex items-center gap-2 text-sm text-red-400"><Trash2 size={15} /> Remove project</button></div>)}</div><button onClick={() => setField("projects", [...data.projects, { id: crypto.randomUUID(), title: "", description: "", url: "", image: "" }])} className="mt-4 flex items-center gap-2 text-sm text-red-400"><Plus size={16} /> Add project</button></AdminSection>

      <div className="sticky bottom-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-neutral-900/95 p-4 shadow-2xl backdrop-blur sm:flex-row"><p className={status.toLowerCase().includes("could") || status.toLowerCase().includes("failed") ? "text-sm text-red-400" : "text-sm text-neutral-300"}>{status || "Changes are not published until you save."}</p><button onClick={save} disabled={saving} className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-400 px-5 py-3 font-bold text-neutral-950 hover:bg-red-300 disabled:opacity-60 sm:w-auto"><Save size={18} /> {saving ? "Saving..." : "Save changes"}</button></div>
    </div>
  </main>;

  function updateExperience(index: number, field: string, value: string) { setData((current) => ({ ...current, experiences: current.experiences.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item) })); }
  function updateEducation(index: number, field: string, value: string) { setData((current) => ({ ...current, education: current.education.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item) })); }
  function updateProject(index: number, field: string, value: string) { setData((current) => ({ ...current, projects: current.projects.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item) })); }
}

function AdminSection({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) { return <section className="rounded-3xl border border-white/10 bg-neutral-900 p-5 sm:p-7"><h2 className="text-2xl font-bold">{title}</h2>{description && <p className="mt-1 text-sm text-neutral-500">{description}</p>}<div className="mt-5">{children}</div></section>; }
function Field({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) { return <label className={`${labelClass} ${wide ? "md:col-span-full" : ""}`}>{label}{children}</label>; }
