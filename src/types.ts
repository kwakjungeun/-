export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  tags: string[];
  images: string[];
  category: 'impactful' | 'real-world' | 'ux-ui' | 'branding' | 'experimental' | 'lightweight';
  order: number;
  isTeam?: boolean;
  theme?: 'light' | 'dark';
  details: {
    overview: string;
    problem: string;
    approach: string;
    design: string;
    outcome: string;
    period: string;
  };
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  description: string;
}

export interface EducationItem {
  school: string;
  department: string;
  startDate: string;
  endDate: string;
}

export interface AboutData {
  intro: string;
  imageUrl?: string;
  strengths: {
    title: string;
    description: string;
    evidence: string;
  }[];
  workExperience: ExperienceItem[];
  otherExperience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
}

export interface PortfolioData {
  name: string;
  jobTitle: string;
  oneLiner: string;
  heroImageUrl?: string;
  projects: Project[];
  about: AboutData;
  contact: {
    email: string;
    github?: string;
    linkedin?: string;
    behance?: string;
    pdfUrl?: string;
  };
}
