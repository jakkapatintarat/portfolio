import type { LocalizedText } from './locale';

export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'backend' | 'systems';

export type ProjectPreviewKind =
  | 'dashboard'
  | 'architecture'
  | 'terminal'
  | 'commerce'
  | 'ai-workflow';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  architectureHighlights: LocalizedText[];
  impactMetrics: ProjectMetric[];
  category: Exclude<ProjectCategory, 'all'>;
  techStack: string[];
  featured: boolean;
  year: string;
  role: LocalizedText;
  repoUrl?: string;
  liveUrl?: string;
  previewKind: ProjectPreviewKind;
}

export interface ProjectFilter {
  category: ProjectCategory;
  query: string;
}

/**
 * Evaluates whether a project satisfies both category and free-text search filters.
 */
export function matchesProjectFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter.category !== 'all' && project.category !== filter.category) {
    return false;
  }

  const normalizedQuery = filter.query.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  const searchableParts = [
    project.title,
    project.tagline.en,
    project.tagline.th,
    project.summary.en,
    project.summary.th,
    ...project.techStack,
  ];

  return searchableParts.some((part) => part.toLowerCase().includes(normalizedQuery));
}

/**
 * Returns a new array sorted with featured projects first, then newest year, then title ascending.
 */
export function sortProjectsForShowcase(projects: readonly Project[]): Project[] {
  return [...projects].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }

    const yearCompare = b.year.localeCompare(a.year);
    if (yearCompare !== 0) {
      return yearCompare;
    }

    return a.title.localeCompare(b.title);
  });
}
