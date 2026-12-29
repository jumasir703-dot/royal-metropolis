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
      className="py-12 bg-white border-y border-[#CFD3D8] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1F5E46]">
          Life Inside Royal Metropolis Academy
        </p>
        <p className="text-xs text-[#525861] hidden sm:block">
          Hover any photo to pause
        </p>
      </div>

      <div className="rm-marquee-wrapper overflow-hidden">
        <div className="rm-marquee-track gap-4 px-2">
          {trackItems.map((slot, idx) => (
            <figure
              key={`${slot.src.slice(0, 32)}-${idx}`}
              className="w-[260px] sm:w-[320px] shrink-0 group rounded-xl overflow-hidden border border-[#CFD3D8] bg-white shadow-[0_6px_18px_-10px_rgba(35,39,46,0.1)]"
            >
              <SmartImage
                slot={slot}
                slotName={slot.caption || 'Campus Gallery'}
                className="aspect-[16/10] w-full"
              />
              {slot.caption && (
                <figcaption className="bg-white border-t border-[#CFD3D8] px-3.5 py-2.5">
                  <p className="text-xs font-bold text-[#23272E] truncate">
                    {slot.caption}
                  </p>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
