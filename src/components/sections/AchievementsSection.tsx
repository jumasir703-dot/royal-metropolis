import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { PlaceholderTag } from '@/src/components/ui/PlaceholderTag';

export const AchievementsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 bg-white border-b border-[#DCE8E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SCHOOL_CONFIG.achievements.eyebrow}
          title={SCHOOL_CONFIG.achievements.title}
        />

        <div className="mt-12 relative">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-[2px] bg-[#DCE8E2]"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 relative">
            {SCHOOL_CONFIG.achievements.items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: 'easeOut', delay: idx * 0.08 }}
                className="relative"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full rm-gradient text-white font-display font-bold text-xs shadow-sm mb-4">
                  0{idx + 1}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E8A8F]">
                  <span>{item.year}</span>
                  <PlaceholderTag show={item.isPlaceholder} />
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#071B3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#3C4B62]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
