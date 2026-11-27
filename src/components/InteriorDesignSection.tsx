import React from 'react';
import { motion } from 'motion/react';
import { BRAND_ASSETS, INTERIOR_PILLARS } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

export const InteriorDesignSection: React.FC = () => {
  return (
    <section
      id="interiors"
      aria-labelledby="interiors-heading"
      className="relative bg-[#FDFCFA] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Image & Collaboration Credit */}
          <div className="lg:col-span-6">
            <ArchitecturalImage
              src={BRAND_ASSETS.interiorArcArlo}
              alt="Contemporary Brisbane interior living and kitchen space featuring honed travertine island, fluted oak joinery, and brushed brass fixtures"
              width={1600}
              height={1200}
              className="aspect-[4/3] w-full"
              imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              fallbackTitle="Arc+Arlo Interior Design Collaboration"
            />
            <div className="mt-5 border-t border-[#141413]/12 pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#141413]">
                In Collaboration With Veronica Crewe
              </p>
              <p className="font-editorial italic text-base text-[#9C8056]">
                Arc+Arlo Interior Design
              </p>
            </div>
          </div>

          {/* Right Typographic Statement & Six Interior Focus Areas */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
            >
              Interior Design Collaboration
            </motion.p>

            <motion.h2
              id="interiors-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.5vw,4.1rem)]"
            >
              The Details{' '}
              <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.1em]">
                Make the Space.
              </span>
            </motion.h2>

            <p className="mt-6 font-body text-base sm:text-lg leading-relaxed text-[#141413]/85">
              Through our dedicated collaboration with{' '}
              <strong className="font-semibold text-[#141413]">
                Veronica Crewe of Arc+Arlo Interior Design
              </strong>
              , interior architecture is considered alongside the structural design — never treated
              as an afterthought.
            </p>

            <p className="mt-4 font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
              Every material junction, joinery profile, colour tone, and fixture selection is
              coordinated so the architectural exterior flows effortlessly into warm, liveable
              interiors.
            </p>

            {/* Clean Typographic Grid of Six Interior Disciplines */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 border-t border-[#141413]/12 pt-8">
              {INTERIOR_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                >
                  <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-[#141413]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#5C574F]">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
