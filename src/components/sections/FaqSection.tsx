import React, { useMemo, useState } from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { SCHOOL_CONFIG, buildWhatsAppUrl } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { AccordionItem } from '@/src/components/ui/AccordionItem';
import { Button } from '@/src/components/ui/Button';

type CategoryFilter =
  | 'All'
  | 'Admissions'
  | 'Academics'
  | 'Fees'
  | 'Daily Life'
  | 'Safety';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Admissions',
  'Academics',
  'Fees',
  'Daily Life',
  'Safety',
];

export const FaqSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [openId, setOpenId] = useState<string | null>(
    SCHOOL_CONFIG.faq[0]?.id ?? null
  );

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return SCHOOL_CONFIG.faq;
    return SCHOOL_CONFIG.faq.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Dynamic FAQPage JSON-LD generated directly from the single source of truth in config
  const faqSchemaJson = useMemo(() => {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: SCHOOL_CONFIG.faq.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    });
  }, []);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#ECEEF0]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqSchemaJson }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Questions Parents Ask."
          subtitle="Clear answers on admissions, the Competency-Based Curriculum, boarding, transport, and campus safety."
          align="center"
        />

        {/* Category filter buttons */}
        <div
          role="group"
          aria-label="Filter FAQ by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  const first =
                    category === 'All'
                      ? SCHOOL_CONFIG.faq[0]
                      : SCHOOL_CONFIG.faq.find((f) => f.category === category);
                  setOpenId(first?.id ?? null);
                }}
                className={[
                  'min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer',
                  active
                    ? 'rm-gradient text-white shadow-sm'
                    : 'bg-white border border-[#CFD3D8] text-[#3A3F47] hover:border-[#8C253D] hover:text-[#23272E]',
                ].join(' ')}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Accordion list (one open at a time) */}
        <div className="mt-8 space-y-3">
          {filteredFaqs.map((item) => (
            <AccordionItem
              key={item.id}
              id={item.id}
              category={item.category}
              question={item.question}
              answer={item.answer}
              isPlaceholder={item.isPlaceholder}
              isOpen={openId === item.id}
              onToggle={() =>
                setOpenId((prev) => (prev === item.id ? null : item.id))
              }
            />
          ))}
        </div>

        {/* "Still have a question?" communication card */}
        <div className="mt-12 rounded-xl bg-white border border-[#CFD3D8] p-6 sm:p-8 shadow-[0_8px_28px_-14px_rgba(35,39,46,0.1)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-[#23272E]">
                Still have a question?
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[#464C55]">
                Speak directly with our Directors for personal guidance.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                href={buildWhatsAppUrl(
                  SCHOOL_CONFIG.contact.whatsappNumber,
                  SCHOOL_CONFIG.contact.whatsappPrefill
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary-green"
                size="sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </Button>
              <Button
                href={`mailto:${SCHOOL_CONFIG.contact.email}`}
                variant="outline-navy"
                size="sm"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email</span>
              </Button>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-[#CFD3D8] grid sm:grid-cols-3 gap-3">
            {SCHOOL_CONFIG.leadership.leaders.map((leader) => (
              <a
                key={leader.id}
                href={leader.phoneHref}
                className="flex items-center justify-between gap-2 rounded-lg bg-[#ECEEF0] border border-[#CFD3D8] px-4 py-2.5 text-sm hover:border-[#8C253D] transition-colors min-h-[44px]"
              >
                <span className="truncate">
                  <span className="block text-xs font-semibold text-[#8C253D]">
                    {leader.role}
                  </span>
                  <span className="font-semibold text-[#23272E]">
                    {leader.name}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-[#6B1D2F] tabular-nums shrink-0">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  {leader.phoneDisplay}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
