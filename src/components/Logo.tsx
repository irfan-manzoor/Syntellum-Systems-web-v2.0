import React from 'react';
import { Link } from '../router.tsx';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official Syntellum Systems wordmark preserving the supplied brand proportions:
 * stacked uppercase SYNTELLUM over tracked cyan SYSTEMS.
 */
export function Logo({ className = '', size = 'md' }: LogoProps) {
  const scale = {
    sm: {
      brand: 'text-[17px] tracking-[0.07em]',
      sub: 'text-[8.5px] tracking-[0.34em] mt-1',
    },
    md: {
      brand: 'text-[19px] tracking-[0.075em]',
      sub: 'text-[9px] tracking-[0.36em] mt-1',
    },
    lg: {
      brand: 'text-2xl sm:text-3xl tracking-[0.08em]',
      sub: 'text-[11px] tracking-[0.38em] mt-1.5',
    },
  }[size];

  return (
    <Link
      href="/"
      className={`inline-flex flex-col select-none shrink-0 whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DD5E5] rounded-sm ${className}`}
      aria-label="Syntellum Systems — Home"
    >
      <span
        style={{ fontFamily: 'var(--font-wordmark)' }}
        className={`font-extrabold text-[#F1F4F7] leading-none transition-colors duration-150 group-hover:text-white ${scale.brand}`}
      >
        SYNTELLUM
      </span>
      <span
        style={{ fontFamily: 'var(--font-wordmark)' }}
        className={`font-semibold text-[#4DD5E5] leading-none transition-colors duration-150 ${scale.sub}`}
      >
        SYSTEMS
      </span>
    </Link>
  );
}
