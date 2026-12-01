'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { usePreferences } from '@/presentation/context/preferences-context';

export function NotFoundView() {
  const { t } = usePreferences();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
        {t.notFound.code}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        {t.notFound.description}
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.notFound.backHome}
      </Link>
    </main>
  );
}
