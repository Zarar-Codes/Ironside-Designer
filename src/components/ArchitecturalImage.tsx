import React, { useState } from 'react';
import { motion } from 'motion/react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  reveal?: boolean;
  fallbackTitle?: string;
  sizes?: string;
}

export const ArchitecturalImage: React.FC<ArchitecturalImageProps> = ({
  src,
  alt,
  width = 1600,
  height = 1000,
  className = '',
  imgClassName = '',
  priority = false,
  reveal = true,
  fallbackTitle,
  sizes = '(max-width: 768px) 100vw, 50vw',
}) => {
  const [hasError, setHasError] = useState(false);

  const imageElement = hasError ? (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#23211E] p-8 text-center text-[#EAE5DC]">
      <span className="mb-3 h-px w-10 bg-[#9C8056]" aria-hidden="true" />
      <p className="font-display text-sm tracking-[0.16em] uppercase">
        {fallbackTitle || 'Ironside Designer Homes'}
      </p>
      <p className="mt-1 font-body text-xs text-[#A9A297]">Brisbane Architectural Study</p>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  );

  if (!reveal) {
    return <div className={`relative overflow-hidden bg-[#1E1D1B] ${className}`}>{imageElement}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.7 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden bg-[#1E1D1B] ${className}`}
    >
      {imageElement}
    </motion.div>
  );
};
