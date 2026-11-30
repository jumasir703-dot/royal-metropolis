import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { TestimonialSlide } from '@/src/components/ui/TestimonialSlide';

export const TestimonialsSection: React.FC = () => {
  const items = SCHOOL_CONFIG.testimonials.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused, items.length]);

  const current = items[activeIndex];
  const avatar = SCHOOL_CONFIG.images.testimonials[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % items.length);

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SCHOOL_CONFIG.testimonials.eyebrow}
          title={SCHOOL_CONFIG.testimonials.title}
          align="center"
        />

        <div
          className="mt-12 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <TestimonialSlide
                quote={current.quote}
                name={current.name}
                relation={current.relation}
                initials={current.initials}
                avatar={avatar}
                isPlaceholder={current.isPlaceholder}
              />
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View testimonial ${idx + 1} from ${item.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className="p-2 cursor-pointer"
                  >
                    <span
                      className={[
                        'block h-2.5 rounded-full transition-all duration-300',
                        isActive
                          ? 'w-8 rm-gradient'
                          : 'w-2.5 bg-[#C6DCD1] hover:bg-[#8EB3A2]',
                      ].join(' ')}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-[#DCE8E2] bg-white text-[#071B3A] hover:border-[#0A2A6B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-[#DCE8E2] bg-white text-[#071B3A] hover:border-[#0A2A6B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
