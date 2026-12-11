export interface ExperienceShared {
  company: string;
}

export interface ExperienceText {
  role: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  progression?: string[];
}

export type ExperienceItem = ExperienceShared & ExperienceText;
