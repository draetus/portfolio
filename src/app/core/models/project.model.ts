export interface ProjectItem {
  slug: string;
  name: string;
  company: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featured: boolean;
  url?: string;
  repositoryUrl?: string;
}
