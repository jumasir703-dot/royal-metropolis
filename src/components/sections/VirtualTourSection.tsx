import React from 'react';
import { Play, Calendar, MapPin } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { SmartImage } from '@/src/components/ui/SmartImage';
import { Button } from '@/src/components/ui/Button';

interface VirtualTourSectionProps {
  onOpenTour: () => void;
}

export const VirtualTourSection: React.FC<VirtualTourSectionProps> = ({
  onOpenTour,
}) => {
  const hasVideo = Boolean(SCHOOL_CONFIG.VIDEO_URL.trim());

  return (
    <section className="py-16 sm:py-20 bg-[#F6FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl overflow-hidden bg-white border border-[#DCE8E2] shadow-[0_14px_38px_-14px_rgba(7,27,58,0.14)] grid lg:grid-cols-12">
          {/* Poster Image Side */}
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px]">
            <SmartImage
              slot={SCHOOL_CONFIG.images.virtualTourPoster}
              slotName="Virtual Tour Poster"
              className="w-full h-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/88 via-[#071B3A]/32 to-transparent"
            />

            {hasVideo ? (
              <button
                type="button"
                onClick={onOpenTour}
                aria-label="Play campus virtual tour video"
                className="absolute inset-0 flex items-center justify-center group cursor-pointer"
              >
                <span className="w-20 h-20 rounded-full bg-[#6CCB3F] text-[#071B3A] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-105">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </span>
              </button>
            ) : (
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-[#B8F79D]" aria-hidden="true" />
                  <span>Royal Metropolis Campus · {SCHOOL_CONFIG.identity.location}</span>
                </div>
              </div>
            )}
          </div>

          {/* Info / Book a Campus Tour Card */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0E8A8F]">
              {hasVideo ? 'Virtual Campus Tour' : 'Visit In Person'}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#071B3A] leading-tight [text-wrap:balance]">
              {hasVideo
                ? 'Walk Our Halls From Anywhere.'
                : 'Book a Campus Tour.'}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#314158]">
              {hasVideo
                ? 'Explore our classrooms, ICT centre, boarding residences, and courtyard life in Konate.'
                : 'Nothing replaces seeing our classrooms, meeting our teachers, and experiencing the calm rhythm of Royal Metropolis in person.'}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {hasVideo ? (
                <Button type="button" variant="gradient" onClick={onOpenTour}>
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  Watch Campus Video
                </Button>
              ) : (
                <>
                  <Button type="button" variant="primary-green" onClick={onOpenTour}>
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    Book a Campus Tour
                  </Button>
                  <Button href="#apply" variant="outline-navy">
                    Apply Online
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
