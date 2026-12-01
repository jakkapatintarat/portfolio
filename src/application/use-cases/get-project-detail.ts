import type { Project } from '@/domain/entities/project';
import type { ProjectReader } from '@/domain/ports/project-reader';

export interface ProjectDetailResult {
  project: Project;
  relatedProjects: Project[];
}

function scoreRelatedProject(source: Project, candidate: Project): number {
  const categoryScore = source.category === candidate.category ? 10 : 0;
  const sourceTech = new Set(source.techStack.map((tech) => tech.toLowerCase()));
  const sharedTechCount = candidate.techStack.reduce(
    (count, tech) => (sourceTech.has(tech.toLowerCase()) ? count + 1 : count),
    0,
  );
  return categoryScore + sharedTechCount;
}

/**
 * Retrieves a single project by slug along with up to two related projects.
 */
export function getProjectDetail(
  projectReader: ProjectReader,
  slug: string,
): ProjectDetailResult | undefined {
  const project = projectReader.getBySlug(slug);
  if (!project) {
    return undefined;
  }

  const relatedProjects = projectReader
    .getAll()
    .filter((candidate) => candidate.slug !== project.slug)
    .map((candidate) => ({
      candidate,
      score: scoreRelatedProject(project, candidate),
    }))
    .sort((a, b) => b.score - a.score || b.candidate.year.localeCompare(a.candidate.year))
    .slice(0, 2)
    .map((entry) => entry.candidate);

  return {
    project,
    relatedProjects,
  };
}
