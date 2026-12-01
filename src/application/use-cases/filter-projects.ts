import {
  matchesProjectFilter,
  type Project,
  type ProjectCategory,
  type ProjectFilter,
} from '@/domain/entities/project';

export interface FilteredProjectsResult {
  filtered: Project[];
  countsByCategory: Record<ProjectCategory, number>;
}

/**
 * Filters projects by category and search query while computing category counts for the active query.
 */
export function filterProjects(
  projects: readonly Project[],
  filter: ProjectFilter,
): FilteredProjectsResult {
  const queryOnlyFilter: ProjectFilter = {
    category: 'all',
    query: filter.query,
  };

  const countsByCategory: Record<ProjectCategory, number> = {
    all: 0,
    fullstack: 0,
    frontend: 0,
    backend: 0,
    systems: 0,
  };

  for (const project of projects) {
    if (matchesProjectFilter(project, queryOnlyFilter)) {
      countsByCategory.all += 1;
      countsByCategory[project.category] += 1;
    }
  }

  const filtered = projects.filter((project) => matchesProjectFilter(project, filter));

  return {
    filtered,
    countsByCategory,
  };
}
