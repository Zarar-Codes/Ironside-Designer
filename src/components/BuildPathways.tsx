import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface BuildPathwaysProps {
  onSelectPathway: (projectType: string) => void;
}

export const BuildPathways: React.FC<BuildPathwaysProps> = ({ onSelectPathway }) => {
  return (
    <section
      id="pathways"
      aria-labelledby="pathways-heading"
      className="relative bg-[#EAE5DC] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Heading Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 lg:pb-20 border-b border-[#141413]/14">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
            >
              Design &amp; Construction Flexibility
            </motion.p>
            <motion.h2
              id="pathways-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.6vw,4.35rem)]"
            >
              One Design Vision.
              <span className="block mt-1">
                Flexibility in How{' '}
                <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.08em]">
                  You Build.
                </span>
              </span>
            </motion.h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
              Engage Ironside Designer Homes purely for building design and technical documentation
              to build with your preferred builder — or explore our integrated construction services
              for selected projects.
            </p>
          </div>
        </div>

        {/* Two Distinct Architectural Pathways */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* PATH A: DESIGN WITH IRONSIDE */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between bg-[#FDFCFA] border border-[#141413]/12"
          >
            <div>
              <div className="overflow-hidden">
                <ArchitecturalImage
                  src={BRAND_ASSETS.projectGracie}
                  alt="Architectural stone and charred timber entrance illustrating custom residential building design"
                  width={1200}
                  height={900}
                  className="aspect-[16/11] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  fallbackTitle="Path A — Design With Ironside"
                />
              </div>

              <div className="p-7 sm:p-10">
                <p className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#9C8056]">
                  Path A · Design &amp; Documentation
                </p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#141413]">
                  Design With Ironside
                </h3>
                <p className="mt-4 font-body text-base leading-relaxed text-[#141413]/85">
                  Residential building design, concepts, documentation, visualisation, and relevant
                  planning coordination — structured so you can tender or build seamlessly with your
                  preferred builder.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#141413]/12 pt-6 font-body text-sm text-[#5C574F]">
                  <li className="flex items-center gap-3">
                    <span className="h-px w-3 bg-[#9C8056]" aria-hidden="true" />
                    <span>Concept design &amp; photorealistic 3D visualisation</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-px w-3 bg-[#9C8056]" aria-hidden="true" />
                    <span>Detailed technical documentation &amp; consultant coordination</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-px w-3 bg-[#9C8056]" aria-hidden="true" />
                    <span>Freedom to engage your preferred builder on site</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-7 sm:px-10 pb-8 sm:pb-10">
              <button
                type="button"
                onClick={() => onSelectPathway('New Home Design')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 border border-[#141413] px-6 py-3.5 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors duration-200 hover:bg-[#141413] hover:text-[#F6F4EF]"
              >
                <span>Enquire About Design Services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.article>

          {/* PATH B: DESIGN + CONSTRUCTION */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between bg-[#141413] text-[#F6F4EF] border border-[#141413]"
          >
            <div>
              <div className="overflow-hidden">
                <ArchitecturalImage
                  src={BRAND_ASSETS.projectCamber}
                  alt="Contemporary concrete and timber residence showcasing integrated design and construction delivery"
                  width={1200}
                  height={900}
                  className="aspect-[16/11] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  fallbackTitle="Path B — Design + Construction"
                />
              </div>

              <div className="p-7 sm:p-10">
                <p className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#DFC49B]">
                  Path B · Integrated Delivery
                </p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em] text-[#F6F4EF]">
                  Design + Construction
                </h3>
                <p className="mt-4 font-body text-base leading-relaxed text-[#EAE5DC]/90">
                  Explore a more integrated design-and-construct approach for suitable projects —
                  keeping architectural intent, practical buildability, and site execution under one
                  family-led roof.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#F6F4EF]/14 pt-6 font-body text-sm text-[#A9A297]">
                  <li className="flex items-center gap-3">
                    <span className="h-px w-3 bg-[#C4A77D]" aria-hidden="true" />
                    <span>Continuity from initial architectural sketch to physical build</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-px w-3 bg-[#C4A77D]" aria-hidden="true" />
                    <span>Direct leadership from Josh &amp; Jesse Ironside</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-px w-3 bg-[#C4A77D]" aria-hidden="true" />
                    <span>Backed by QBCC Designer 1282335 &amp; Open Builder 15150279</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-7 sm:px-10 pb-8 sm:pb-10">
              <button
                type="button"
                onClick={() => onSelectPathway('Design & Construct')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#F6F4EF] px-6 py-3.5 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors duration-200 hover:bg-[#DFC49B]"
              >
                <span>Explore Design + Construction</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
