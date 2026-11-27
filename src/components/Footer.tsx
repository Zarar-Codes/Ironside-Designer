import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, NAV_ITEMS, PROJECTS, SERVICES } from '../data/siteData';
import { IronsideLogo } from './IronsideLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectProjectById: (projectId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectProjectById,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141413] text-[#F6F4EF] border-t border-[#F6F4EF]/12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        {/* Top Editorial Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="pb-14 lg:pb-20 border-b border-[#F6F4EF]/14 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <p className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[1.02] text-[#F6F4EF] text-[clamp(1.75rem,3.8vw,3.4rem)] max-w-3xl">
            Thoughtfully Designed.
            <span className="block text-[#DFC49B] font-editorial italic font-medium normal-case tracking-normal text-[1.12em] mt-1">
              Considered in Every Detail.
            </span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-3 self-start lg:self-end border border-[#F6F4EF]/25 px-5 py-3 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F4EF] transition-colors duration-200 hover:border-[#DFC49B] hover:text-[#DFC49B]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>

        {/* Main Footer Columns */}
        <div className="py-14 lg:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <IronsideLogo variant="light" />
            <p className="max-w-sm font-body text-sm leading-relaxed text-[#A9A297]">
              A family-owned Brisbane residential building design and construction studio led by
              brothers Josh and Jesse Ironside, uniting creative architecture with practical
              construction know-how.
            </p>
            <div className="pt-2 space-y-1 text-xs font-body text-[#EAE5DC]/85 tabular-nums">
              <p>QBCC Designer Licence: {BUSINESS_INFO.qbccDesigner}</p>
              <p>QBCC Builder Licence: {BUSINESS_INFO.qbccBuilder}</p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#C4A77D]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="font-body text-sm text-[#A9A297] transition-colors hover:text-[#F6F4EF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#C4A77D]">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.number}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services');
                    }}
                    className="font-body text-sm text-[#A9A297] transition-colors hover:text-[#F6F4EF]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Portfolio Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#C4A77D]">
              Portfolio
            </h3>
            <ul className="mt-5 space-y-2.5">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProjectById(project.id)}
                    className="font-body text-sm text-[#A9A297] transition-colors hover:text-[#F6F4EF] text-left"
                  >
                    {project.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio & Direct Contact Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#C4A77D]">
              Studio
            </h3>
            <div className="space-y-3 text-sm font-body text-[#A9A297]">
              <p className="text-[#EAE5DC]">{BUSINESS_INFO.locationFull}</p>
              <p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="underline decoration-[#F6F4EF]/25 underline-offset-4 transition-colors hover:text-[#F6F4EF]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#EAE5DC] transition-colors hover:text-[#DFC49B]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="border-t border-[#F6F4EF]/12 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-body text-[#A9A297]/80">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Albion, Brisbane · Queensland, Australia</p>
        </div>
      </div>
    </footer>
  );
};
