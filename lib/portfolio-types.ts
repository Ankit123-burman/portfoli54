export type Stat = { value: string; label: string };

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  url: string;
  image: string;
};

export type Education = {
  id: string;
  qualification: string;
  institution: string;
  period: string;
};

export type PortfolioData = {
  name: string;
  headlinePrimary: string;
  headlineSecondary: string;
  bio: string;
  profileImage: string;
  resumeUrl: string;
  phone: string;
  location: string;
  languages: string[];
  socials: {
    instagram: string;
    github: string;
    linkedin: string;
    email: string;
  };
  stats: Stat[];
  experiences: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
};
