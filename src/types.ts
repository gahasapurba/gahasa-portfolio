export interface Stat {
  label: string;
  value: string;
  highlight: string;
}

export interface WorkExperience {
  period: string;
  role: string;
  department: string;
  company: string;
  type: string;
  location: string;
  badge: string;
  isCurrent: boolean;
  description: string;
  bullets: string[];
  tags: string[];
}

export interface OrganizationalExperience {
  period: string;
  role: string;
  organization: string;
  institution: string;
  location: string;
  badge: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export const PROJECT_CATEGORIES = [
  'Fintech & Enterprise',
  'Fullstack Web',
  'Personal Software',
  'Enterprise System',
  'Tool & Utility',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  metrics: string;
  image: string | null;
  description: string;
  highlights: string[];
  tech: string[];
  /** Studi kasus singkat; hanya untuk proyek yang datanya dikonfirmasi pemilik. */
  caseStudy?: {
    problem: string;
    approach: string[];
    outcome: string[];
  };
  links: {
    demo: string | null;
    github: string | null;
    internal: boolean;
    badge: string;
  };
}

export interface Recommendation {
  author: string;
  role: string;
  company: string;
  text: string;
  date: string;
  relation: string;
}

export interface Education {
  institution: string;
  degree: string;
  honor: string;
  period: string;
  location: string;
  award?: string;
  details: string;
}

export interface PersonalData {
  fullName: string;
  shortName: string;
  headline: string;
  location: string;
  subLocation: string;
  email: string;
  whatsapp: string;
  whatsappNumber: string;
  whatsappLink: string;
  linktree: string;
  resumeUrl: string;
  linkedin: string;
  github: string;
  portfolio: string;
  oldPortfolio: string;
  twitter: string;
  status: string;
  avatar: string;
  about: string;
  summaryNote: string;
  stats: Stat[];
  workExperiences: WorkExperience[];
  organizationalExperiences: OrganizationalExperience[];
  projects: Project[];
  skills: {
    backend: string[];
    frontend: string[];
    architecture: string[];
  };
  recommendations: Recommendation[];
  education: Education[];
}
