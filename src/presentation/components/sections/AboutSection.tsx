'use client';

import { Compass, Layers, MapPin, Zap } from 'lucide-react';
import type { DeveloperProfile } from '@/domain/entities/profile';
import { usePreferences } from '@/presentation/context/preferences-context';

interface AboutSectionProps {
  profile: DeveloperProfile;
}

const VALUE_ICONS = [Layers, Zap, Compass] as const;

export function AboutSection({ profile }: AboutSectionProps) {
  const { t, localize } = usePreferences();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              {t.about.title}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.en}>{localize(paragraph)}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/8 dark:bg-[#111114]">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                  {t.about.locationLabel}
                </div>
                <p className="mt-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {localize(profile.location)}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-white/8 dark:bg-[#111114]">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <Compass className="h-3.5 w-3.5 text-emerald-500" />
                  {t.about.focusLabel}
                </div>
                <p className="mt-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {localize(profile.currentFocus)}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              {t.about.principlesTitle}
            </h3>
            <div className="mt-4 space-y-4">
              {profile.engineeringValues.map((value, index) => {
                const Icon = VALUE_ICONS[index % VALUE_ICONS.length];
                return (
                  <div
                    key={value.id}
                    className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-white/8 dark:bg-[#111114] dark:hover:border-white/15"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                          {localize(value.title)}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {localize(value.description)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
