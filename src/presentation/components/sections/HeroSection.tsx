'use client';

import { ArrowRight, Check, Copy, FileText } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { DeveloperProfile } from '@/domain/entities/profile';
import { SocialIcon } from '@/presentation/components/common/SocialIcon';
import { usePreferences } from '@/presentation/context/preferences-context';

interface HeroSectionProps {
  profile: DeveloperProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const { t, localize } = usePreferences();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-white/8"
    >
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/12" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          {profile.isAvailable && (
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {localize(profile.availability)}
            </span>
          )}
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {localize(profile.role)}
          </span>
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-zinc-50">
          {localize(profile.name)}
        </h1>

        <p className="mt-4 max-w-3xl text-xl font-medium tracking-tight text-zinc-700 sm:text-2xl dark:text-zinc-300">
          {localize(profile.headline)}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {localize(profile.subheadline)}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            {t.hero.viewProjects}
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-white/12 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-zinc-800"
          >
            <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            {t.hero.viewResume}
          </Link>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100/80 px-4 py-3 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-200/70 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                {t.hero.emailCopied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {profile.email}
              </>
            )}
          </button>
        </div>

        <div className="mt-8 flex items-center gap-3">
          {profile.socialLinks.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-zinc-100"
            >
              <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
              <span>{social.label}</span>
            </a>
          ))}
        </div>

        <div className="mt-14 grid gap-4 border-t border-zinc-200/80 pt-8 sm:grid-cols-3 dark:border-white/8">
          {profile.highlightStats.map((stat) => (
            <div
              key={stat.label.en}
              className="rounded-xl border border-zinc-200/80 bg-white/80 p-4 backdrop-blur-xs dark:border-white/8 dark:bg-[#111114]/80"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {localize(stat.label)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
