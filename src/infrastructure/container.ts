import { StaticProfileReader } from '@/infrastructure/repositories/static-profile-reader';
import { StaticProjectReader } from '@/infrastructure/repositories/static-project-reader';

/**
 * Composition root for server components to obtain read-only portfolio ports.
 */
export function createPortfolioServices() {
  return {
    profileReader: new StaticProfileReader(),
    projectReader: new StaticProjectReader(),
  };
}
