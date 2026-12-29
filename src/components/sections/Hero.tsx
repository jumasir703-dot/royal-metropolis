import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, Play, ArrowRight } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { Button } from '@/src/components/ui/Button';
import { PlaceholderTag } from '@/src/components/ui/PlaceholderTag';

interface HeroProps {
  onOpenTour: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTour }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden rm-gradient"
    >
      {/* Subtle charcoal depth on the left side so white words stay razor sharp over the sweater grey */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#23272E]/58 via-[#23272E]/24 to-transparent"
      />

      {/* Top spacer for fixed navbar */}
      <div className="h-20 lg:h-24 shrink-0" />

      {/* Split Hero: Text cleanly on the left, crystal-clear photo framed on the right */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex-1 flex items-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Column: High-contrast Hero Copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 [text-shadow:0_2px_10px_rgba(35,39,46,0.5)]"
          >
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white mb-4">
              {SCHOOL_CONFIG.identity.name} | {SCHOOL_CONFIG.identity.location}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.08] [text-wrap:balance]">
              {SCHOOL_CONFIG.hero.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white leading-[1.65] max-w-xl">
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

          {/* Right Column: Clear, unobstructed campus photograph */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden border-2 border-white/80 shadow-[0_24px_60px_-18px_rgba(35,39,46,0.5)] bg-[#23272E] aspect-[4/3] lg:aspect-[16/12]">
              <img
                src={SCHOOL_CONFIG.images.hero.src}
                alt={SCHOOL_CONFIG.images.hero.alt}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                style={{ objectPosition: SCHOOL_CONFIG.images.hero.objectPosition }}
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.08] brightness-[1.04]"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Solid-Contrast Strip with Scroll Indicator + 3 Stats */}
      <div className="relative z-10 border-t border-white/20 bg-[#23272E]/88 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <a
            href="#about"
            className="hidden md:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:text-[#F2D3A0] transition-colors shrink-0"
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
                <p className="text-[11px] sm:text-xs text-white/95 leading-snug">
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
