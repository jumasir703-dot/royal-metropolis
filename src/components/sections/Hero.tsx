import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Play, ArrowRight } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { Button } from '@/src/components/ui/Button';
import { PlaceholderTag } from '@/src/components/ui/PlaceholderTag';

interface HeroProps {
  onOpenTour: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTour }) => {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['0%', '16%']
  );

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#071B3A]"
    >
      {/* Parallax campus photograph */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="absolute inset-0 -top-6 -bottom-10"
      >
        <img
          src={SCHOOL_CONFIG.images.hero.src}
          alt={SCHOOL_CONFIG.images.hero.alt}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          style={{ objectPosition: SCHOOL_CONFIG.images.hero.objectPosition }}
          className="w-full h-full object-cover contrast-[1.06] saturate-[1.12] brightness-[1.06]"
        />
      </motion.div>

      {/* Signature gradient wash + left-side readability scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rm-gradient opacity-42"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#071B3A]/82 via-[#071B3A]/42 to-transparent"
      />

      {/* Top spacer for fixed navbar */}
      <div className="h-20 lg:h-24 shrink-0" />

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl [text-shadow:0_2px_12px_rgba(7,27,58,0.65)]"
        >
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B8F79D] mb-4">
            Royal Metropolis School | {SCHOOL_CONFIG.identity.location}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-white leading-[1.08] [text-wrap:balance]">
            {SCHOOL_CONFIG.hero.headline}
          </h1>

          <p className="mt-5 text-base sm:text-xl text-white/95 leading-[1.65] max-w-2xl">
            {SCHOOL_CONFIG.hero.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="#apply" variant="primary-green" size="lg">
              <span>{SCHOOL_CONFIG.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              variant="outline-white"
              size="lg"
              onClick={onOpenTour}
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{SCHOOL_CONFIG.hero.secondaryCta}</span>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Glass Strip with Scroll Indicator + 3 Stats */}
      <div className="relative z-10 border-t border-white/20 bg-[#071B3A]/82 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <a
            href="#about"
            className="hidden md:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/95 hover:text-[#B8F79D] transition-colors shrink-0"
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
            <span>Explore Campus</span>
          </a>

          <div className="grid grid-cols-3 gap-4 sm:gap-8 md:gap-12 w-full md:w-auto">
            {SCHOOL_CONFIG.hero.stats.map((stat) => (
              <div key={stat.label} className="text-left md:text-right">
                <div className="flex items-center md:justify-end gap-1.5">
                  <span className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                    {stat.value}
                  </span>
                  <PlaceholderTag show={stat.isPlaceholder} inverted />
                </div>
                <p className="text-[11px] sm:text-xs text-white/90 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
