import React from 'react';

interface IronsideLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const IronsideLogo: React.FC<IronsideLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const strokeColor = variant === 'light' ? '#F6F4EF' : '#141413';
  const accentColor = variant === 'light' ? '#C4A77D' : '#9C8056';
  const textColor = variant === 'light' ? 'text-[#F6F4EF]' : 'text-[#141413]';
  const subTextColor = variant === 'light' ? 'text-[#F6F4EF]/70' : 'text-[#5C574F]';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      {/* Architectural structural monogram */}
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1.5" y="1.5" width="33" height="33" stroke={strokeColor} strokeWidth="1.4" />
        <line x1="12.5" y1="8.5" x2="12.5" y2="27.5" stroke={strokeColor} strokeWidth="2.1" />
        <path d="M18.5 8.5H23.5C26.2614 8.5 28.5 10.7386 28.5 13.5V22.5C28.5 25.2614 26.2614 27.5 23.5 27.5H18.5V8.5Z" stroke={strokeColor} strokeWidth="1.6" />
        <line x1="8.5" y1="8.5" x2="16.5" y2="8.5" stroke={accentColor} strokeWidth="1.6" />
        <line x1="8.5" y1="27.5" x2="16.5" y2="27.5" stroke={accentColor} strokeWidth="1.6" />
      </svg>

      {compact ? (
        <span className={`font-display text-sm sm:text-[15px] font-bold tracking-[0.16em] uppercase ${textColor}`}>
          IRONSIDE
        </span>
      ) : (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-base sm:text-lg font-bold tracking-[0.18em] uppercase ${textColor}`}>
            IRONSIDE
          </span>
          <span className={`mt-1 font-body text-[9px] font-medium tracking-[0.28em] uppercase ${subTextColor}`}>
            Designer Homes
          </span>
        </span>
      )}
    </span>
  );
};
