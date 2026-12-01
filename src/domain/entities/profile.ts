import type { LocalizedText } from './locale';

export type SocialPlatform = 'github' | 'linkedin' | 'x' | 'email';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
  handle: string;
}

export interface EngineeringValue {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface HighlightStat {
  label: LocalizedText;
  value: string;
}

export interface DeveloperProfile {
  name: LocalizedText;
  monogram: string;
  role: LocalizedText;
  availability: LocalizedText;
  isAvailable: boolean;
  headline: LocalizedText;
  subheadline: LocalizedText;
  aboutParagraphs: LocalizedText[];
  location: LocalizedText;
  currentFocus: LocalizedText;
  email: string;
  websiteUrl: string;
  highlightStats: HighlightStat[];
  engineeringValues: EngineeringValue[];
  socialLinks: SocialLink[];
}

export type SkillGroupId = 'frontend' | 'backend' | 'data-infra' | 'architecture';

export interface SkillGroup {
  id: SkillGroupId;
  title: LocalizedText;
  description: LocalizedText;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  companyUrl?: string;
  period: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  techStack: string[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  institutionUrl?: string;
  period: string;
  details: LocalizedText;
}
