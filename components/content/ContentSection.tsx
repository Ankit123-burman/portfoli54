import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import photo from "../../app/SAVE_20240623_202656.jpg";
import { FaGithubSquare, FaInstagramSquare, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { ArrowUpRight, Download, Languages, MapPin, Phone } from "lucide-react";
import Contact from "../contect/Contect";
import Looplogo from "../looplogo/Looplogo";
import type { PortfolioData } from "@/lib/portfolio-types";

const safeLink = (value: string, email = false) => {
  if (!value) return "";
  if (email && !value.includes(":")) return `mailto:${value}`;
  return /^(https?:|mailto:|\/)/i.test(value) ? value : "";
};

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const link = safeLink(href, label === "Email");
  if (!link) return null;
  return <a href={link} aria-label={label} target={link.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><span>{children}</span></a>;
}

function PortfolioImage({ src, alt }: { src: string | StaticImageData; alt: string }) {
  return <Image className="object-cover" src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 360px" />;
}

export default function ContentSection({ data }: { data: PortfolioData }) {
  const profileImage: string | StaticImageData = data.profileImage || photo;
  const resumeLink = safeLink(data.resumeUrl);
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-full flex-col gap-8 overflow-x-hidden px-4 pb-10 pt-6 md:h-[calc(100dvh-72px)] md:max-w-7xl md:flex-row md:gap-12 md:px-6">
      <aside className="min-w-0 w-full max-w-full shrink-0 self-start overflow-hidden rounded-3xl bg-white md:h-full md:w-[32%]">
        <div className="relative m-4 aspect-[4/5] overflow-hidden rounded-2xl md:h-[52%] md:aspect-auto"><PortfolioImage src={profileImage} alt={`${data.name} profile photo`} /></div>
        <div className="px-6 pb-7 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-black">{data.name}</h2>
          <p className="mx-auto mt-4 max-w-sm text-base font-medium leading-7 text-neutral-500">{data.bio}</p>
          <div className="mt-5 grid gap-2 text-left text-sm text-neutral-600">
            {data.location && <p className="flex items-center justify-center gap-2"><MapPin size={16} /> {data.location}</p>}
            {data.phone && <a className="flex items-center justify-center gap-2 transition hover:text-red-500" href={`tel:${data.phone.replace(/\s/g, "")}`}><Phone size={16} /> {data.phone}</a>}
            {data.languages.length > 0 && <p className="flex items-center justify-center gap-2"><Languages size={16} /> {data.languages.join(" / ")}</p>}
          </div>
          {resumeLink && <a href={resumeLink} download={resumeLink.startsWith("/") ? "Parveen-Kumar-CV.pdf" : undefined} className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl bg-black px-4 py-3 font-semibold text-white transition hover:bg-red-500"><Download size={17} /> Download Resume</a>}
          <div className="mt-7 flex justify-center gap-5 text-2xl text-neutral-700 [&_a]:transition [&_a]:hover:scale-110 [&_a]:hover:text-red-500">
            <SocialLink href={data.socials.instagram} label="Instagram"><FaInstagramSquare /></SocialLink>
            <SocialLink href={data.socials.github} label="GitHub"><FaGithubSquare /></SocialLink>
            <SocialLink href={data.socials.linkedin} label="LinkedIn"><FaLinkedin /></SocialLink>
            <SocialLink href={data.socials.email} label="Email"><MdEmail /></SocialLink>
          </div>
        </div>
      </aside>

      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-[#171717] px-1 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:h-full md:px-2">
        <section id="about" className="pt-4">
          <h1 className="break-words text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl xl:text-8xl">{data.headlinePrimary}</h1>
          <h1 className="break-all text-4xl font-bold tracking-tight text-[#353334] sm:break-words sm:text-5xl md:text-6xl xl:text-8xl">{data.headlineSecondary}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-400">{data.bio}</p>
          {resumeLink && <a href={resumeLink} download={resumeLink.startsWith("/") ? "Parveen-Kumar-CV.pdf" : undefined} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-red-400 px-5 py-3 font-bold text-neutral-950 transition hover:-translate-y-0.5 hover:bg-red-300"><Download size={18} /> Download Resume</a>}
          <div className="mt-12 flex flex-wrap gap-x-12 gap-y-7">{data.stats.map((stat, index) => <div key={`${stat.label}-${index}`}><p className="text-5xl font-bold text-white">{stat.value}</p><p className="mt-2 text-xs font-semibold tracking-wider text-neutral-500">{stat.label}</p></div>)}</div>
        </section>

        <section id="projects" className="mt-24" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="text-5xl font-bold text-white md:text-6xl">SECTOR</h2><h2 className="text-5xl font-bold text-[#353334] md:text-6xl">EXPERTISE</h2>
          <div className="mt-7 grid gap-5">
            {data.projects.length ? data.projects.map((project) => {
              const projectUrl = safeLink(project.url);
              return <article key={project.id} className="group overflow-hidden rounded-2xl border border-white/5 bg-neutral-800 sm:flex">
                {project.image && <div className="relative aspect-video w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-44"><PortfolioImage src={project.image} alt={`${project.title} project`} /></div>}
                <div className="min-w-0 flex-1 p-5"><h3 className="text-2xl font-bold text-white">{project.title}</h3><p className="mt-2 leading-7 text-neutral-400">{project.description}</p></div>
                {projectUrl && <a href={projectUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="m-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-400 text-neutral-950 transition group-hover:scale-110"><ArrowUpRight /></a>}
              </article>;
            }) : <p className="rounded-2xl border border-dashed border-white/10 p-6 text-neutral-500">Projects will appear here.</p>}
          </div>
        </section>

        <section id="experience" className="mt-24" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="text-5xl font-bold text-white md:text-6xl">EXPERIENCE</h2>
          <div className="mt-7 grid gap-5">{data.experiences.map((experience) => <article key={experience.id} className="rounded-2xl border border-white/5 bg-neutral-800 p-6">
            <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="text-2xl font-bold text-white">{experience.company}</h3><p className="mt-1 font-medium text-red-400">{experience.role}</p></div><p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">{experience.period}</p></div>
            <p className="mt-4 whitespace-pre-line leading-7 text-neutral-400">{experience.description}</p>
          </article>)}</div>
        </section>

        <section id="education" className="mt-24" aria-labelledby="education-heading">
          <h2 id="education-heading" className="text-5xl font-bold text-white md:text-6xl">EDUCATION</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">{data.education.map((item) => <article key={item.id} className="rounded-2xl border border-white/5 bg-neutral-800 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-400">{item.period}</p>
            <h3 className="mt-2 text-xl font-bold text-white">{item.qualification}</h3>
            <p className="mt-2 leading-6 text-neutral-400">{item.institution}</p>
          </article>)}</div>
        </section>

        <section id="skills" className="mt-24 scroll-mt-24" aria-labelledby="skills-heading"><h2 id="skills-heading" className="text-5xl font-bold text-white md:text-6xl">SKILLS</h2><p className="mt-3 text-neutral-400">BIM platforms, delivery standards, and coordination tools used across international projects.</p><div className="mt-6"><Looplogo skills={data.skills} /></div></section>
        <Contact />
      </div>
    </main>
  );
}
