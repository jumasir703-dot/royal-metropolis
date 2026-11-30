import React from 'react';
import { Calendar } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import type {
  EditableEventItem,
  EditableKeyDate,
} from '@/src/lib/schoolEventsStore';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { NewsCard } from '@/src/components/ui/NewsCard';

interface NewsSectionProps {
  events: EditableEventItem[];
  keyDates: EditableKeyDate[];
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  events,
  keyDates,
}) => {
  return (
    <section id="events" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SCHOOL_CONFIG.news.eyebrow}
          title={SCHOOL_CONFIG.news.title}
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Dynamic Events Cards */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((article) => (
              <NewsCard
                key={article.id}
                date={article.date}
                category={article.category}
                title={article.title}
                summary={article.summary}
                imageSlot={{
                  src: article.imageSrc,
                  alt: article.imageAlt,
                  objectPosition: '50% 45%',
                }}
              />
            ))}
          </div>

          {/* Dynamic Key Dates List */}
          <aside className="lg:col-span-4 rounded-xl bg-[#F6FAF8] border border-[#DCE8E2] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-9 h-9 rounded-lg rm-gradient text-white flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#071B3A]">
                Key Dates
              </h3>
            </div>

            <ul className="divide-y divide-[#DCE8E2]">
              {keyDates.map((item) => (
                <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                  <span className="block text-sm font-semibold text-[#071B3A]">
                    {item.label}
                  </span>
                  <p className="mt-0.5 text-sm text-[#0E8A8F] font-semibold tabular-nums">
                    {item.date}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
};
