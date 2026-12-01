import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getProjectDetail } from '@/application/use-cases/get-project-detail';
import { createPortfolioServices } from '@/infrastructure/container';
import { ProjectDetailPageView } from '@/presentation/components/projects/ProjectDetailPageView';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const { projectReader } = createPortfolioServices();
  return projectReader.getAll().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { projectReader } = createPortfolioServices();
  const detail = getProjectDetail(projectReader, slug);

  if (!detail) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: detail.project.title,
    description: detail.project.tagline.en,
  };
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const { profileReader, projectReader } = createPortfolioServices();
  const detail = getProjectDetail(projectReader, slug);

  if (!detail) {
    notFound();
  }

  return (
    <ProjectDetailPageView
      profile={profileReader.getProfile()}
      project={detail.project}
      relatedProjects={detail.relatedProjects}
    />
  );
}

function ProjectDetailFallback() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-6 w-36 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-8 h-10 w-2/3 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-4 h-5 w-1/2 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-8 aspect-[16/9] w-full animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-900" />
    </div>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
