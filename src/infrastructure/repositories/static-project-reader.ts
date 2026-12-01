import type { Project } from '@/domain/entities/project';
import type { ProjectReader } from '@/domain/ports/project-reader';
import { PORTFOLIO_PROJECTS } from '@/infrastructure/data/portfolio-content';

export class StaticProjectReader implements ProjectReader {
  private readonly projects: readonly Project[];
  private readonly projectsBySlug: ReadonlyMap<string, Project>;

  constructor(projects: readonly Project[] = PORTFOLIO_PROJECTS) {
    this.projects = projects;
    this.projectsBySlug = new Map(projects.map((project) => [project.slug, project]));
  }

  getAll(): readonly Project[] {
    return this.projects;
  }

  getBySlug(slug: string): Project | undefined {
    return this.projectsBySlug.get(slug);
  }
}
