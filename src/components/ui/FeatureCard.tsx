import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  variant?: 'light' | 'glass';
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  variant = 'light',
}) => {
  const isGlass = variant === 'glass';

  return (
    <div
      className={[
        'rounded-xl p-6 transition-all duration-200',
        isGlass
          ? 'bg-[#23272E]/55 border border-white/25 backdrop-blur-sm text-white hover:bg-[#23272E]/70'
          : 'bg-white border border-[#CFD3D8] text-[#1E2228] shadow-[0_4px_20px_-8px_rgba(35,39,46,0.08)] hover:shadow-[0_12px_28px_-10px_rgba(107,29,47,0.14)]',
      ].join(' ')}
    >
      <div
        className={[
          'inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4',
          isGlass
            ? 'bg-white/15 text-[#F2D3A0]'
            : 'bg-[#E4E7EB] text-[#8C253D]',
        ].join(' ')}
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3
        className={[
          'font-display text-lg font-bold mb-2',
          isGlass ? 'text-white' : 'text-[#23272E]',
        ].join(' ')}
      >
        {title}
      </h3>
      <p
        className={[
          'text-sm sm:text-[15px] leading-[1.65]',
          isGlass ? 'text-white/95' : 'text-[#464C55]',
        ].join(' ')}
      >
        {description}
      </p>
    </div>
  );
};
