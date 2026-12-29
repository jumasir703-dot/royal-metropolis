import React, { useEffect, useState } from 'react';
import { Lock, Menu, X } from 'lucide-react';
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
      <div className="fixed top-0 inset-x-0 z-40 px-3 sm:px-5 lg:px-6 pt-3 pointer-events-none">
        <header
          className={[
            'pointer-events-auto max-w-7xl mx-auto rounded-full transition-all duration-300 border backdrop-blur-md',
            scrolled
              ? 'bg-[#4E1423]/95 border-[#F2D3A0]/30 shadow-[0_16px_38px_-12px_rgba(20,8,12,0.52)]'
              : 'bg-[linear-gradient(135deg,rgba(58,16,28,0.94)_0%,rgba(107,29,47,0.94)_58%,rgba(35,39,46,0.94)_100%)] border-white/25 shadow-[0_12px_32px_-12px_rgba(20,8,12,0.4)]',
          ].join(' ')}
        >
          <div className="pl-2.5 pr-2 sm:pl-3 sm:pr-3 h-14 sm:h-16 flex items-center justify-between gap-3 xl:gap-4">
            {/* Zone 1: Brand round logo + wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
            >
              <img
                src={SCHOOL_CONFIG.images.crest.src}
                alt={SCHOOL_CONFIG.images.crest.alt}
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white p-0.5 object-contain shadow-sm shrink-0 border border-white/70"
              />
              <span className="font-display font-bold text-sm sm:text-base lg:text-[15px] xl:text-lg tracking-tight text-white">
                {SCHOOL_CONFIG.identity.name}
              </span>
            </a>

            {/* Zone 2: Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-3 xl:gap-5 text-[13px] xl:text-sm font-medium"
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
                      isActive
                        ? 'text-[#F2D3A0] font-semibold'
                        : 'text-white/90 hover:text-[#F2D3A0]',
                    ].join(' ')}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Admin Login + Primary CTA + Mobile Hamburger */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="/admin"
                aria-label="Admin Login"
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 xl:px-4 rounded-full border border-white/30 bg-white/10 text-xs xl:text-sm font-semibold text-white hover:bg-white/20 hover:border-[#F2D3A0]/70 hover:text-[#F2D3A0] transition-colors whitespace-nowrap shrink-0"
              >
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden xl:inline">Admin Login</span>
                <span className="xl:hidden">Admin</span>
              </a>

              <Button
                href="#apply"
                variant="primary-green"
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
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Full-screen royal maroon mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[linear-gradient(155deg,#3A101C_0%,#6B1D2F_58%,#23272E_100%)] text-white flex flex-col p-6 overflow-y-auto"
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
                  className="w-11 h-11 rounded-full bg-white p-0.5 object-contain shadow-sm shrink-0"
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

            <div className="mt-8 pt-4 space-y-3">
              <Button
                href="#apply"
                variant="primary-green"
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Apply Now
              </Button>
              <a
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] px-6 rounded-full border border-white/35 bg-white/10 text-white font-semibold text-base inline-flex items-center justify-center gap-2 hover:bg-white/20 hover:text-[#F2D3A0] transition-colors"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Admin Login</span>
              </a>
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
