import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ProjectsGalleryProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterKey = 'all' | 'custom' | 'renovation' | 'visualisation';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Selected Work' },
  { key: 'custom', label: 'Custom Homes' },
  { key: 'renovation', label: 'Renovations & Extensions' },
  { key: 'visualisation', label: '3D Visualisation' },
];

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  onSelectProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterKey === activeFilter);

  const featured = filteredProjects[0];
  const rest = filteredProjects.slice(1);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#FDFCFA] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Header & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16 border-b border-[#141413]/12">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
            >
              Signature Project Portfolio
            </motion.p>
            <motion.h2
              id="projects-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.8vw,4.5rem)]"
            >
              Spaces That Speak{' '}
              <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.08em]">
                for Themselves.
              </span>
            </motion.h2>
            <p className="mt-5 max-w-xl font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
              Explore residential design work shaped by thoughtful planning, considered details, and
              a close understanding of how people live.
            </p>
          </div>

          {/* Functional Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 bg-[#EAE5DC]/75 p-1.5 self-start lg:self-end"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`whitespace-nowrap px-3.5 py-2 font-body text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#9C8056] ${
                    isSelected
                      ? 'bg-[#141413] text-[#F6F4EF]'
                      : 'text-[#5C574F] hover:text-[#141413]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Oversized Featured Hero Project */}
        {featured && (
          <motion.article
            key={featured.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 lg:mt-16 group cursor-pointer"
          >
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              aria-label={`View ${featured.name} project details`}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C8056]"
            >
              <div className="relative overflow-hidden bg-[#1E1D1B]">
                <ArchitecturalImage
                  src={featured.image}
                  alt={`${featured.name} — ${featured.category} in ${featured.location}`}
                  width={1920}
                  height={1080}
                  sizes="100vw"
                  className="aspect-[16/10] sm:aspect-[16/9] w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={featured.name}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/15 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-9 sm:left-9 sm:right-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#F6F4EF]">
                  <div>
                    <p className="font-body text-xs tracking-[0.18em] uppercase text-[#DFC49B]">
                      Featured Residence · {featured.category} · {featured.location}
                    </p>
                    <h3 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.025em]">
                      {featured.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-2 self-start sm:self-auto bg-[#F6F4EF] px-5 py-3 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors duration-200 group-hover:bg-[#DFC49B]">
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                <p className="lg:col-span-8 font-body text-base sm:text-lg leading-relaxed text-[#141413]/85">
                  {featured.summary}
                </p>
                <p className="lg:col-span-4 lg:text-right font-body text-xs text-[#5C574F]">
                  {featured.visualNote}
                </p>
              </div>
            </button>
          </motion.article>
        )}

        {/* Asymmetric Editorial Grid for Remaining Projects */}
        {rest.length > 0 && (
          <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-10 lg:gap-x-12 items-start">
            {rest.map((project, idx) => {
              // Deliberate asymmetric editorial rhythm:
              // Item 0 (Richmond): 7 cols landscape
              // Item 1 (Gracie): 5 cols vertical portrait with top offset
              // Item 2 (Camber): 5 cols landscape
              // Item 3 (Ithaca): 7 cols wide landscape
              const colSpanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5 md:mt-16'
                    : idx === 2
                      ? 'md:col-span-5'
                      : 'md:col-span-7 md:mt-10';

              const aspectClass =
                project.aspect === 'portrait'
                  ? 'aspect-[3/4]'
                  : project.aspect === 'wide'
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/3]';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.85,
                    delay: (idx % 2) * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group ${colSpanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.name} project details`}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C8056]"
                  >
                    <div className="relative overflow-hidden bg-[#1E1D1B]">
                      <ArchitecturalImage
                        src={project.image}
                        alt={`${project.name} — ${project.category} in ${project.location}`}
                        width={project.aspect === 'portrait' ? 1200 : 1600}
                        height={project.aspect === 'portrait' ? 1600 : 1200}
                        className={`${aspectClass} w-full`}
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        fallbackTitle={project.name}
                      />
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#141413]/12 pb-4">
                      <div>
                        <p className="font-body text-[11px] font-medium tracking-[0.16em] uppercase text-[#5C574F]">
                          {project.category} · {project.location}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#141413] transition-colors group-hover:text-[#9C8056]">
                          {project.name}
                        </h3>
                      </div>

                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413] transition-transform duration-200 group-hover:translate-x-0.5">
                        <span>View Project</span>
                        <ArrowUpRight className="h-4 w-4 text-[#9C8056]" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-3.5 font-body text-sm leading-relaxed text-[#5C574F]">
                      {project.summary}
                    </p>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Portfolio Verification & Honesty Note */}
        <div className="mt-16 pt-8 border-t border-[#141413]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-body text-[#5C574F]">
          <p>
            Portfolio titles reference Ironside Designer Homes&apos; Brisbane residential body of
            work (including Laurel, Richmond, Gracie, Camber, and Ithaca).
          </p>
          <p className="sm:text-right shrink-0">
            Representative architectural imagery used for redesign demonstration.
          </p>
        </div>
      </div>
    </section>
  );
};
