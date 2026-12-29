import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SCHOOL_CONFIG } from '@/src/config/schoolConfig';
import { Button } from '@/src/components/ui/Button';

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Leadership', href: '#leadership', id: 'leadership' },
  { label: 'Academics', href: '#academics', id: 'academics' },
  { label: 'Campus Life', href: '#campus-life', id: 'campus-life' },
  { label: 'Admissions', href: '#admissions', id: 'admissions' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={[
          'fixed top-0 inset-x-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_28px_-12px_rgba(35,39,46,0.16)] border-b border-[#CFD3D8]'
            : 'bg-transparent',
        ].join(' ')}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Zone 1: Brand logo + wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <img
              src={SCHOOL_CONFIG.images.crest.src}
              alt={SCHOOL_CONFIG.images.crest.alt}
              referrerPolicy="no-referrer"
              className={[
                'w-10 h-10 rounded-lg bg-white p-0.5 object-contain shadow-sm shrink-0 transition-colors',
                scrolled ? 'border border-[#CFD3D8]' : '',
              ].join(' ')}
            />
            <span
              className={[
                'font-display font-bold text-base sm:text-lg tracking-tight transition-colors',
                scrolled ? 'text-[#23272E]' : 'text-white',
              ].join(' ')}
            >
              {SCHOOL_CONFIG.identity.name}
            </span>
          </a>

          {/* Zone 2: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  data-active={isActive}
                  className={[
                    'rm-link-underline whitespace-nowrap shrink-0 py-1 transition-colors',
                    scrolled
                      ? isActive
                        ? 'text-[#6B1D2F] font-semibold'
                        : 'text-[#3A3F47] hover:text-[#6B1D2F]'
                      : isActive
                      ? 'text-white font-semibold'
                      : 'text-white/90 hover:text-white',
                  ].join(' ')}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              href="#apply"
              variant="gradient"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Apply Now
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={[
                'lg:hidden w-11 h-11 rounded-full flex items-center justify-center transition-colors cursor-pointer',
                scrolled
                  ? 'text-[#23272E] hover:bg-[#E4E7EB]'
                  : 'text-white hover:bg-white/15',
              ].join(' ')}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen deep-blue mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#23272E] text-white flex flex-col p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="flex items-center justify-between">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img
                  src={SCHOOL_CONFIG.images.crest.src}
                  alt={SCHOOL_CONFIG.images.crest.alt}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-lg bg-white p-0.5 object-contain shadow-sm shrink-0"
                />
                <span className="font-display font-bold text-lg text-white">
                  {SCHOOL_CONFIG.identity.name}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="mt-10 flex flex-col gap-3 flex-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-bold py-2.5 text-white/90 hover:text-[#F2D3A0] transition-colors border-b border-white/10"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 pt-4">
              <Button
                href="#apply"
                variant="primary-green"
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Apply Now
              </Button>
              <p className="mt-4 text-center text-xs text-white/70">
                {SCHOOL_CONFIG.identity.motto} · {SCHOOL_CONFIG.identity.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
