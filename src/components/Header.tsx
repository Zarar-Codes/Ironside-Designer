import React, { useEffect, useState } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { IronsideLogo } from './IronsideLogo';

interface HeaderProps {
  activeSection: string;
  onOpenMobileMenu: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onOpenMobileMenu,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F6F4EF]/95 text-[#141413] border-b border-[#141413]/12'
          : 'bg-gradient-to-b from-[#141413]/70 via-[#141413]/30 to-transparent text-[#F6F4EF] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Left: Official Ironside Brand Mark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Ironside Designer Homes — Return to top"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C8056]"
        >
          <IronsideLogo variant={scrolled ? 'dark' : 'light'} compact />
        </a>

        {/* Center: Clean Minimalist Single-Line Navigation */}
        <nav
          aria-label="Primary Homepage Navigation"
          className="hidden xl:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                data-active={isActive}
                className={`nav-link-underline whitespace-nowrap shrink-0 font-body text-xs font-medium tracking-[0.14em] uppercase transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C8056] ${
                  isActive
                    ? 'opacity-100'
                    : scrolled
                      ? 'text-[#141413]/75 hover:text-[#141413]'
                      : 'text-[#F6F4EF]/80 hover:text-[#F6F4EF]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className={`hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-5 py-2.5 font-body text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C8056] ${
              scrolled
                ? 'bg-[#141413] text-[#F6F4EF] hover:bg-[#2B2926]'
                : 'bg-[#F6F4EF] text-[#141413] hover:bg-[#EAE5DC]'
            }`}
          >
            <span>Let&apos;s Create</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className={`inline-flex xl:hidden h-11 w-11 items-center justify-center border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C8056] ${
              scrolled
                ? 'border-[#141413]/20 text-[#141413] hover:bg-[#141413]/5'
                : 'border-[#F6F4EF]/30 text-[#F6F4EF] hover:bg-[#F6F4EF]/10'
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
