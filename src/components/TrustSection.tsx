import React from 'react';
import { motion } from 'motion/react';
import { TRUST_PILLARS } from '../data/siteData';

export const TrustSection: React.FC = () => {
  return (
    <section
      id="credentials"
      aria-labelledby="trust-heading"
      className="relative bg-[#FDFCFA] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 lg:pb-16 border-b border-[#141413]/12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
            >
              Verified Credentials &amp; Craft
            </motion.p>
            <motion.h2
              id="trust-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.5vw,4.2rem)]"
            >
              Confidence Starts{' '}
              <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.08em]">
                With Collaboration.
              </span>
            </motion.h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
              Built on family accountability, Queensland licensing in both building design and open
              construction, and transparent personal communication from day one.
            </p>
          </div>
        </div>

        {/* Editorial Architectural Ledger of Verified Credentials */}
        <div className="divide-y divide-[#141413]/12">
          {TRUST_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#9C8056] tabular-nums">
                  {pillar.index}
                </span>
                <p className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-[#5C574F]">
                  {pillar.label}
                </p>
              </div>

              <div className="md:col-span-3">
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#141413] tabular-nums">
                  {pillar.value}
                </p>
              </div>

              <div className="md:col-span-5">
                <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
                  {pillar.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
