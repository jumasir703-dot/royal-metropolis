import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  inverted?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  inverted = false,
  className = '',
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={[
        isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
        className,
      ].join(' ')}
    >
      <p
        className={[
          'text-xs font-bold uppercase tracking-[0.14em] mb-3',
          inverted ? 'text-white/95' : 'text-[#287D19]',
        ].join(' ')}
      >
        {eyebrow}
      </p>
      <h2
        className={[
          'font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.15] [text-wrap:balance]',
          inverted ? 'text-white' : 'text-[#071B3A]',
        ].join(' ')}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={[
          'w-14 h-[2px] rounded-full mt-4',
          inverted ? 'bg-white/80' : 'rm-hairline',
          isCentered ? 'mx-auto' : '',
        ].join(' ')}
      />
      {subtitle && (
        <p
          className={[
            'mt-4 text-base sm:text-lg leading-[1.7]',
            inverted ? 'text-white/90' : 'text-[#314158]',
          ].join(' ')}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
