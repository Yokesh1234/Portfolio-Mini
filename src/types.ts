export type SkillCategory = 'All' | 'Frontend' | 'Backend' | 'UI/UX' | 'DevOps' | 'AI';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 0 - 100
  iconName: string;
  description: string;
  years: number;
}

export type ProjectCategory = 'All' | 'Full Stack' | 'AI & ML' | 'Design Systems' | 'Mobile & Web';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  image: string;
  gallery?: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
  highlights?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  isCurrent?: boolean;
  description: string;
  achievements: string[];
  skills: string[];
  logoBg?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
