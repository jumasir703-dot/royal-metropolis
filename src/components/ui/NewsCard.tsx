import React from 'react';
import { type ImageSlot } from '@/src/config/schoolConfig';
import { SmartImage } from './SmartImage';
import { PlaceholderTag } from './PlaceholderTag';

interface NewsCardProps {
  date: string;
  category: string;
  title: string;
  summary: string;
  imageSlot: ImageSlot;
  isPlaceholder?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  date,
  category,
  title,
  summary,
  imageSlot,
  isPlaceholder = false,
}) => {
  return (
    <article className="group rounded-xl bg-white border border-[#DCE8E2] overflow-hidden shadow-[0_6px_24px_-10px_rgba(7,27,58,0.08)] hover:shadow-[0_14px_32px_-12px_rgba(10,42,107,0.16)] transition-shadow duration-300 flex flex-col">
      <SmartImage
        slot={imageSlot}
        slotName={category}
        className="aspect-[16/10] w-full"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475870]">
          <span className="text-[#0E8A8F] font-semibold">{category}</span>
          <span aria-hidden="true">·</span>
          <time>{date}</time>
          <PlaceholderTag show={isPlaceholder} />
        </div>
        <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold text-[#071B3A] leading-snug">
          {title}
        </h3>
        <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.65] text-[#3C4B62] flex-1">
          {summary}
        </p>
      </div>
    </article>
  );
};
