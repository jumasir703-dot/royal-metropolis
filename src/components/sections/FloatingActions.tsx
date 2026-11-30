import React from 'react';
import { Phone, MessageCircle, FileCheck2 } from 'lucide-react';
import { SCHOOL_CONFIG, buildWhatsAppUrl } from '@/src/config/schoolConfig';

export const FloatingActions: React.FC = () => {
  const waUrl = buildWhatsAppUrl(
    SCHOOL_CONFIG.contact.whatsappNumber,
    SCHOOL_CONFIG.contact.whatsappPrefill
  );

  return (
    <>
      {/* Floating WhatsApp button (desktop/tablet bottom-right; lifted above mobile bar on small screens) */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Royal Metropolis on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#6CCB3F] text-[#071B3A] font-semibold text-sm px-5 min-h-[48px] shadow-[0_12px_30px_-8px_rgba(7,27,58,0.4)] hover:bg-[#5ec032] hover:-translate-y-0.5 transition-all duration-200 no-print"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span>WhatsApp Admissions</span>
      </a>

      {/* Mobile sticky bottom action bar (Call, WhatsApp, Apply) — compact 54px height */}
      <div
        role="navigation"
        aria-label="Quick contact and application actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE8E2] shadow-[0_-6px_24px_-10px_rgba(7,27,58,0.18)] grid grid-cols-3 h-[54px] no-print"
      >
        <a
          href={SCHOOL_CONFIG.contact.primaryPhoneHref}
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#0A2A6B] hover:bg-[#F0F7F4] active:bg-[#E5EFEA]"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#071B3A] bg-[#6CCB3F]/25 border-x border-[#DCE8E2] hover:bg-[#6CCB3F]/35"
        >
          <MessageCircle className="w-4 h-4 text-[#287D19]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href="#apply"
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-white rm-gradient"
        >
          <FileCheck2 className="w-4 h-4" aria-hidden="true" />
          <span>Apply</span>
        </a>
      </div>
    </>
  );
};
