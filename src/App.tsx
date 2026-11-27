/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PROJECTS, ProjectItem } from './data/siteData';
import { Header } from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import { HeroSection } from './components/HeroSection';
import { BrandStatement } from './components/BrandStatement';
import { FoundersSection } from './components/FoundersSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsGallery } from './components/ProjectsGallery';
import { ProjectModal } from './components/ProjectModal';
import { VisualisationSection } from './components/VisualisationSection';
import { DesignProcess } from './components/DesignProcess';
import { BuildPathways } from './components/BuildPathways';
import { InteriorDesignSection } from './components/InteriorDesignSection';
import { StudioSection } from './components/StudioSection';
import { TrustSection } from './components/TrustSection';
import { ContactCTA } from './components/ContactCTA';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

const TRACKED_SECTION_IDS = [
  'home',
  'approach',
  'about',
  'services',
  'projects',
  'visualisation',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<{
    projectType?: string;
    note?: string;
  }>({});

  // Smooth scroll to any homepage section
  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }, []);

  // Track currently visible section for active nav indicator
  useEffect(() => {
    const elements = TRACKED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleEnquireWithPreset = useCallback(
    (projectType: string, projectName?: string) => {
      setSelectedProject(null);
      setEnquiryPrefill({ projectType, note: projectName });
      window.setTimeout(() => handleNavigate('contact'), 80);
    },
    [handleNavigate],
  );

  const handleSelectProjectById = useCallback(
    (projectId: string) => {
      const found = PROJECTS.find((p) => p.id === projectId);
      if (found) {
        setSelectedProject(found);
      } else {
        handleNavigate('projects');
      }
    },
    [handleNavigate],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F4EF] text-[#141413]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#141413] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#F6F4EF]"
        >
          Skip to main content
        </a>

        <Header
          activeSection={activeSection}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigate={handleNavigate}
        />

        <MobileMenu
          isOpen={mobileMenuOpen}
          activeSection={activeSection}
          onClose={() => setMobileMenuOpen(false)}
          onNavigate={handleNavigate}
        />

        <main id="main-content">
          {/* Section 01: Cinematic Architectural Hero */}
          <HeroSection onNavigate={handleNavigate} />

          {/* Section 02: Brand Statement */}
          <BrandStatement />

          {/* Section 03: The Brothers Behind Ironside */}
          <FoundersSection />

          {/* Section 04: Services */}
          <ServicesSection
            onSelectServiceEnquiry={(projectType) => handleEnquireWithPreset(projectType)}
          />

          {/* Section 05: Signature Project Portfolio */}
          <ProjectsGallery onSelectProject={setSelectedProject} />

          {/* Section 06: 3D Visualisation Experience (Live Three.js 3D Studio + Before/After Slider) */}
          <VisualisationSection
            onEnquireVisualisation={() => handleEnquireWithPreset('3D Visualisation')}
          />

          {/* Section 07: The Design Process */}
          <DesignProcess />

          {/* Section 08: Design + Construction Flexibility */}
          <BuildPathways
            onSelectPathway={(projectType) => handleEnquireWithPreset(projectType)}
          />

          {/* Section 09: Interior Design Collaboration (Veronica Crewe · Arc+Arlo) */}
          <InteriorDesignSection />

          {/* Section 10: The Ironside Studio (Albion, Brisbane) */}
          <StudioSection />

          {/* Section 11: Verified Credentials & Trust */}
          <TrustSection />

          {/* Section 12: Final Conversion CTA */}
          <ContactCTA onStartConversation={() => handleNavigate('contact')} />

          {/* Section 13: Contact Form */}
          <ContactForm
            preselectedProjectType={enquiryPrefill.projectType}
            preselectedNote={enquiryPrefill.note}
          />
        </main>

        {/* Section 14: Architectural Footer */}
        <Footer
          onNavigate={handleNavigate}
          onSelectProjectById={handleSelectProjectById}
        />

        {/* Interactive Portfolio Lightbox Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onEnquireProject={(enquiryType, projectName) =>
            handleEnquireWithPreset(enquiryType, projectName)
          }
        />
      </div>
    </MotionConfig>
  );
}
