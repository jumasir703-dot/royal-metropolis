import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { PlaceholderTag } from './PlaceholderTag';

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
  category: string;
  isOpen: boolean;
  isPlaceholder?: boolean;
  onToggle: () => void;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  question,
  answer,
  category,
  isOpen,
  isPlaceholder = false,
  onToggle,
}) => {
  return (
    <div className="rounded-xl bg-white border border-[#DCE8E2] overflow-hidden transition-colors hover:border-[#B6CFC4]">
      <h3 className="m-0">
        <button
          type="button"
          id={`faq-btn-${id}`}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${id}`}
          onClick={onToggle}
          className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#0E8A8F] mb-0.5">
              {category}
            </span>
            <span className="font-display text-base sm:text-lg font-bold text-[#071B3A] leading-snug">
              {question}
            </span>
          </div>
          <span
            aria-hidden="true"
            className={[
              'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors',
              isOpen
                ? 'bg-[#43B02A] text-[#071B3A]'
                : 'bg-[#F0F7F4] text-[#287D19]',
            ].join(' ')}
          >
            {isOpen ? (
              <Minus className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${id}`}
            role="region"
            aria-labelledby={`faq-btn-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-[1.7] text-[#3C4B62] border-t border-[#EEF5F1]">
              {answer}{' '}
              <PlaceholderTag show={isPlaceholder} className="ml-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
