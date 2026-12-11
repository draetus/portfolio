export interface SkillShared {
  keywords: string[];
}

export interface SkillText {
  title: string;
  summary: string;
}

export type SkillCategory = SkillShared & SkillText;
