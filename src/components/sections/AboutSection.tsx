import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ShieldCheck, BookOpen, HeartHandshake } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { SmartImage } from '@/src/components/ui/SmartImage';
import { PlaceholderTag } from '@/src/components/ui/PlaceholderTag';
import { FeatureCard } from '@/src/components/ui/FeatureCard';

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  character: <ShieldCheck className="w-5 h-5" />,
  scholarship: <BookOpen className="w-5 h-5" />,
  service: <HeartHandshake className="w-5 h-5" />,
};

export const AboutSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-24 bg-[#ECEEF0] overflow-hidden">
      {/* Subtle decorative mesh blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#8C253D]/8 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left column: Image with offset gradient frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 inset-0 rounded-xl rm-gradient opacity-90 translate-x-2 translate-y-2"
            />
            <SmartImage
              slot={SCHOOL_CONFIG.images.about}
              slotName="Royal Metropolis Campus"
              className="relative rounded-xl aspect-[4/4.3] w-full shadow-[0_18px_40px_-14px_rgba(35,39,46,0.22)] border border-white"
            />
            <div className="mt-8 flex items-center gap-4 rounded-xl bg-white border border-[#CFD3D8] p-4 shadow-sm">
              <img
                src={SCHOOL_CONFIG.images.crest.src}
                alt={SCHOOL_CONFIG.images.crest.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-14 h-14 object-contain rounded-lg shrink-0"
              />
              <div>
                <p className="font-display font-bold text-[#23272E] text-sm">
                  {SCHOOL_CONFIG.identity.name}
                </p>
                <p className="text-xs text-[#525861] mt-0.5">
                  {SCHOOL_CONFIG.identity.boardingNote}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Story, Mission & Vision */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SectionHeading
              eyebrow={SCHOOL_CONFIG.about.eyebrow}
              title={SCHOOL_CONFIG.about.title}
            />

            <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-[1.7] text-[#3A3F47]">
              {SCHOOL_CONFIG.about.paragraphs.map((para, idx) => (
                <p key={idx}>
                  {para.text}{' '}
                  <PlaceholderTag show={para.isPlaceholder} className="ml-1" />
                </p>
              ))}
            </div>

            {/* Side-by-side Mission and Vision block */}
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              <div className="rounded-xl bg-white border border-[#CFD3D8] p-6 shadow-[0_6px_22px_-10px_rgba(35,39,46,0.08)]">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8C253D]">
                  Our Mission
                </p>
                <p className="mt-2 font-display text-lg font-bold text-[#23272E] leading-snug">
                  “{SCHOOL_CONFIG.identity.mission}”
                </p>
              </div>

              <div className="rounded-xl rm-gradient text-white p-6 shadow-[0_12px_28px_-10px_rgba(107,29,47,0.3)]">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/95">
                  Our Vision
                </p>
                <p className="mt-2 font-display text-lg font-bold text-white leading-snug">
                  “{SCHOOL_CONFIG.identity.vision}”
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three value pillars: Character, Scholarship, Service */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          {SCHOOL_CONFIG.about.pillars.map((pillar) => (
            <FeatureCard
              key={pillar.key}
              icon={PILLAR_ICONS[pillar.key]}
              title={pillar.title}
              description={pillar.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
