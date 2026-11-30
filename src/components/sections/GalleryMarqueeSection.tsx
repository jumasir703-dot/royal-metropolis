import React from 'react';
import type { ImageSlot } from '@/src/config/schoolConfig';
import { SmartImage } from '@/src/components/ui/SmartImage';

interface GalleryMarqueeSectionProps {
  gallery: ImageSlot[];
}

export const GalleryMarqueeSection: React.FC<GalleryMarqueeSectionProps> = ({
  gallery,
}) => {
  const trackItems = [...gallery, ...gallery];

  return (
    <section
      aria-label="Campus photo gallery"
      className="py-12 bg-white border-y border-[#DCE8E2] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#287D19]">
          Life Inside Royal Metropolis School
        </p>
        <p className="text-xs text-[#475870] hidden sm:block">
          Hover any photo to pause
        </p>
      </div>

      <div className="rm-marquee-wrapper overflow-hidden">
        <div className="rm-marquee-track gap-4 px-2">
          {trackItems.map((slot, idx) => (
            <div
              key={`${slot.src.slice(0, 32)}-${idx}`}
              className="w-[260px] sm:w-[320px] shrink-0 group relative rounded-xl overflow-hidden border border-[#DCE8E2]"
            >
              <SmartImage
                slot={slot}
                slotName={slot.caption || 'Campus Gallery'}
                className="aspect-[16/10] w-full"
              />
              {slot.caption && (
                <div className="absolute inset-x-0 bottom-0 pt-6 bg-gradient-to-t from-[#071B3A]/92 via-[#071B3A]/60 to-transparent px-3.5 py-2.5">
                  <p className="text-xs font-semibold text-white truncate">
                    {slot.caption}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
