import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ServicesSectionProps {
  onSelectServiceEnquiry: (projectType: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceEnquiry,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(2); // defaults to 03 Concept Design in middle index

  const featuredLead = SERVICES[0]; // 01 Custom Home Design
  const featuredSecond = SERVICES[1]; // 02 Renovations & Extensions
  const indexServices = SERVICES.slice(2, 6); // 03, 04, 05, 06
  const designConstruct = SERVICES[6]; // 07 Design & Construct

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#F6F4EF] text-[#141413] border-b border-[#141413]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 lg:pb-20 border-b border-[#141413]/12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
            >
              What We Do
            </motion.p>
            <motion.h2
              id="services-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.6vw,4.35rem)]"
            >
              From the First Sketch{' '}
              <span className="block mt-1">
                to the{' '}
                <span className="font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.1em]">
                  Finished Space.
                </span>
              </span>
            </motion.h2>
          </div>

          <div className="lg:col-span-4">
            <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
              Tailored residential building design services for Brisbane homeowners, builders, and
              developers — structured around clarity, buildability, and enduring architectural
              character.
            </p>
          </div>
        </div>

        {/* Band 1: Asymmetric Two-Panel Image-Led Services (01 & 02) */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* 01 Custom Home Design — Wide 7-col Feature */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-7 flex flex-col justify-between bg-[#FDFCFA] border border-[#141413]/10"
          >
            <div className="relative overflow-hidden">
              <ArchitecturalImage
                src={featuredLead.image!}
                alt={featuredLead.imageAlt!}
                width={1600}
                height={900}
                className="aspect-[16/10] w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                fallbackTitle={featuredLead.title}
              />
            </div>
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-sm font-bold tracking-[0.18em] text-[#9C8056] tabular-nums">
                    {featuredLead.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectServiceEnquiry(featuredLead.projectTypeValue)}
                    className="inline-flex items-center gap-1.5 font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413] transition-colors hover:text-[#9C8056]"
                  >
                    <span>Discuss New Home</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#141413]">
                  {featuredLead.title}
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-[#141413]/85">
                  {featuredLead.summary}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#5C574F]">
                  {featuredLead.detail}
                </p>
              </div>
            </div>
          </motion.article>

          {/* 02 Renovations & Extensions — Staggered 5-col Feature */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-5 flex flex-col justify-between bg-[#EAE5DC] border border-[#141413]/10"
          >
            <div className="relative overflow-hidden">
              <ArchitecturalImage
                src={featuredSecond.image!}
                alt={featuredSecond.imageAlt!}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                fallbackTitle={featuredSecond.title}
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-sm font-bold tracking-[0.18em] text-[#9C8056] tabular-nums">
                    {featuredSecond.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectServiceEnquiry(featuredSecond.projectTypeValue)}
                    className="inline-flex items-center gap-1.5 font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413] transition-colors hover:text-[#9C8056]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-[#141413]">
                  {featuredSecond.title}
                </h3>
                <p className="mt-3 font-body text-base leading-relaxed text-[#141413]/85">
                  {featuredSecond.summary}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#5C574F]">
                  {featuredSecond.detail}
                </p>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Band 2: Interactive Numbered Editorial Index (03 – 06) */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#9C8056]">
              Design &amp; Technical Disciplines
            </p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141413]">
              Every stage resolved with architectural precision.
            </h3>
            <p className="mt-4 font-body text-sm leading-relaxed text-[#5C574F]">
              Select any discipline to examine how our Brisbane studio translates early concepts
              into council-ready approvals, technical working drawings, and cohesive interiors.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#141413]/15">
            {indexServices.map((service, idx) => {
              const absoluteIdx = idx + 2;
              const isSelected = activeIndex === absoluteIdx;
              return (
                <div
                  key={service.number}
                  className="border-b border-[#141413]/15 transition-colors duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(absoluteIdx)}
                    aria-expanded={isSelected}
                    className={`w-full py-6 sm:py-8 px-2 sm:px-4 text-left flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 transition-colors duration-200 ${
                      isSelected ? 'bg-[#EAE5DC]/55' : 'hover:bg-[#EAE5DC]/30'
                    }`}
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span
                        className={`font-display text-sm sm:text-base font-bold tabular-nums transition-colors ${
                          isSelected ? 'text-[#9C8056]' : 'text-[#5C574F]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h4 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em] text-[#141413]">
                          {service.title}
                        </h4>
                        <p className="mt-2 font-body text-sm sm:text-base text-[#141413]/80 max-w-xl">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`font-body text-xs font-semibold tracking-[0.16em] uppercase shrink-0 transition-colors ${
                        isSelected ? 'text-[#141413]' : 'text-[#5C574F]'
                      }`}
                    >
                      {isSelected ? 'Active' : 'Details'}
                    </span>
                  </button>

                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="bg-[#EAE5DC]/55 px-4 sm:px-6 pb-8 pt-1 sm:pl-20"
                    >
                      <p className="font-body text-sm leading-relaxed text-[#5C574F] max-w-2xl">
                        {service.detail}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectServiceEnquiry(service.projectTypeValue)}
                        className="mt-5 inline-flex items-center gap-2 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] underline decoration-[#9C8056] underline-offset-4 transition-colors hover:text-[#9C8056]"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Band 3: Full-Width Dark Architectural Spotlight (07 Design & Construct) */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 lg:mt-20 bg-[#141413] text-[#F6F4EF] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
        >
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 text-xs font-body tracking-[0.2em] uppercase text-[#C4A77D]">
                <span className="font-display font-bold tabular-nums">
                  {designConstruct.number}
                </span>
                <span aria-hidden="true">/</span>
                <span>Integrated Capability</span>
              </div>
              <h3 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.025em] text-[#F6F4EF]">
                {designConstruct.title}
              </h3>
              <p className="mt-5 font-body text-base sm:text-lg leading-relaxed text-[#EAE5DC]/90">
                {designConstruct.summary}
              </p>
              <p className="mt-4 font-body text-sm leading-relaxed text-[#A9A297]">
                {designConstruct.detail}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#F6F4EF]/15 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectServiceEnquiry(designConstruct.projectTypeValue)}
                className="inline-flex items-center gap-3 whitespace-nowrap bg-[#F6F4EF] px-6 py-3.5 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors hover:bg-[#DFC49B]"
              >
                <span>Explore Design &amp; Construct</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-body text-xs text-[#A9A297]">
                QBCC Designer 1282335 · Builder 15150279
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[320px] lg:min-h-0">
            <ArchitecturalImage
              src={designConstruct.image!}
              alt={designConstruct.imageAlt!}
              width={1400}
              height={1050}
              className="h-full w-full"
              imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              fallbackTitle="Design & Construct"
            />
          </div>
        </motion.article>
      </div>
    </section>
  );
};
