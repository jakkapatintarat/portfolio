'use client';

import { Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import type { EducationItem, ExperienceItem } from '@/domain/entities/profile';
import { usePreferences } from '@/presentation/context/preferences-context';

interface ExperienceSectionProps {
  experiences: readonly ExperienceItem[];
  education: readonly EducationItem[];
}

export function ExperienceSection({ experiences, education }: ExperienceSectionProps) {
  const { t, localize } = usePreferences();

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
          {t.experience.eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {t.experience.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {t.experience.subtitle}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-zinc-200 lg:col-span-8 dark:before:bg-white/10">
            {experiences.map((item) => (
              <div key={item.id} className="relative pl-10">
                <span className="absolute top-2 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-emerald-600 dark:border-white/15 dark:bg-[#111114] dark:text-emerald-400">
                  <Briefcase className="h-3.5 w-3.5" />
                </span>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-100">
                        {localize(item.role)}
                      </h3>
                      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                        {item.company}
                      </p>
                    </div>
                    <div className="text-right font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      <div>{localize(item.period)}</div>
                      <div className="mt-0.5">{localize(item.location)}</div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {localize(item.summary)}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight.en}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{localize(highlight)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/8 dark:bg-zinc-900 dark:text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              {t.experience.educationTitle}
            </h3>
            <div className="mt-4 space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  {edu.period && (
                    <p className="mt-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {edu.period}
                    </p>
                  )}
                  <h4
                    className={`${edu.period ? 'mt-1' : 'mt-4'} text-base font-bold text-zinc-950 dark:text-zinc-100`}
                  >
                    {localize(edu.degree)}
                  </h4>
                  {edu.institutionUrl ? (
                    <a
                      href={edu.institutionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 transition-colors hover:underline dark:text-emerald-400"
                    >
                      <span>{localize(edu.institution)}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                      {localize(edu.institution)}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {localize(edu.details)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
