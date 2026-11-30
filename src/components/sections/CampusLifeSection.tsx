import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SCHOOL_CONFIG, type ImageSlot } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { SmartImage } from '@/src/components/ui/SmartImage';

const GALLERY_ITEMS: Array<{
  key: string;
  tag: string;
  slot: ImageSlot;
  spanClass: string;
}> = [
  {
    key: 'sports',
    tag: 'Sports & Scouting',
    slot: SCHOOL_CONFIG.images.sports,
    spanClass: 'md:col-span-6 lg:col-span-4 aspect-[4/5]',
  },
  {
    key: 'classroom',
    tag: 'Classroom & ICT',
    slot: SCHOOL_CONFIG.images.classroom,
    spanClass: 'md:col-span-6 lg:col-span-4 aspect-[4/3] lg:aspect-[4/5]',
  },
  {
    key: 'boarding',
    tag: 'Boarding Life',
    slot: SCHOOL_CONFIG.images.boarding,
    spanClass: 'md:col-span-6 lg:col-span-4 aspect-[4/3] lg:aspect-[4/5]',
  },
  {
    key: 'excursion',
    tag: 'Excursions & Transport',
    slot: SCHOOL_CONFIG.images.excursion,
    spanClass: 'md:col-span-6 lg:col-span-6 aspect-[16/10]',
  },
  {
    key: 'clubs',
    tag: 'Junior School & Mentorship',
    slot: SCHOOL_CONFIG.images.clubs,
    spanClass: 'md:col-span-6 lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:h-full',
  },
  {
    key: 'music',
    tag: 'Staff & Community',
    slot: SCHOOL_CONFIG.images.music,
    spanClass: 'md:col-span-6 lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:h-full',
  },
  {
    key: 'graduationWalk',
    tag: 'Graduation Procession',
    slot: SCHOOL_CONFIG.images.graduationWalk,
    spanClass: 'md:col-span-6 lg:col-span-6 aspect-[16/10]',
  },
  {
    key: 'graduationCeremony',
    tag: 'Graduation Ceremony',
    slot: SCHOOL_CONFIG.images.graduationCeremony,
    spanClass: 'md:col-span-6 lg:col-span-6 aspect-[16/10]',
  },
];

export const CampusLifeSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="campus-life" className="py-20 sm:py-24 bg-[#F6FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SCHOOL_CONFIG.campusLife.eyebrow}
          title={SCHOOL_CONFIG.campusLife.title}
          subtitle={SCHOOL_CONFIG.campusLife.intro}
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.key}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: idx * 0.05 }}
              className={[
                'group relative rounded-xl overflow-hidden bg-white border border-[#DCE8E2] shadow-[0_8px_24px_-12px_rgba(7,27,58,0.12)]',
                item.spanClass,
              ].join(' ')}
            >
              <SmartImage
                slot={item.slot}
                slotName={item.tag}
                className="w-full h-full"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              {/* Measured contrast scrim along bottom caption strip so images remain vivid */}
              <figcaption className="absolute inset-x-0 bottom-0 pt-16 bg-gradient-to-t from-[#071B3A]/92 via-[#071B3A]/60 to-transparent sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8F79D]">
                  {item.tag}
                </span>
                <p className="mt-1 font-display text-lg font-bold text-white leading-snug">
                  {item.slot.caption || item.slot.alt}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
