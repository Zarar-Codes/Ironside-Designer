import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { BUSINESS_INFO, STUDIO_GALLERY } from '../data/siteData';

export const StudioSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const current = STUDIO_GALLERY[selectedIdx];

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="relative bg-[#F6F4EF] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 lg:pb-16">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
            >
              The Ironside Studio
            </motion.p>
            <motion.h2
              id="studio-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.6vw,4.35rem)]"
            >
              Where Ideas{' '}
              <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.08em]">
                Take Shape.
              </span>
            </motion.h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
              Our Albion studio is a calm, collaborative space built for architectural design
              presentations, tactile material selections, plan reviews, and live 3D visualisations
              together with our clients.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413]">
              <MapPin className="h-3.5 w-3.5 text-[#9C8056]" aria-hidden="true" />
              <span>{BUSINESS_INFO.locationFull}</span>
            </p>
          </div>
        </div>

        {/* Cinematic Interactive Studio Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Wide Frame */}
          <div className="lg:col-span-8 relative overflow-hidden bg-[#1E1D1B] aspect-[16/10]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                width={1600}
                height={1000}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 text-[#F6F4EF]">
              <p className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.02em]">
                {current.caption}
              </p>
              <p className="mt-1.5 max-w-xl font-body text-xs sm:text-sm text-[#EAE5DC]/85">
                {current.subcaption}
              </p>
            </div>
          </div>

          {/* Right Architectural Chapter Selector */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {STUDIO_GALLERY.map((item, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`flex-1 text-left p-5 sm:p-6 border transition-colors duration-200 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#9C8056] ${
                    isSelected
                      ? 'bg-[#141413] text-[#F6F4EF] border-[#141413]'
                      : 'bg-[#FDFCFA] text-[#141413] border-[#141413]/12 hover:bg-[#EAE5DC]/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-xs font-bold tracking-[0.2em] tabular-nums ${
                        isSelected ? 'text-[#DFC49B]' : 'text-[#9C8056]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-body text-[11px] uppercase tracking-[0.14em] ${
                        isSelected ? 'text-[#A9A297]' : 'text-[#5C574F]'
                      }`}
                    >
                      {isSelected ? 'Viewing' : 'Inspect'}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-[-0.01em]">
                      {item.caption}
                    </h3>
                    <p
                      className={`mt-2 font-body text-xs leading-relaxed ${
                        isSelected ? 'text-[#D9D2C5]/85' : 'text-[#5C574F]'
                      }`}
                    >
                      {item.subcaption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
