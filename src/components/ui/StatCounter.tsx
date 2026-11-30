import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { PlaceholderTag } from './PlaceholderTag';

interface StatCounterProps {
  target: number;
  suffix?: string;
  label: string;
  isPlaceholder?: boolean;
}

export const StatCounter: React.FC<StatCounterProps> = ({
  target,
  suffix = '',
  label,
  isPlaceholder = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className="rounded-xl bg-[#071B3A]/55 border border-white/25 backdrop-blur-sm px-5 py-6 text-center"
    >
      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
        {count}
        {suffix}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-sm font-medium text-white/95">
        <span>{label}</span>
        <PlaceholderTag show={isPlaceholder} inverted />
      </div>
    </div>
  );
};
