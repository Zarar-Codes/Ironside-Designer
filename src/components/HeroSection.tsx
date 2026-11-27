import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO } from '../data/siteData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, shouldReduceMotion ? 1.03 : 1.1]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Ironside Designer Homes Introduction"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#141413] text-[#F6F4EF] flex flex-col justify-between"
    >
      {/* Full-Bleed Architectural Background with Clipping Reveal & Scroll Parallax */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { clipPath: 'inset(0% 0% 8% 0%)', opacity: 0.7 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <motion.img
          style={{ y: imageY, scale: imageScale }}
          src={BRAND_ASSETS.heroResidence}
          alt="Contemporary Brisbane architectural residence featuring cantilevered off-form concrete, warm timber soffits, travertine stone, and twilight pool reflections"
          width={1920}
          height={1080}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center will-change-transform"
        />
        {/* Measured editorial contrast scrims for WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141413]/85 via-[#141413]/52 to-[#141413]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#141413]/25 to-[#141413]/45"
        />
      </motion.div>

      {/* Subtle Architectural Framing Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 mx-auto max-w-[1440px] border-x border-[#F6F4EF]/10"
      >
        <div className="hidden lg:block absolute top-0 bottom-0 left-1/3 w-px bg-[#F6F4EF]/8" />
        <div className="hidden lg:block absolute top-0 bottom-0 left-2/3 w-px bg-[#F6F4EF]/8" />
      </div>

      {/* Spacer for Fixed Header */}
      <div className="h-20 sm:h-24 shrink-0" aria-hidden="true" />

      {/* Main Editorial Hero Composition */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        <div className="max-w-4xl">
          {/* Location & Discipline Label */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#EAE5DC]/90"
          >
            <span>Brisbane</span>
            <span aria-hidden="true" className="text-[#C4A77D]">·</span>
            <span>Residential Design &amp; Construction</span>
          </motion.p>

          {/* Primary Display H1 — Line-by-Line Entrance */}
          <h1 className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.96] text-[#F6F4EF] text-[clamp(2.35rem,6.4vw,5.65rem)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Designed with
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="block font-editorial italic font-medium normal-case tracking-[-0.01em] text-[#DFC49B] text-[clamp(2.8rem,7.4vw,6.5rem)] leading-[0.92]"
              >
                Intention.
              </motion.span>
            </span>
            <span className="block overflow-hidden pt-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Built with Purpose.
              </motion.span>
            </span>
          </h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl font-body text-base sm:text-lg leading-relaxed text-[#EAE5DC]/90"
          >
            Thoughtful residential design, detailed visualisation and practical construction
            expertise — bringing your vision closer to reality.
          </motion.p>

          {/* CTA Cluster */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.74, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-3 whitespace-nowrap bg-[#F6F4EF] px-7 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors duration-200 hover:bg-[#DFC49B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A77D]"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex items-center gap-3 whitespace-nowrap border border-[#F6F4EF]/40 bg-[#141413]/45 px-7 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F4EF] transition-colors duration-200 hover:border-[#F6F4EF] hover:bg-[#F6F4EF]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A77D]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Footer Strip inside Hero */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        className="relative z-20 border-t border-[#F6F4EF]/15 bg-[#141413]/55"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 sm:px-8 lg:px-12 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] sm:text-xs font-body tracking-[0.16em] uppercase text-[#EAE5DC]">
            <span className="font-semibold text-[#F6F4EF]">
              {BUSINESS_INFO.experienceStatement}
            </span>
            <span aria-hidden="true" className="hidden md:inline text-[#C4A77D]">
              /
            </span>
            <span className="hidden md:inline text-[#EAE5DC]/75">
              Albion, Brisbane · QBCC {BUSINESS_INFO.qbccDesigner} &amp; {BUSINESS_INFO.qbccBuilder}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('approach')}
            className="inline-flex items-center gap-3 self-start sm:self-auto font-body text-[11px] tracking-[0.2em] uppercase text-[#EAE5DC]/80 transition-colors hover:text-[#F6F4EF]"
          >
            <span>Scroll to Explore</span>
            <span className="relative h-6 w-px overflow-hidden bg-[#F6F4EF]/25" aria-hidden="true">
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: ['-100%', '100%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-x-0 top-0 h-3 bg-[#DFC49B]"
              />
            </span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
