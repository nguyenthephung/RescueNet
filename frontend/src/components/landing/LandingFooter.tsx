'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldAlert, UserPlus, PhoneCall, ArrowUp } from 'lucide-react';
import { useAppDispatch } from '@/store';
import { setLanguage } from '@/store/slices/languageSlice';
import { useLanguageRedux } from '@/hooks';
import { BrandMark } from './BrandMark';
import { LANDING_COPY, type LandingLang } from './landingData';

export function LandingFooter() {
  const dispatch = useAppDispatch();
  const { language } = useLanguageRedux();
  const lang: LandingLang = language === 'vi' ? 'vi' : 'en';
  const copy = LANDING_COPY[lang].footer;
  const navCopy = LANDING_COPY[lang].nav;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090A0D] text-white">
      {/* Protect Your World CTA Banner (Citizen Image 6) */}
      <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.025em] text-white mb-4">
            {copy.ctaTitle}
          </h2>
          <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-neutral-500 mb-7">
            {copy.ctaEyebrow}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/emergency"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-white/[0.03] hover:bg-rose-600/15 border border-white/20 hover:border-rose-500/60 text-xs font-bold tracking-[0.14em] uppercase text-white transition-all"
            >
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              {copy.btnEmergencyLabel}
            </Link>

            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-md bg-white/[0.03] hover:bg-white/[0.08] border border-white/20 hover:border-white/40 text-xs font-bold tracking-[0.14em] uppercase text-white transition-all"
            >
              <UserPlus className="w-4 h-4 text-neutral-300" />
              {copy.btnRegisterLabel}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Minimal Citizen-style Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand & Hotline */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 text-white mb-5">
                <BrandMark className="w-6 h-6 text-white" />
                <span className="text-base font-extrabold tracking-[0.22em] uppercase">
                  RESCUENET
                </span>
              </div>

              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-rose-500/10 border border-rose-500/25">
                <PhoneCall className="w-4 h-4 text-rose-400" />
                <span className="text-xs text-neutral-300">
                  {copy.hotlineLabel}: <strong className="text-white font-bold">113 / 114 / 115</strong>
                </span>
              </div>
            </div>

            {/* Platform Links */}
            <div className="md:col-span-2">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 mb-4">
                {copy.colPlatform}
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-500">
                <li>
                  <a href="#stories" className="hover:text-white transition-colors">
                    {navCopy.stories}
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    {navCopy.features}
                  </a>
                </li>
                <li>
                  <a href="#tracking" className="hover:text-white transition-colors">
                    {navCopy.tracking}
                  </a>
                </li>
                <li>
                  <a href="#mission" className="hover:text-white transition-colors">
                    {navCopy.mission}
                  </a>
                </li>
              </ul>
            </div>

            {/* Account Links */}
            <div className="md:col-span-2">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 mb-4">
                {copy.colAccount}
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-500">
                <li>
                  <Link href="/auth/login" className="hover:text-white transition-colors">
                    {navCopy.login}
                  </Link>
                </li>
                <li>
                  <Link href="/auth/register" className="hover:text-white transition-colors">
                    {copy.btnRegisterLabel}
                  </Link>
                </li>
                <li>
                  <Link href="/auth/verify" className="hover:text-white transition-colors">
                    OTP Verify
                  </Link>
                </li>
              </ul>
            </div>

            {/* Emergency Link */}
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-400 mb-4">
                {copy.colEmergency}
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-500">
                <li>
                  <Link href="/emergency" className="hover:text-white transition-colors">
                    {copy.btnEmergencyLabel}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => dispatch(setLanguage(lang === 'vi' ? 'en' : 'vi'))}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <p>{copy.copyright}</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>{copy.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
