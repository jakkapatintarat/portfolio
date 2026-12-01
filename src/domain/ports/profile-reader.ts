import type {
  DeveloperProfile,
  EducationItem,
  ExperienceItem,
  SkillGroup,
} from '../entities/profile';

/**
 * Segregated read-only port for retrieving developer profile and career data.
 */
export interface ProfileReader {
  getProfile(): DeveloperProfile;
  getSkillGroups(): readonly SkillGroup[];
  getExperiences(): readonly ExperienceItem[];
  getEducation(): readonly EducationItem[];
}
