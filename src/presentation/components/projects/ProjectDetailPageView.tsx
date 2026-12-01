'use client';

import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import type { DeveloperProfile } from '@/domain/entities/profile';
import type { Project } from '@/domain/entities/project';
import { SocialIcon } from '@/presentation/components/common/SocialIcon';
import { Footer } from '@/presentation/components/layout/Footer';
import { Navbar } from '@/presentation/components/layout/Navbar';
import { ProjectPreviewArt } from '@/presentation/components/projects/ProjectPreviewArt';
import { usePreferences } from '@/presentation/context/preferences-context';

interface ProjectDetailPageViewProps {
  profile: DeveloperProfile;
  project: Project;
  relatedProjects: readonly Project[];
}

export function ProjectDetailPageView({
  profile,
  project,
  relatedProjects,
}: ProjectDetailPageViewProps) {
  const { t, localize } = usePreferences();
  const brandName = localize(profile.name);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar monogram={profile.monogram} brandName={brandName} />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.projects.caseStudy.backToProjects}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
              {t.projects.categories[project.category]}
            </span>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t.projects.modal.yearLabel}: {project.year}
            </span>
            <span className="text-zinc-400 dark:text-zinc-600">•</span>
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {t.projects.modal.roleLabel}: {localize(project.role)}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
            {project.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {localize(project.tagline)}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t.projects.liveDemo}
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 dark:border-white/12 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/25"
              >
                <SocialIcon platform="github" className="h-3.5 w-3.5" />
                {t.projects.sourceCode}
              </a>
            )}
          </div>

          <div className="mt-8">
            <ProjectPreviewArt kind={project.previewKind} title={project.title} />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {project.impactMetrics.map((metric) => (
              <div
                key={metric.label.en}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/8 dark:bg-[#111114]"
              >
                <div className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {localize(metric.label)}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                {t.projects.modal.problemTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {localize(project.problem)}
              </p>
            </section>

            <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                {t.projects.modal.solutionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {localize(project.solution)}
              </p>
            </section>
          </div>

          <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              {t.projects.modal.architectureTitle}
            </h2>
            <ul className="mt-4 space-y-3">
              {project.architectureHighlights.map((highlight) => (
                <li
                  key={highlight.en}
                  className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{localize(highlight)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              {t.projects.modal.stackTitle}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {relatedProjects.length > 0 && (
            <section className="mt-14 border-t border-zinc-200/80 pt-10 dark:border-white/8">
              <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {t.projects.caseStudy.relatedTitle}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {relatedProjects.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/projects/${related.slug}`}
                    className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-white/8 dark:bg-[#111114] dark:hover:border-white/20"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                        {t.projects.categories[related.category]}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="mt-2 text-base font-bold text-zinc-950 dark:text-zinc-100">
                      {related.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {localize(related.tagline)}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer name={brandName} socialLinks={profile.socialLinks} />
    </div>
  );
}
