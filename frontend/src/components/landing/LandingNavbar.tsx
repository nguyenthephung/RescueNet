'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useAppDispatch } from '@/store';
import { setLanguage } from '@/store/slices/languageSlice';
import { useLanguageRedux, useAuth } from '@/hooks';
import { BrandMark } from './BrandMark';
import { LANDING_COPY, type LandingLang } from './landingData';

export function LandingNavbar() {
  const dispatch = useAppDispatch();
  const { language } = useLanguageRedux();
  const { isAuthenticated, user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const lang: LandingLang = language === 'vi' ? 'vi' : 'en';
  const copy = LANDING_COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLanguage = () => {
    dispatch(setLanguage(lang === 'vi' ? 'en' : 'vi'));
  };

  const navLinks = [
    { label: copy.stories, href: '#stories' },
    { label: copy.features, href: '#features' },
    { label: copy.tracking, href: '#tracking' },
    { label: copy.mission, href: '#mission' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090A0D]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-[#090A0D]/75 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between">
        {/* Left Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
        >
          <BrandMark className="w-6 h-6 text-white" />
          <span className="text-sm sm:text-base font-extrabold tracking-[0.22em] uppercase">
            RESCUENET
          </span>
        </Link>

        {/* Right Nav + Actions (Citizen style uppercase micro-links) */}
        <div className="hidden md:flex items-center gap-7">
          <nav className="flex items-center gap-6">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-400 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="px-2.5 py-1.5 rounded text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-300 hover:text-white border border-white/15 hover:border-white/30 transition-colors cursor-pointer"
            aria-label="Switch language"
          >
            {lang === 'vi' ? 'VI' : 'EN'}
          </button>

          {/* Log In / User */}
          {isAuthenticated && user ? (
            <Link
              href="/emergency"
              className="px-4 py-2 rounded text-[11px] font-semibold tracking-[0.15em] uppercase text-white border border-white/25 hover:bg-white/10 transition-colors"
            >
              {user.fullName || user.email}
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="px-4 py-2 rounded text-[11px] font-semibold tracking-[0.15em] uppercase text-white border border-white/25 hover:border-white/50 hover:bg-white/5 transition-colors"
            >
              {copy.login}
            </Link>
          )}

          {/* Primary Blue CTA (Citizen Get App style) */}
          <Link
            href="/emergency"
            className="px-4 py-2 rounded bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] font-bold tracking-[0.15em] uppercase shadow-[0_0_24px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            {copy.cta}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded text-[11px] font-semibold tracking-[0.14em] text-neutral-300 border border-white/15"
          >
            {lang === 'vi' ? 'VI' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B0C10]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-5 py-5 space-y-4">
              <div className="flex flex-col gap-3">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-xs font-semibold tracking-[0.18em] uppercase text-neutral-300 hover:text-white py-1.5"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
                <Link
                  href="/auth/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 rounded text-center text-xs font-semibold tracking-[0.15em] uppercase text-white border border-white/25"
                >
                  {copy.login}
                </Link>
                <Link
                  href="/emergency"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 rounded text-center text-xs font-bold tracking-[0.15em] uppercase text-white bg-[#2563EB]"
                >
                  {copy.cta}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
