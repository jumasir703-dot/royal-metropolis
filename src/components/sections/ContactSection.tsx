import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Calendar,
  ArrowUp,
  ExternalLink,
} from 'lucide-react';
import { SCHOOL_CONFIG, buildWhatsAppUrl } from '@/src/config/schoolConfig';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { Button } from '@/src/components/ui/Button';
import { PlaceholderTag } from '@/src/components/ui/PlaceholderTag';

interface ContactSectionProps {
  onOpenTour: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenTour }) => {
  const waUrl = buildWhatsAppUrl(
    SCHOOL_CONFIG.contact.whatsappNumber,
    SCHOOL_CONFIG.contact.whatsappPrefill
  );

  return (
    <>
      <section id="contact" className="py-20 sm:py-24 bg-[#F6FAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Side: Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <SectionHeading
                  eyebrow="Communication & Location"
                  title="Visit Our Campus in Konate."
                  subtitle="Speak directly with our Directors or School Manager to arrange a campus visit or ask about enrolment."
                />

                <dl className="mt-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE8E2] text-[#0E8A8F] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#475870]">
                        Address
                      </dt>
                      <dd className="mt-0.5 text-base font-semibold text-[#071B3A]">
                        {SCHOOL_CONFIG.contact.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE8E2] text-[#0E8A8F] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#475870]">
                        Leadership & Admissions Lines
                      </dt>
                      <dd className="mt-1.5 space-y-2 text-sm text-[#071B3A]">
                        {SCHOOL_CONFIG.leadership.leaders.map((leader) => (
                          <div
                            key={leader.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white border border-[#DCE8E2] px-3 py-2"
                          >
                            <span className="font-medium text-[#3C4B62]">
                              {leader.name}{' '}
                              <span className="text-xs text-[#0E8A8F]">
                                ({leader.role})
                              </span>
                            </span>
                            <a
                              href={leader.phoneHref}
                              className="font-bold text-[#0A2A6B] hover:text-[#0E8A8F] tabular-nums"
                            >
                              {leader.phoneDisplay}
                            </a>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE8E2] text-[#0E8A8F] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#475870]">
                        School Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${SCHOOL_CONFIG.contact.email}`}
                          className="text-base font-semibold text-[#0A2A6B] hover:text-[#0E8A8F] break-all"
                        >
                          {SCHOOL_CONFIG.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#DCE8E2] text-[#0E8A8F] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#475870] flex items-center gap-2">
                        <span>Office Hours</span>
                        <PlaceholderTag
                          show={SCHOOL_CONFIG.contact.officeHoursIsPlaceholder}
                        />
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#314158]">
                        {SCHOOL_CONFIG.contact.officeHours}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary-green"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </Button>

                  <div className="flex items-center gap-3 pl-2 text-sm">
                    {SCHOOL_CONFIG.contact.socials.map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.href}
                        className="font-semibold text-[#314158] hover:text-[#0A2A6B] transition-colors"
                      >
                        {soc.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Embedded Google Map + Direct Share Pin Link */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex-1 min-h-[340px] lg:min-h-[440px] rounded-xl overflow-hidden border border-[#DCE8E2] bg-white shadow-[0_10px_30px_-14px_rgba(7,27,58,0.12)]">
                <iframe
                  title="Map of Royal Metropolis School in Konate, Kenya"
                  src={SCHOOL_CONFIG.MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[340px] lg:min-h-[440px] border-0"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#475870]">
                  Royal Metropolis School · Konate, Nyamira County, Kenya
                </p>
                <a
                  href={SCHOOL_CONFIG.MAP_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2A6B] hover:text-[#0E8A8F] transition-colors"
                >
                  <span>Open Exact Pin in Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="relative py-16 sm:py-20 rm-gradient text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white [text-wrap:balance]">
            Come See It For Yourself.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/95 max-w-xl mx-auto">
            Walk our corridors, meet our educators, and see where your child will grow.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button type="button" variant="outline-white" size="lg" onClick={onOpenTour}>
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book a Campus Tour</span>
            </Button>
            <Button href="#apply" variant="primary-green" size="lg">
              <span>Apply Now</span>
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
