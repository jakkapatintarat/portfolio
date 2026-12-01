import { describe, expect, it } from 'vitest';
import { filterProjects } from '@/application/use-cases/filter-projects';
import { getProjectDetail } from '@/application/use-cases/get-project-detail';
import {
  matchesProjectFilter,
  sortProjectsForShowcase,
  type Project,
} from '@/domain/entities/project';
import type { ProjectReader } from '@/domain/ports/project-reader';

function makeProject(overrides: Partial<Project> & { slug: string; title: string }): Project {
  return {
    tagline: { th: 'คำอธิบายสั้น', en: 'Short tagline' },
    summary: { th: 'สรุปผลงาน', en: 'Project summary' },
    problem: { th: 'ปัญหา', en: 'Problem' },
    solution: { th: 'วิธีแก้', en: 'Solution' },
    architectureHighlights: [{ th: 'จุดเด่น', en: 'Highlight' }],
    impactMetrics: [{ label: { th: 'Latency', en: 'Latency' }, value: '50ms' }],
    category: 'fullstack',
    techStack: ['Next.js', 'TypeScript'],
    featured: false,
    year: '2025',
    role: { th: 'Lead', en: 'Lead' },
    previewKind: 'dashboard',
    ...overrides,
  };
}

const SAMPLE_PROJECTS: Project[] = [
  makeProject({
    slug: 'alpha',
    title: 'Alpha Telemetry',
    category: 'fullstack',
    featured: false,
    year: '2026',
    techStack: ['Next.js', 'ClickHouse'],
    tagline: { th: 'ระบบมอนิเตอร์แบบเรียลไทม์', en: 'Real-time monitoring' },
  }),
  makeProject({
    slug: 'beta',
    title: 'Beta Gateway',
    category: 'backend',
    featured: true,
    year: '2024',
    techStack: ['Go', 'NATS'],
  }),
  makeProject({
    slug: 'gamma',
    title: 'Gamma UI Kit',
    category: 'frontend',
    featured: true,
    year: '2026',
    techStack: ['React', 'Tailwind CSS'],
  }),
  makeProject({
    slug: 'delta',
    title: 'Delta Worker',
    category: 'backend',
    featured: false,
    year: '2025',
    techStack: ['Go', 'PostgreSQL'],
  }),
];

describe('Project Domain & Use Cases', () => {
  it('sorts featured projects first, then newest year, then title ascending', () => {
    const sorted = sortProjectsForShowcase(SAMPLE_PROJECTS);
    expect(sorted.map((p) => p.slug)).toEqual(['gamma', 'beta', 'alpha', 'delta']);
  });

  it('matches projects by category and bilingual/tech query', () => {
    expect(
      matchesProjectFilter(SAMPLE_PROJECTS[0], { category: 'fullstack', query: 'clickhouse' }),
    ).toBe(true);
    expect(
      matchesProjectFilter(SAMPLE_PROJECTS[0], { category: 'fullstack', query: 'เรียลไทม์' }),
    ).toBe(true);
    expect(
      matchesProjectFilter(SAMPLE_PROJECTS[0], { category: 'backend', query: '' }),
    ).toBe(false);
  });

  it('computes accurate category counts matching the active search query', () => {
    const result = filterProjects(SAMPLE_PROJECTS, { category: 'backend', query: 'Go' });
    expect(result.filtered.map((p) => p.slug)).toEqual(['beta', 'delta']);
    expect(result.countsByCategory).toEqual({
      all: 2,
      fullstack: 0,
      frontend: 0,
      backend: 2,
      systems: 0,
    });
  });

  it('returns project detail with up to 2 related projects ranked by category and shared tech', () => {
    const reader: ProjectReader = {
      getAll: () => SAMPLE_PROJECTS,
      getBySlug: (slug) => SAMPLE_PROJECTS.find((p) => p.slug === slug),
    };

    const detail = getProjectDetail(reader, 'beta');
    expect(detail).toBeDefined();
    expect(detail?.project.slug).toBe('beta');
    expect(detail?.relatedProjects[0]?.slug).toBe('delta');
    expect(detail?.relatedProjects).toHaveLength(2);
    expect(getProjectDetail(reader, 'missing-slug')).toBeUndefined();
  });
});
