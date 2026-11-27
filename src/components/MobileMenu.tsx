import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, NAV_ITEMS } from '../data/siteData';
import { IronsideLogo } from './IronsideLogo';

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  activeSection,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (sectionId: string) => {
    onClose();
    window.setTimeout(() => onNavigate(sectionId), 140);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141413] text-[#F6F4EF] overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="flex h-16 items-center justify-between border-b border-[#F6F4EF]/12 px-5 sm:px-8 shrink-0">
            <IronsideLogo variant="light" compact />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F6F4EF]/20 text-[#F6F4EF] transition-colors hover:bg-[#F6F4EF]/10 focus-visible:outline-2 focus-visible:outline-[#C4A77D]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Staggered Links */}
          <nav aria-label="Mobile Homepage Links" className="flex-1 px-6 sm:px-10 py-10">
            <ul className="space-y-4 sm:space-y-5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{
                      delay: 0.05 + idx * 0.045,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.id)}
                      className="group flex w-full items-baseline justify-between border-b border-[#F6F4EF]/10 pb-3 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-body text-xs tabular-nums text-[#C4A77D]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                            isActive
                              ? 'text-[#C4A77D]'
                              : 'text-[#F6F4EF] group-hover:text-[#C4A77D]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#F6F4EF]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C4A77D]"
                        aria-hidden="true"
                      />
                    </button>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="flex w-full items-center justify-center gap-2 bg-[#F6F4EF] px-6 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors hover:bg-[#EAE5DC]"
              >
                <span>Let&apos;s Create</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          </nav>

          {/* Studio Metadata Footer */}
          <div className="border-t border-[#F6F4EF]/12 px-6 sm:px-10 py-6 text-xs text-[#A9A297] shrink-0">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-[#F6F4EF]">{BUSINESS_INFO.locationFull}</p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="inline-block underline decoration-[#F6F4EF]/30 underline-offset-4 hover:text-[#F6F4EF]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-4 pt-2 sm:pt-0">
                <span>QBCC {BUSINESS_INFO.qbccDesigner}</span>
                <span aria-hidden="true">·</span>
                <span>QBCC {BUSINESS_INFO.qbccBuilder}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
