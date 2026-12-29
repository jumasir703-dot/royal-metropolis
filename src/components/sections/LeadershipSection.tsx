import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Quote } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { LeaderCard } from '@/src/components/ui/LeaderCard';
import { SmartImage } from '@/src/components/ui/SmartImage';
import { PlaceholderTag } from '@/src/components/ui/PlaceholderTag';

export const LeadershipSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="leadership" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SCHOOL_CONFIG.leadership.eyebrow}
          title={SCHOOL_CONFIG.leadership.title}
          subtitle={SCHOOL_CONFIG.leadership.subtitle}
          align="center"
        />

        <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {SCHOOL_CONFIG.leadership.leaders.map((leader, idx) => (
            <motion.div
              key={leader.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: idx * 0.08 }}
            >
              <LeaderCard leader={leader} />
            </motion.div>
          ))}
        </div>

        {/* Featured Director Pull-Quote */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-14 rounded-xl rm-gradient text-white p-8 sm:p-10 lg:p-12 shadow-[0_20px_48px_-16px_rgba(10,42,107,0.35)] relative overflow-hidden"
        >
          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
            <SmartImage
              slot={SCHOOL_CONFIG.leadership.leaders[0].image}
              slotName="Directors"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-white/75 shrink-0"
            />
            <div className="flex-1">
              <Quote className="w-8 h-8 text-white/95 mb-3" aria-hidden="true" />
              <blockquote className="font-display text-xl sm:text-2xl font-bold leading-snug text-white">
                “{SCHOOL_CONFIG.leadership.pullQuote.quote}”
              </blockquote>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/95">
                <span className="font-semibold">
                  {SCHOOL_CONFIG.leadership.pullQuote.attribution}
                </span>
                <span aria-hidden="true">·</span>
                <span>{SCHOOL_CONFIG.leadership.pullQuote.role}</span>
                <PlaceholderTag
                  show={SCHOOL_CONFIG.leadership.pullQuote.isPlaceholder}
                  inverted
                />
              </div>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-white/95">
                {SCHOOL_CONFIG.identity.motto}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
