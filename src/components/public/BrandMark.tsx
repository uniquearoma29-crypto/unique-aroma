import React from 'react';
import { Flame, Sparkles } from 'lucide-react';

interface BrandMarkProps {
  size?: 'small' | 'medium' | 'large';
  dark?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'medium', dark = false }) => {
  const dimensions = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-12 h-12',
  }[size];
  const iconSize = {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-6 h-6',
  }[size];

  return (
    <span
      className={`${dimensions} relative inline-flex flex-shrink-0 items-center justify-center rounded-xl border ${
        dark
          ? 'border-[#C5A059]/40 bg-[#342E29]'
          : 'border-[#C5A059]/40 bg-[#231F1C]'
      } shadow-sm`}
      aria-hidden="true"
    >
      <Flame className={`${iconSize} absolute bottom-1 text-[#C5A059]`} fill="currentColor" strokeWidth={1.5} />
      <Sparkles className="absolute right-1 top-1 w-2.5 h-2.5 text-[#F5D98B]" fill="currentColor" strokeWidth={1.5} />
      <span className="absolute bottom-1.5 left-1/2 h-px w-3 -translate-x-1/2 bg-[#FAF8F5]/50" />
    </span>
  );
};
