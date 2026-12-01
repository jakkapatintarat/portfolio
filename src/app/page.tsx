import { getPortfolioOverview } from '@/application/use-cases/get-portfolio-overview';
import { createPortfolioServices } from '@/infrastructure/container';
import { PortfolioHome } from '@/presentation/components/PortfolioHome';

export default function HomePage() {
  const services = createPortfolioServices();
  const overview = getPortfolioOverview(services);

  return <PortfolioHome overview={overview} />;
}
