# Developer Portfolio

Modern Dark Minimalist Developer Portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, structured with **Clean Architecture** and bilingual **Thai / English (TH/EN)** support.

## Features

- **Modern Dark Minimalist UI** with instant Dark / Light mode toggle (Dark default, zero theme flash).
- **Bilingual TH / EN** switcher across all navigation, sections, projects, case studies, and resume.
- **Filterable & Searchable Projects Showcase** with bespoke SVG preview art, Quick Preview Modal, and dedicated `/projects/[slug]` Case Study pages.
- **Categorized Tech Stack**, **Experience & Education Timeline**, and **Contact Section** (one-click email copy + validated form).
- **Printable Bilingual Resume** at `/resume` optimized for A4 PDF export (`Print / Save PDF`).

## Architecture

```text
src/
├── domain/          # Pure TypeScript entities, validation & segregated ports (no framework imports)
├── application/     # Use cases: getPortfolioOverview, filterProjects, getProjectDetail
├── infrastructure/  # Content data, static repository adapters, and TH/EN UI dictionary
├── presentation/    # React context, sections, modals, case study & resume views
└── app/             # Next.js App Router pages (/, /projects/[slug], /resume)
```

## Customizing Your Content

All personal info, projects, skills, work experience, and education live in one file:

- [`src/infrastructure/data/portfolio-content.ts`](src/infrastructure/data/portfolio-content.ts)

Update `DEVELOPER_PROFILE`, `PORTFOLIO_PROJECTS`, `SKILL_GROUPS`, `WORK_EXPERIENCES`, and `EDUCATION_HISTORY` with your own details.

## Development & Verification

```bash
npm install
npm run dev       # Start local dev server at http://localhost:3000
npm test          # Run Vitest domain & use-case unit tests
npm run typecheck # Run TypeScript type checker
npm run lint      # Run ESLint
npm run build     # Build production bundle
```

## Deployment

- **Vercel (Recommended)**: Push to GitHub and import the repository in Vercel — zero extra configuration required.
- **Static Hosting**: `next.config.ts` already configures `images: { unoptimized: true }`. You can add `output: 'export'` if deploying purely static files.
