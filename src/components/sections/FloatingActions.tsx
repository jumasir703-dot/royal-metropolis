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
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#1F5E46] text-white font-semibold text-sm px-5 min-h-[48px] shadow-[0_12px_30px_-8px_rgba(35,39,46,0.45)] hover:bg-[#174835] hover:-translate-y-0.5 transition-all duration-200 no-print"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span>WhatsApp Admissions</span>
      </a>

      {/* Mobile sticky bottom action bar (Call, WhatsApp, Apply) — compact 54px height */}
      <div
        role="navigation"
        aria-label="Quick contact and application actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#CFD3D8] shadow-[0_-6px_24px_-10px_rgba(35,39,46,0.18)] grid grid-cols-3 h-[54px] no-print"
      >
        <a
          href={SCHOOL_CONFIG.contact.primaryPhoneHref}
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#6B1D2F] hover:bg-[#E5E8EC] active:bg-[#DDE1E6]"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#1F5E46] bg-[#1F5E46]/10 border-x border-[#CFD3D8] hover:bg-[#1F5E46]/16"
        >
          <MessageCircle className="w-4 h-4 text-[#1F5E46]" aria-hidden="true" />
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
