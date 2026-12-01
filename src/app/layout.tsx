import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Noto_Sans_Thai } from 'next/font/google';
import type { ReactNode } from 'react';
import { DEVELOPER_PROFILE } from '@/infrastructure/data/portfolio-content';
import { PreferencesProvider } from '@/presentation/context/preferences-context';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const notoSansThai = Noto_Sans_Thai({
  variable: '--font-thai',
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${DEVELOPER_PROFILE.name.en} — ${DEVELOPER_PROFILE.role.en}`,
    template: `%s | ${DEVELOPER_PROFILE.name.en}`,
  },
  description: DEVELOPER_PROFILE.subheadline.en,
  keywords: [
    'Software Engineer',
    'Full-Stack Developer',
    'Next.js',
    'TypeScript',
    'Clean Architecture',
    'Developer Portfolio',
  ],
  openGraph: {
    type: 'website',
    title: `${DEVELOPER_PROFILE.name.en} — ${DEVELOPER_PROFILE.role.en}`,
    description: DEVELOPER_PROFILE.subheadline.en,
    siteName: DEVELOPER_PROFILE.name.en,
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="th"
      className={`dark scroll-smooth ${inter.variable} ${notoSansThai.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased transition-colors duration-200 dark:bg-[#09090b] dark:text-zinc-100">
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
