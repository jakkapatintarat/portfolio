'use client';

import { ArrowLeft, Printer } from 'lucide-react';
import Link from 'next/link';
import type { PortfolioOverview } from '@/application/use-cases/get-portfolio-overview';
import { usePreferences } from '@/presentation/context/preferences-context';

interface ResumeViewProps {
  overview: PortfolioOverview;
}

export function ResumeView({ overview }: ResumeViewProps) {
  const { locale, setLocale, t, localize } = usePreferences();
  const { profile, experiences, skillGroups, featuredProjects, education } = overview;

  const extraSocialLinks = profile.socialLinks.filter((social) => social.platform !== 'email');

  return (
    <div className="min-h-screen bg-zinc-100 py-8 dark:bg-[#09090b] print:bg-white print:py-0">
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-[#111114] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.resume.backToPortfolio}
        </Link>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-0.5 dark:border-white/10 dark:bg-[#111114]">
            <button
              type="button"
              onClick={() => setLocale('th')}
              className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium ${
                locale === 'th'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              TH
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium ${
                locale === 'en'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Printer className="h-3.5 w-3.5" />
            {t.resume.printPdf}
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-4xl rounded-2xl border border-zinc-200 bg-white p-8 text-zinc-900 shadow-sm sm:p-12 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header className="border-b border-zinc-200 pb-6 print:pb-4">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
            {localize(profile.name)}
          </h1>
          <p className="mt-1 text-base font-medium text-emerald-700">{localize(profile.role)}</p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-zinc-600">
            <a href={`mailto:${profile.email}`} className="hover:underline">
              {profile.email}
            </a>
            <span>•</span>
            <span>{localize(profile.location)}</span>
            {extraSocialLinks.map((social) => (
              <span key={social.platform} className="inline-flex items-center gap-4">
                <span>•</span>
                <a href={social.url} target="_blank" rel="noreferrer" className="hover:underline">
                  {social.label}: {social.handle}
                </a>
              </span>
            ))}
          </div>
        </header>

        <section className="mt-6 print:mt-4">
          <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
            {t.resume.summaryTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">
            {localize(profile.subheadline)}
          </p>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
            {t.resume.experienceTitle}
          </h2>
          <div className="mt-3 space-y-5 print:mt-2 print:space-y-3">
            {experiences.map((exp) => {
              const roleText = localize(exp.role);
              const showCompany = !roleText.toLowerCase().includes(exp.company.toLowerCase());

              return (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-zinc-950">
                      {roleText}
                      {showCompany && (
                        <>
                          {' — '}
                          <span className="font-semibold">{exp.company}</span>
                        </>
                      )}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {localize(exp.period)} • {localize(exp.location)}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-zinc-700">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight.en}>{localize(highlight)}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
            {t.resume.projectsTitle}
          </h2>
          <div className="mt-3 space-y-3 print:mt-2 print:space-y-2.5">
            {featuredProjects.map((project) => (
              <div key={project.slug} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-zinc-950">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}{' '}
                    <span className="font-mono text-xs font-normal text-zinc-500">
                      ({project.techStack.slice(0, 4).join(', ')})
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-zinc-500">{project.year}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                  {localize(project.summary)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 break-inside-avoid print:mt-4">
          <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
            {t.resume.skillsTitle}
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 print:mt-2 print:gap-2">
            {skillGroups.map((group) => (
              <div key={group.id} className="text-xs leading-relaxed text-zinc-700">
                <span className="font-semibold text-zinc-950">{localize(group.title)}: </span>
                <span>{group.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 break-inside-avoid print:mt-4">
          <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
            {t.resume.educationTitle}
          </h2>
          <div className="mt-3 space-y-2 print:mt-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-zinc-950">{localize(edu.degree)}</h3>
                  {edu.institutionUrl ? (
                    <a
                      href={edu.institutionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-zinc-700 hover:underline"
                    >
                      {localize(edu.institution)}
                    </a>
                  ) : (
                    <p className="text-xs text-zinc-700">{localize(edu.institution)}</p>
                  )}
                </div>
                {edu.period && (
                  <span className="font-mono text-xs text-zinc-500">{edu.period}</span>
                )}
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
