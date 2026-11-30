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
          ? 'bg-[#071B3A]/55 border border-white/25 backdrop-blur-sm text-white hover:bg-[#071B3A]/70'
          : 'bg-white border border-[#DCE8E2] text-[#0F1B2D] shadow-[0_4px_20px_-8px_rgba(7,27,58,0.08)] hover:shadow-[0_12px_28px_-10px_rgba(10,42,107,0.14)]',
      ].join(' ')}
    >
      <div
        className={[
          'inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4',
          isGlass
            ? 'bg-white/15 text-[#B8F79D]'
            : 'bg-[#F0F7F4] text-[#0E8A8F]',
        ].join(' ')}
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3
        className={[
          'font-display text-lg font-bold mb-2',
          isGlass ? 'text-white' : 'text-[#071B3A]',
        ].join(' ')}
      >
        {title}
      </h3>
      <p
        className={[
          'text-sm sm:text-[15px] leading-[1.65]',
          isGlass ? 'text-white/95' : 'text-[#3C4B62]',
        ].join(' ')}
      >
        {description}
      </p>
    </div>
  );
};
