import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, type LeaderEntry } from '@/src/config/schoolConfig';
import { SmartImage } from './SmartImage';
import { PlaceholderTag } from './PlaceholderTag';

interface LeaderCardProps {
  leader: LeaderEntry;
}

export const LeaderCard: React.FC<LeaderCardProps> = ({ leader }) => {
  const waUrl = buildWhatsAppUrl(
    leader.whatsappNumber,
    `Hello ${leader.name}, I would like to enquire about Royal Metropolis.`
  );

  return (
    <article className="group relative rounded-xl p-[1.5px] bg-[#CFD3D8] hover:bg-[linear-gradient(135deg,#3E444D_0%,#5D646E_52%,#6B1D2F_100%)] transition-all duration-300 shadow-[0_8px_28px_-12px_rgba(35,39,46,0.12)]">
      <div className="h-full rounded-[10.5px] bg-white overflow-hidden flex flex-col">
        <SmartImage
          slot={leader.image}
          slotName={leader.name}
          className="aspect-[4/5] w-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
        <div className="p-6 flex flex-col flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8C253D]">
            {leader.role}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#23272E]">
            {leader.name}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#464C55] flex-1">
            {leader.statement}{' '}
            <PlaceholderTag show={leader.statementIsPlaceholder} />
          </p>

          <div className="mt-5 pt-4 border-t border-[#CFD3D8] flex flex-wrap items-center justify-between gap-2 text-sm">
            <a
              href={leader.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#6B1D2F] hover:text-[#8C253D] transition-colors min-h-[40px]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{leader.phoneDisplay}</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message ${leader.name} on WhatsApp`}
              className="inline-flex items-center gap-1.5 font-medium text-[#1F5E46] hover:text-[#23272E] transition-colors min-h-[40px]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
