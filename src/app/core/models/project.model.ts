export type ProjectGroup = 'sulamerica' | 'palmsoft' | 'personal';

export interface ProjectShared {
  slug: string;
  group: ProjectGroup;
  stack: string[];
  featured: boolean;
  url?: string;
  repositoryUrl?: string;
}

export interface ProjectText {
  name: string;
  company: string;
  role: string;
  summary: string;
  highlights: string[];
}

export type ProjectItem = ProjectShared & ProjectText;
