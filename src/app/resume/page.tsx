import type { Metadata } from 'next';
import { getPortfolioOverview } from '@/application/use-cases/get-portfolio-overview';
import { createPortfolioServices } from '@/infrastructure/container';
import { ResumeView } from '@/presentation/components/resume/ResumeView';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Printable bilingual developer resume and technical experience.',
};

export default function ResumePage() {
  const services = createPortfolioServices();
  const overview = getPortfolioOverview(services);

  return <ResumeView overview={overview} />;
}
