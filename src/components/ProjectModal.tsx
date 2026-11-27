import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/siteData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onEnquireProject: (enquiryType: string, projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  onEnquireProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const handlePrev = () => {
    if (currentIdx < 0) return;
    onSelectProject(PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]);
  };
  const handleNext = () => {
    if (currentIdx < 0) return;
    onSelectProject(PROJECTS[(currentIdx + 1) % PROJECTS.length]);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/88 p-4 sm:p-6 lg:p-10 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-6xl bg-[#F6F4EF] text-[#141413] overflow-hidden shadow-2xl"
          >
            {/* Top Modal Bar */}
            <div className="flex items-center justify-between border-b border-[#141413]/12 px-5 sm:px-8 py-4">
              <div className="flex items-center gap-3 text-xs font-body tracking-[0.16em] uppercase text-[#5C574F]">
                <span className="tabular-nums font-semibold text-[#141413]">
                  0{currentIdx + 1} / 0{PROJECTS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#141413]/15 text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#F6F4EF]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#141413]/15 text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#F6F4EF]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project lightbox"
                  className="ml-2 inline-flex h-10 w-10 items-center justify-center bg-[#141413] text-[#F6F4EF] transition-colors hover:bg-[#2B2926]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[82vh] overflow-y-auto">
              {/* Large Media Column */}
              <div className="lg:col-span-7 bg-[#141413] flex items-center justify-center">
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.category}`}
                  referrerPolicy="no-referrer"
                  className="h-full max-h-[52vh] lg:max-h-[74vh] w-full object-cover"
                />
              </div>

              {/* Project Narrative & Conversion Column */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#F6F4EF]">
                <div>
                  <p className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-[#9C8056]">
                    {project.location}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.025em] text-[#141413]"
                  >
                    {project.name}
                  </h3>
                  <p className="mt-4 font-body text-sm sm:text-base leading-relaxed text-[#141413]/90">
                    {project.story}
                  </p>

                  {/* Design Highlights */}
                  <div className="mt-7 border-t border-[#141413]/12 pt-6">
                    <h4 className="font-display text-xs font-bold tracking-[0.18em] uppercase text-[#141413]">
                      Design Highlights
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 font-body text-sm leading-relaxed text-[#5C574F]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-px w-3 shrink-0 bg-[#9C8056]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 font-body text-[11px] text-[#5C574F]/80">
                    {project.visualNote}
                  </p>
                </div>

                {/* Conversion CTA */}
                <div className="mt-8 pt-6 border-t border-[#141413]/12 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => onEnquireProject(project.enquiryType, project.name)}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#141413] px-6 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F4EF] transition-colors hover:bg-[#9C8056]"
                  >
                    <span>Enquire About a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
