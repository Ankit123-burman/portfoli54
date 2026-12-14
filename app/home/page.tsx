import Link from "next/link";
import { connection } from "next/server";
import { BriefcaseBusiness, FolderKanban, GraduationCap, Home as HomeIcon, Mail, Wrench } from "lucide-react";
import ContentSection from "@/components/content/ContentSection";
import { getPortfolio } from "@/lib/portfolio-store";

export const instant = false;

export default async function Home() {
  await connection();
  const data = await getPortfolio();
  return <div className="min-h-dvh bg-[#171717]">
    <header className="sticky top-0 z-30 flex w-full justify-center px-4 py-3"><nav aria-label="Portfolio sections" className="rounded-2xl border border-white/10 bg-neutral-900/80 px-3 py-2 shadow-2xl backdrop-blur-xl"><ul className="flex items-center gap-1 text-neutral-400 [&_a]:flex [&_a]:h-10 [&_a]:w-10 [&_a]:items-center [&_a]:justify-center [&_a]:rounded-xl [&_a]:transition [&_a]:hover:bg-white/10 [&_a]:hover:text-white">
      <li><Link href="#about" aria-label="About"><HomeIcon size={19} /></Link></li><li><Link href="#projects" aria-label="Sector expertise"><FolderKanban size={19} /></Link></li><li><Link href="#experience" aria-label="Experience"><BriefcaseBusiness size={19} /></Link></li><li><Link href="#education" aria-label="Education"><GraduationCap size={19} /></Link></li><li><Link href="#skills" aria-label="Skills"><Wrench size={19} /></Link></li><li><Link href="#contact" aria-label="Contact"><Mail size={19} /></Link></li>
    </ul></nav></header><ContentSection data={data} /></div>;
}
