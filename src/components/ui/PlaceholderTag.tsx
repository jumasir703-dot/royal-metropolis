import React from 'react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';

interface PlaceholderTagProps {
  show?: boolean;
  label?: string;
  inverted?: boolean;
  className?: string;
}

/**
 * Quiet micro-indicator displayed only when SCHOOL_CONFIG.PLACEHOLDER_BADGES is true
 * so sample copy, numbers, or dates are clearly marked before final launch.
 */
export const PlaceholderTag: React.FC<PlaceholderTagProps> = ({
  show = true,
  label = 'placeholder',
  inverted = false,
  className = '',
}) => {
  if (!SCHOOL_CONFIG.PLACEHOLDER_BADGES || !show) return null;

  return (
    <span
      title="Sample content editable in schoolConfig.ts"
      className={[
        'inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider leading-none whitespace-nowrap align-middle',
        inverted
          ? 'bg-white/15 text-white/90 border border-white/25'
          : 'bg-[#E9F2EE] text-[#28533E] border border-[#C6DCD1]',
        className,
      ].join(' ')}
    >
      {label}
    </span>
  );
};
