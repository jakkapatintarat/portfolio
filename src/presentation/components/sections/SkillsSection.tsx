'use client';

import { Boxes, Cpu, Database, Layout } from 'lucide-react';
import type { SkillGroup, SkillGroupId } from '@/domain/entities/profile';
import { usePreferences } from '@/presentation/context/preferences-context';

interface SkillsSectionProps {
  skillGroups: readonly SkillGroup[];
}

const GROUP_ICONS: Record<SkillGroupId, typeof Layout> = {
  frontend: Layout,
  backend: Cpu,
  'data-infra': Database,
  architecture: Boxes,
};

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  const { t, localize } = usePreferences();

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
          {t.skills.eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {t.skills.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {t.skills.subtitle}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id];
            return (
              <div
                key={group.id}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#111114]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-100">
                      {localize(group.title)}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {localize(group.description)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
