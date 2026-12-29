import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import type { LegalDocType } from '@/src/components/ui/LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#071B3A] text-white relative pb-20 md:pb-0">
      {/* Thin signature gradient top line */}
      <div aria-hidden="true" className="rm-hairline w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Crest & Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={SCHOOL_CONFIG.images.crest.src}
                alt={SCHOOL_CONFIG.images.crest.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-12 h-12 rounded-lg bg-white p-1 object-contain shrink-0"
              />
              <div>
                <p className="font-display font-bold text-lg text-white">
                  {SCHOOL_CONFIG.identity.name}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8F79D]">
                  {SCHOOL_CONFIG.identity.motto}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-[1.7] text-white/85 max-w-sm">
              {SCHOOL_CONFIG.identity.mission} Day and boarding school serving families
              in {SCHOOL_CONFIG.identity.location}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#about" className="hover:text-[#6CCB3F] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#leadership" className="hover:text-[#6CCB3F] transition-colors">
                  Leadership
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-[#6CCB3F] transition-colors">
                  Academics
                </a>
              </li>
              <li>
                <a href="#campus-life" className="hover:text-[#6CCB3F] transition-colors">
                  Campus Life
                </a>
              </li>
            </ul>
          </div>

          {/* Admissions & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Admissions & Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#admissions" className="hover:text-[#6CCB3F] transition-colors">
                  Admissions Process
                </a>
              </li>
              <li>
                <a href="#apply" className="hover:text-[#6CCB3F] transition-colors">
                  Apply Online
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#6CCB3F] transition-colors">
                  Parent FAQ
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SCHOOL_CONFIG.contact.email}`}
                  className="hover:text-[#6CCB3F] transition-colors break-all"
                >
                  {SCHOOL_CONFIG.contact.email}
                </a>
              </li>
              {SCHOOL_CONFIG.leadership.leaders.map((leader) => (
                <li key={leader.id} className="tabular-nums text-white/80">
                  <a
                    href={leader.phoneHref}
                    className="hover:text-[#6CCB3F] transition-colors"
                  >
                    {leader.name}: {leader.phoneDisplay}
                  </a>
                </li>
              ))}
              <li className="text-white/85">{SCHOOL_CONFIG.contact.address}</li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Term Updates
            </h3>
            <p className="text-sm text-white/85 mb-4">
              Receive school calendar notices and term opening announcements.
            </p>

            {subscribed ? (
              <div className="rounded-xl bg-white/10 border border-white/20 p-4 flex items-center gap-2.5 text-sm text-[#89EA61]">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Thank you. You are subscribed to term updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for term updates
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setEmailError(null);
                  }}
                  placeholder="Enter your email"
                  className="w-full min-h-[44px] rounded-full bg-white/10 border border-white/25 px-4 text-sm text-white placeholder:text-white/55 focus:border-[#6CCB3F] focus:outline-none"
                />
                {emailError && (
                  <p className="text-xs text-[#FF9E9E]">{emailError}</p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[44px] rounded-full bg-[#6CCB3F] text-[#071B3A] font-semibold text-sm hover:bg-[#5ec032] transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 Royal Metropolis Academy. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
