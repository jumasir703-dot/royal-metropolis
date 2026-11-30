import React from 'react';

export type ButtonVariant =
  | 'primary-green'
  | 'gradient'
  | 'outline-white'
  | 'outline-navy'
  | 'ghost';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
}

type ButtonProps =
  | (ButtonBaseProps &
      React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  | (ButtonBaseProps &
      React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string });

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Bright green surface with dark navy (#071B3A) text for >8:1 WCAG AAA contrast
  'primary-green':
    'bg-[#6CCB3F] text-[#071B3A] hover:bg-[#5ec032] shadow-[0_8px_24px_-6px_rgba(67,176,42,0.45)] font-semibold',
  // Signature Royal Metropolis gradient with crisp white text and subtle legibility shadow
  gradient:
    'bg-[linear-gradient(135deg,#0A2A6B_0%,#0E8A8F_55%,#43B02A_100%)] text-white [text-shadow:0_1px_5px_rgba(7,27,58,0.6)] hover:brightness-105 shadow-[0_10px_28px_-8px_rgba(10,42,107,0.4)] font-semibold',
  'outline-white':
    'border border-white/75 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm font-semibold',
  'outline-navy':
    'border border-[#0A2A6B]/25 text-[#0A2A6B] bg-white hover:border-[#0A2A6B] hover:bg-[#F6FAF8] font-semibold',
  ghost: 'text-[#0A2A6B] hover:bg-[#0A2A6B]/5 font-medium',
};

const SIZE_CLASSES = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[48px] px-7 py-3.5 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'gradient',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0',
    'transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0',
    'disabled:opacity-55 disabled:pointer-events-none cursor-pointer',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};
