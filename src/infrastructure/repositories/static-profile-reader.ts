import type {
  DeveloperProfile,
  EducationItem,
  ExperienceItem,
  SkillGroup,
} from '@/domain/entities/profile';
import type { ProfileReader } from '@/domain/ports/profile-reader';
import {
  DEVELOPER_PROFILE,
  EDUCATION_HISTORY,
  SKILL_GROUPS,
  WORK_EXPERIENCES,
} from '@/infrastructure/data/portfolio-content';

export class StaticProfileReader implements ProfileReader {
  getProfile(): DeveloperProfile {
    return DEVELOPER_PROFILE;
  }

  getSkillGroups(): readonly SkillGroup[] {
    return SKILL_GROUPS;
  }

  getExperiences(): readonly ExperienceItem[] {
    return WORK_EXPERIENCES;
  }

  getEducation(): readonly EducationItem[] {
    return EDUCATION_HISTORY;
  }
}
