export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
  category: 'saas' | 'ecommerce' | 'open-source' | 'internal';
  nextTechHighlighted: string[];
}

export interface SkillItem {
  name: string;
  level: number; // percentage
  category: 'frontend' | 'backend' | 'devops' | 'architecture';
  description: string;
  experienceYears: number;
}

export interface NextJsSnippet {
  title: string;
  description: string;
  filename: string;
  code: string;
  explanation: string;
}
