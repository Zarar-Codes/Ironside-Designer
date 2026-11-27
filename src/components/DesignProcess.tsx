import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STAGES } from '../data/siteData';

export const DesignProcess: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-[#F6F4EF] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 lg:pb-20">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
            >
              The Design Process
            </motion.p>
            <motion.h2
              id="process-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.5vw,4.2rem)]"
            >
              Every Great Home Starts With a{' '}
              <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.08em]">
                Thoughtful Process.
              </span>
            </motion.h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
              Six structured architectural stages guiding you transparently from initial site
              discovery to technical documentation, approvals, and construction coordination.
            </p>
          </div>
        </div>

        {/* Desktop Horizontal Architectural Timeline */}
        <div className="hidden lg:block relative pt-6">
          {/* Connecting Architectural Baseline & Animated Fill */}
          <div className="relative h-px w-full bg-[#141413]/15 mb-12" aria-hidden="true">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="absolute inset-0 bg-[#141413]/40"
            />
            <motion.div
              animate={{ scaleX: (activeStage + 1) / PROCESS_STAGES.length }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="absolute inset-y-0 left-0 w-full bg-[#9C8056] h-[2px] -top-[0.5px]"
            />
          </div>

          <div className="grid grid-cols-6 gap-6">
            {PROCESS_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <motion.button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative text-left flex flex-col justify-between p-5 border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#9C8056] ${
                    isSelected
                      ? 'bg-[#FDFCFA] border-[#141413]/25'
                      : 'bg-transparent border-transparent hover:border-[#141413]/12'
                  }`}
                >
                  <div>
                    <span
                      className={`block font-display text-4xl xl:text-5xl font-extrabold tracking-[-0.04em] tabular-nums transition-colors duration-300 ${
                        isSelected ? 'text-[#9C8056]' : 'text-[#141413]/22 group-hover:text-[#141413]/50'
                      }`}
                    >
                      {stage.number}
                    </span>

                    <h3 className="mt-6 font-display text-base font-bold uppercase tracking-[0.02em] text-[#141413] leading-snug">
                      {stage.title}
                    </h3>

                    <p className="mt-3 font-body text-xs xl:text-sm leading-relaxed text-[#5C574F]">
                      {stage.description}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[#141413]/10 font-body text-[11px] font-semibold tracking-[0.12em] uppercase text-[#141413]/75">
                    {stage.deliverable}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Architectural Timeline */}
        <div className="lg:hidden relative pl-6 sm:pl-8 border-l border-[#141413]/18 space-y-8">
          {PROCESS_STAGES.map((stage, idx) => (
            <motion.article
              key={stage.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#FDFCFA] border border-[#141413]/10 p-6"
            >
              {/* Timeline architectural tick mark */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-8 h-px w-6 sm:w-8 bg-[#9C8056]"
              />
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-3xl font-extrabold tracking-[-0.04em] text-[#9C8056] tabular-nums">
                  {stage.number}
                </span>
                <span className="font-body text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C574F]">
                  {stage.deliverable}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-[-0.01em] text-[#141413]">
                {stage.title}
              </h3>
              <p className="mt-2.5 font-body text-sm leading-relaxed text-[#5C574F]">
                {stage.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
