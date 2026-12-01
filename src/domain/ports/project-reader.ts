import type { Project } from '../entities/project';

/**
 * Segregated read-only port for retrieving portfolio projects.
 */
export interface ProjectReader {
  getAll(): readonly Project[];
  getBySlug(slug: string): Project | undefined;
}
