'use client';

import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { usePreferences } from '@/presentation/context/preferences-context';

interface NavbarProps {
  monogram: string;
  brandName: string;
}

export function Navbar({ monogram, brandName }: NavbarProps) {
  const { locale, setLocale, theme, toggleTheme, t } = usePreferences();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/#about', label: t.nav.about },
    { href: '/#projects', label: t.nav.projects },
    { href: '/#skills', label: t.nav.skills },
    { href: '/#experience', label: t.nav.experience },
    { href: '/#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-zinc-50/80 backdrop-blur-md dark:border-white/8 dark:bg-[#09090b]/80 print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white font-mono text-xs font-bold tracking-wider text-emerald-600 shadow-xs transition-colors group-hover:border-emerald-500/50 dark:border-white/15 dark:bg-zinc-900 dark:text-emerald-400">
            {monogram}
          </span>
          <span className="hidden sm:inline">{brandName}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/resume"
            className="hidden items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 sm:inline-flex dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/20 dark:hover:text-white"
          >
            <FileText className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            {t.nav.resume}
          </Link>

          <div
            role="group"
            aria-label={t.nav.toggleLocale}
            className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-white/10 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setLocale('th')}
              aria-pressed={locale === 'th'}
              className={`rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors ${
                locale === 'th'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              TH
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors ${
                locale === 'en'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            title={t.nav.toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 md:hidden dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-4 md:hidden dark:border-white/8 dark:bg-[#09090b]">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-900 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <FileText className="h-4 w-4 text-emerald-500" />
              {t.nav.resume}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
