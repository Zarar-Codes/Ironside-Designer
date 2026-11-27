import React from 'react';
import { motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

export const BrandStatement: React.FC = () => {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative bg-[#F6F4EF] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Typographic Statement */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
              >
                The Ironside Approach
              </motion.p>

              <motion.h2
                id="approach-heading"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 font-display font-bold uppercase tracking-[-0.03em] leading-[1.02] text-[#141413] text-[clamp(2rem,4.4vw,4.15rem)]"
              >
                Good design isn&apos;t just about how a home looks.{' '}
                <span className="block mt-2">
                  It&apos;s how it{' '}
                  <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.12em]">
                    works.
                  </span>
                </span>
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 lg:mt-16 border-t border-[#141413]/12 pt-8 sm:pt-10 grid grid-cols-1 sm:grid-cols-12 gap-8"
            >
              <div className="sm:col-span-8">
                <p className="font-body text-lg sm:text-xl leading-relaxed text-[#141413]/90">
                  We bring together creative building design and practical construction knowledge
                  to create residential spaces that respond to the way people live.
                </p>
                <p className="mt-5 font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
                  From orientation and Brisbane breezes to structural buildability and refined
                  interior junctions, every architectural decision is grounded in both design vision
                  and real-world site craft.
                </p>
              </div>

              <div className="sm:col-span-4 flex flex-col justify-between gap-6 border-t sm:border-t-0 sm:border-l border-[#141413]/12 pt-6 sm:pt-0 sm:pl-6">
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.16em] uppercase text-[#141413]">
                    Design Clarity
                  </p>
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5C574F]">
                    Spaces tailored to your block, sunlight, and daily rhythm.
                  </p>
                </div>
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.16em] uppercase text-[#141413]">
                    Practical Craft
                  </p>
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5C574F]">
                    Informed directly by hands-on residential building expertise.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Architectural Editorial Study */}
          <div className="lg:col-span-5 flex flex-col">
            <ArchitecturalImage
              src={BRAND_ASSETS.approachCourtyard}
              alt="Minimalist contemporary Australian residential courtyard with sunlit board-formed concrete, limestone walling, and vertical timber screening"
              width={1200}
              height={1600}
              className="aspect-[3/4] lg:aspect-auto lg:h-full w-full"
              imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              fallbackTitle="Architectural Materiality Study"
            />
            <div className="mt-3 flex items-center justify-between text-[11px] font-body tracking-[0.14em] uppercase text-[#5C574F]">
              <span>Materiality &amp; Subtropical Light</span>
              <span>Brisbane, QLD</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
