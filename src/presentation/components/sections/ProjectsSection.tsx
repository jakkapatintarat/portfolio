'use client';

import { ArrowUpRight, ExternalLink, Search, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { filterProjects } from '@/application/use-cases/filter-projects';
import type { Project, ProjectCategory } from '@/domain/entities/project';
import { SocialIcon } from '@/presentation/components/common/SocialIcon';
import { ProjectPreviewArt } from '@/presentation/components/projects/ProjectPreviewArt';
import { usePreferences } from '@/presentation/context/preferences-context';

interface ProjectsSectionProps {
  projects: readonly Project[];
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: readonly ProjectCategory[] = [
  'all',
  'fullstack',
  'frontend',
  'backend',
  'systems',
];

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const { t, localize } = usePreferences();
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const { filtered, countsByCategory } = useMemo(
    () => filterProjects(projects, { category, query }),
    [projects, category, query],
  );

  const handleReset = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              {t.projects.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {t.projects.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.projects.title}>
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white'
                  }`}
                >
                  <span>{t.projects.categories[cat]}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      active
                        ? 'bg-white/20 text-white dark:bg-zinc-900/15 dark:text-zinc-950'
                        : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    {countsByCategory[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              id="project-search"
              name="projectSearch"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.projects.searchPlaceholder}
              aria-label={t.projects.searchPlaceholder}
              className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pr-9 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#111114] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.projects.resetFilters}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-zinc-300 bg-white/70 p-12 text-center dark:border-white/15 dark:bg-[#111114]/60">
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {t.projects.emptyTitle}
            </p>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              {t.projects.emptyDescription}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              {t.projects.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((project) => {
              const primaryMetric = project.impactMetrics[0];
              return (
                <article
                  key={project.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg dark:border-white/8 dark:bg-[#111114] dark:hover:border-white/20"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="block w-full text-left focus:outline-none"
                      aria-label={`${project.title} — ${t.projects.quickPreview}`}
                    >
                      <ProjectPreviewArt kind={project.previewKind} title={project.title} />
                    </button>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
                          {t.projects.categories[project.category]}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                            <Sparkles className="h-3 w-3" />
                            {t.projects.featuredBadge}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {localize(project.tagline)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {localize(project.summary)}
                    </p>

                    {primaryMetric && (
                      <div className="mt-4 inline-flex items-baseline gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/8 px-3 py-1.5">
                        <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
                          {primaryMetric.value}
                        </span>
                        <span className="text-xs text-zinc-600 dark:text-zinc-400">
                          {localize(primaryMetric.label)}
                        </span>
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/8 dark:bg-zinc-900/70 dark:text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-white/8">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-xs font-semibold text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
                      >
                        {t.projects.quickPreview}
                      </button>
                      <span className="text-zinc-300 dark:text-zinc-700">•</span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                      >
                        {t.projects.viewCaseStudy}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} ${t.projects.sourceCode}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
                        >
                          <SocialIcon platform="github" className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} ${t.projects.liveDemo}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
