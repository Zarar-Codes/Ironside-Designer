import React from 'react';
import { motion } from 'motion/react';
import { FOUNDERS } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

export const FoundersSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="founders-heading"
      className="relative bg-[#141413] text-[#F6F4EF] border-b border-[#F6F4EF]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 lg:pb-20 border-b border-[#F6F4EF]/12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#C4A77D]"
            >
              The Brothers Behind Ironside
            </motion.p>
            <motion.h2
              id="founders-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#F6F4EF] text-[clamp(2rem,4.8vw,4.5rem)]"
            >
              Design Thinking.
              <span className="block text-[#DFC49B] font-editorial italic font-medium normal-case tracking-normal text-[1.06em] mt-1">
                Construction Know-How.
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="lg:col-span-4"
          >
            <p className="font-body text-sm sm:text-base leading-relaxed text-[#A9A297]">
              Ironside Designer Homes is a family-owned Brisbane studio where creative architectural
              building design and hands-on construction leadership sit at the same table.
            </p>
          </motion.div>
        </div>

        {/* Split Founders Portrait Composition */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {FOUNDERS.map((founder, idx) => (
            <motion.article
              key={founder.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col ${idx === 1 ? 'md:mt-16 lg:mt-24' : ''}`}
            >
              <div className="relative overflow-hidden bg-[#1E1D1B]">
                <ArchitecturalImage
                  src={founder.image}
                  alt={founder.imageAlt}
                  width={1200}
                  height={1600}
                  className="aspect-[3/4] w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackTitle={founder.name}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-50"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <span className="font-body text-[11px] font-medium tracking-[0.2em] uppercase text-[#EAE5DC]/90">
                    0{idx + 1} · Director
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-col">
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#F6F4EF]">
                  {founder.name}
                </h3>
                <p className="mt-2 font-body text-xs font-semibold tracking-[0.18em] uppercase text-[#C4A77D]">
                  {founder.role}
                </p>

                <p className="mt-5 font-body text-sm sm:text-base leading-relaxed text-[#D9D2C5]/85">
                  {founder.bio}
                </p>

                {/* Unboxed typographic capability list (no pills) */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#F6F4EF]/12 pt-5 font-body text-xs text-[#A9A297]">
                  {founder.focus.map((item, fIdx) => (
                    <React.Fragment key={item}>
                      <span>{item}</span>
                      {fIdx < founder.focus.length - 1 && (
                        <span aria-hidden="true" className="text-[#9C8056]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Combined Experience Monument Band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 lg:mt-28 border-t border-b border-[#F6F4EF]/15 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-5">
            <p className="font-display font-extrabold tracking-[-0.04em] leading-none text-[#F6F4EF] text-[clamp(3rem,6.5vw,5.5rem)] tabular-nums">
              35<span className="text-[#C4A77D]">+</span> YEARS
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 lg:border-l lg:border-[#F6F4EF]/15 lg:pl-10">
            <div>
              <p className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.04em] text-[#F6F4EF]">
                Combined Design &amp; Construction Experience
              </p>
              <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-[#A9A297]">
                Complementary perspectives working directly alongside homeowners, builders, and
                developers across Brisbane.
              </p>
            </div>
          </div>
        </motion.div>

        <p className="mt-5 font-body text-[11px] text-[#A9A297]/70">
          Editorial studio portraits presented as representative imagery for this architectural
          redesign concept.
        </p>
      </div>
    </section>
  );
};
