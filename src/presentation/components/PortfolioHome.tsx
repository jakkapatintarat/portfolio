'use client';

import { useState } from 'react';
import type { PortfolioOverview } from '@/application/use-cases/get-portfolio-overview';
import type { Project } from '@/domain/entities/project';
import { Footer } from '@/presentation/components/layout/Footer';
import { Navbar } from '@/presentation/components/layout/Navbar';
import { ProjectDetailModal } from '@/presentation/components/projects/ProjectDetailModal';
import { AboutSection } from '@/presentation/components/sections/AboutSection';
import { ContactSection } from '@/presentation/components/sections/ContactSection';
import { ExperienceSection } from '@/presentation/components/sections/ExperienceSection';
import { HeroSection } from '@/presentation/components/sections/HeroSection';
import { ProjectsSection } from '@/presentation/components/sections/ProjectsSection';
import { SkillsSection } from '@/presentation/components/sections/SkillsSection';
import { usePreferences } from '@/presentation/context/preferences-context';

interface PortfolioHomeProps {
  overview: PortfolioOverview;
}

export function PortfolioHome({ overview }: PortfolioHomeProps) {
  const { localize } = usePreferences();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const brandName = localize(overview.profile.name);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar monogram={overview.profile.monogram} brandName={brandName} />

      <main className="flex-1">
        <HeroSection profile={overview.profile} />
        <AboutSection profile={overview.profile} />
        <ProjectsSection projects={overview.projects} onSelectProject={setSelectedProject} />
        <SkillsSection skillGroups={overview.skillGroups} />
        <ExperienceSection experiences={overview.experiences} education={overview.education} />
        <ContactSection profile={overview.profile} />
      </main>

      <Footer name={brandName} socialLinks={overview.profile.socialLinks} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
