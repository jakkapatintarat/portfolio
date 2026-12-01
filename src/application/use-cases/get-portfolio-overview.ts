import type {
  DeveloperProfile,
  EducationItem,
  ExperienceItem,
  SkillGroup,
} from '@/domain/entities/profile';
import { sortProjectsForShowcase, type Project } from '@/domain/entities/project';
import type { ProfileReader } from '@/domain/ports/profile-reader';
import type { ProjectReader } from '@/domain/ports/project-reader';

export interface PortfolioOverview {
  profile: DeveloperProfile;
  projects: Project[];
  featuredProjects: Project[];
  skillGroups: readonly SkillGroup[];
  experiences: readonly ExperienceItem[];
  education: readonly EducationItem[];
}

export interface PortfolioOverviewDeps {
  profileReader: ProfileReader;
  projectReader: ProjectReader;
}

/**
 * Aggregates the developer's profile, sorted showcase projects, skills, and career history.
 */
export function getPortfolioOverview(deps: PortfolioOverviewDeps): PortfolioOverview {
  const projects = sortProjectsForShowcase(deps.projectReader.getAll());
  const featuredProjects = projects.filter((project) => project.featured);

  return {
    profile: deps.profileReader.getProfile(),
    projects,
    featuredProjects,
    skillGroups: deps.profileReader.getSkillGroups(),
    experiences: deps.profileReader.getExperiences(),
    education: deps.profileReader.getEducation(),
  };
}
