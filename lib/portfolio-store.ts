import "server-only";

import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { PortfolioData } from "./portfolio-types";

const dataFile = path.join(process.cwd(), "data", "portfolio.json");

export async function getPortfolio(): Promise<PortfolioData> {
  const contents = await readFile(dataFile, "utf8");
  return JSON.parse(contents) as PortfolioData;
}

export async function savePortfolio(data: PortfolioData) {
  const temporaryFile = `${dataFile}.tmp`;
  await writeFile(temporaryFile, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await rename(temporaryFile, dataFile);
}

const text = (value: unknown, max = 5000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const localAsset = (value: unknown) => {
  const asset = text(value, 1000);
  return asset.startsWith("/") && !asset.startsWith("//") ? asset : "";
};

export function sanitizePortfolio(value: unknown): PortfolioData | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  const socials = (input.socials ?? {}) as Record<string, unknown>;

  const stats = Array.isArray(input.stats)
    ? input.stats.slice(0, 8).map((item) => {
        const entry = (item ?? {}) as Record<string, unknown>;
        return { value: text(entry.value, 30), label: text(entry.label, 80) };
      })
    : [];

  const experiences = Array.isArray(input.experiences)
    ? input.experiences.slice(0, 30).map((item) => {
        const entry = (item ?? {}) as Record<string, unknown>;
        return {
          id: text(entry.id, 100) || crypto.randomUUID(),
          company: text(entry.company, 150),
          role: text(entry.role, 150),
          period: text(entry.period, 100),
          description: text(entry.description),
        };
      })
    : [];

  const projects = Array.isArray(input.projects)
    ? input.projects.slice(0, 50).map((item) => {
        const entry = (item ?? {}) as Record<string, unknown>;
        return {
          id: text(entry.id, 100) || crypto.randomUUID(),
          title: text(entry.title, 150),
          description: text(entry.description),
          url: text(entry.url, 1000),
          image: localAsset(entry.image),
        };
      })
    : [];

  const education = Array.isArray(input.education)
    ? input.education.slice(0, 20).map((item) => {
        const entry = (item ?? {}) as Record<string, unknown>;
        return {
          id: text(entry.id, 100) || crypto.randomUUID(),
          qualification: text(entry.qualification, 150),
          institution: text(entry.institution, 200),
          period: text(entry.period, 100),
        };
      })
    : [];

  const skills = Array.isArray(input.skills)
    ? input.skills.map((skill) => text(skill, 60)).filter(Boolean).slice(0, 50)
    : [];

  return {
    name: text(input.name, 150),
    headlinePrimary: text(input.headlinePrimary, 100),
    headlineSecondary: text(input.headlineSecondary, 100),
    bio: text(input.bio),
    profileImage: localAsset(input.profileImage),
    resumeUrl: text(input.resumeUrl, 1000),
    phone: text(input.phone, 50),
    location: text(input.location, 200),
    languages: Array.isArray(input.languages)
      ? input.languages.map((language) => text(language, 60)).filter(Boolean).slice(0, 20)
      : [],
    socials: {
      instagram: text(socials.instagram, 1000),
      github: text(socials.github, 1000),
      linkedin: text(socials.linkedin, 1000),
      email: text(socials.email, 320),
    },
    stats,
    experiences,
    education,
    skills,
    projects,
  };
}
