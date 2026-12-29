import React from 'react';
import { Quote } from 'lucide-react';
import type { ImageSlot } from '@/src/config/schoolConfig';
import { PlaceholderTag } from './PlaceholderTag';

interface TestimonialSlideProps {
  quote: string;
  name: string;
  relation: string;
  initials: string;
  avatar?: ImageSlot;
  isPlaceholder?: boolean;
}

export const TestimonialSlide: React.FC<TestimonialSlideProps> = ({
  quote,
  name,
  relation,
  initials,
  avatar,
  isPlaceholder = false,
}) => {
  return (
    <figure className="rounded-xl bg-white border border-[#CFD3D8] p-8 sm:p-10 shadow-[0_12px_36px_-14px_rgba(35,39,46,0.1)]">
      <Quote className="w-9 h-9 text-[#5D646E] mb-5" aria-hidden="true" />
      <blockquote className="text-lg sm:text-xl italic leading-[1.7] text-[#1E2228]">
        “{quote}”
      </blockquote>
      <figcaption className="mt-7 pt-6 border-t border-[#CFD3D8] flex items-center gap-4">
        {avatar?.src ? (
          <img
            src={avatar.src}
            alt={avatar.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            style={{ objectPosition: avatar.objectPosition || '50% 20%' }}
            className="w-14 h-14 rounded-full object-cover border-2 border-[#8C253D]/35 shrink-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-14 h-14 rounded-full rm-gradient text-white font-display font-bold text-sm flex items-center justify-center shrink-0"
          >
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-[#23272E] text-base">
              {name}
            </span>
            <PlaceholderTag show={isPlaceholder} />
          </div>
          <p className="text-sm text-[#525861]">{relation}</p>
        </div>
      </figcaption>
    </figure>
  );
};
