'use client';

import { ArrowUp } from 'lucide-react';
import Link from 'next/link';
import type { SocialLink } from '@/domain/entities/profile';
import { SocialIcon } from '@/presentation/components/common/SocialIcon';
import { usePreferences } from '@/presentation/context/preferences-context';

interface FooterProps {
  name: string;
  socialLinks: readonly SocialLink[];
}

export function Footer({ name, socialLinks }: FooterProps) {
  const { t } = usePreferences();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50 py-10 dark:border-white/8 dark:bg-[#09090b] print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            © 2026 {name}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{t.footer.builtWith}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-zinc-100"
              >
                <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <Link
            href="/#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            {t.footer.backToTop}
          </Link>
        </div>
      </div>
    </footer>
  );
}
