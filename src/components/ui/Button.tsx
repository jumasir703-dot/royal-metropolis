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
  // Scout forest green with crisp white text for strong WCAG AAA contrast
  'primary-green':
    'bg-[#1F5E46] text-white hover:bg-[#174835] shadow-[0_8px_24px_-6px_rgba(31,94,70,0.42)] font-semibold',
  // Signature uniform gradient (heather sweater grey → deep maroon)
  gradient:
    'bg-[linear-gradient(135deg,#3E444D_0%,#5D646E_52%,#6B1D2F_100%)] text-white [text-shadow:0_1px_5px_rgba(35,39,46,0.6)] hover:brightness-110 shadow-[0_10px_28px_-8px_rgba(62,68,77,0.42)] font-semibold',
  'outline-white':
    'border border-white/80 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm font-semibold',
  'outline-navy':
    'border border-[#5D646E]/35 text-[#23272E] bg-white hover:border-[#5D646E] hover:bg-[#ECEEF0] font-semibold',
  ghost: 'text-[#3E444D] hover:bg-[#5D646E]/10 font-medium',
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
