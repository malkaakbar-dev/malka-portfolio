export type ProjectCategory =
  | 'All'
  | 'AI-Based Projects'
  | 'Personal Portfolio Website'
  | 'Business Websites'
  | 'Creative Web Design'
  | 'AI Image Recognition Projects';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  philosophyNote: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  liveDemoUrl: string;
  githubUrl: string;
  isConceptPlaceholder: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  area: string;
  description: string;
  /** Optional: leave undefined unless you explicitly want to display your own assessed level (0-100). */
  level?: number;
}

export interface AchievementItem {
  id: string;
  kind: 'Certification' | 'Achievement' | 'Workshop' | 'Learning Experience';
  title: string;
  organization: string;
  timeframe: string;
  summary: string;
  isTemplate?: boolean;
}

export interface SocialLinks {
  linkedinUrl: string;
  githubUrl: string;
  email: string;
}

export interface PortfolioState {
  socials: SocialLinks;
  projectLinks: Record<string, {liveDemoUrl: string; githubUrl: string}>;
  achievements: AchievementItem[];
}
