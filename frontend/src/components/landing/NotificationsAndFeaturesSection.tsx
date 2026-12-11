'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BellRing, Radio, SearchCheck } from 'lucide-react';
import { useLanguageRedux } from '@/hooks';
import { BrandMark } from './BrandMark';
import { LANDING_COPY, type LandingLang } from './landingData';

const SAMPLE_ALERTS = {
  vi: [
    { title: 'Cảnh báo cháy chung cư — Tầng 3', loc: 'Quận 1, TP. Hồ Chí Minh · Cách 350m' },
    { title: 'Yêu cầu cấp cứu y tế khẩn cấp (Cấp 2)', loc: 'Hoàn Kiếm, Hà Nội · ETA 5 phút' },
    { title: 'Cảnh báo ngập sâu tuyến đường Nguyễn Hữu Cảnh', loc: 'Bình Thạnh, TP.HCM · Đang cập nhật GPS' },
  ],
  en: [
    { title: 'Apartment Fire Alert — 3rd Floor', loc: 'District 1, Ho Chi Minh City · 350m away' },
    { title: 'Urgent Medical SOS Dispatched (Level 2)', loc: 'Hoan Kiem, Hanoi · 5 min ETA' },
    { title: 'Flash Flood Advisory on Nguyen Huu Canh', loc: 'Binh Thanh, HCMC · Live GPS Active' },
  ],
};

export function NotificationsAndFeaturesSection() {
  const { language } = useLanguageRedux();
  const lang: LandingLang = language === 'vi' ? 'vi' : 'en';
  const copy = LANDING_COPY[lang].notifications;

  const [alertIdx, setAlertIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setAlertIdx((prev) => (prev + 1) % 3);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const currentAlert = SAMPLE_ALERTS[lang][alertIdx];

  const columns = [
    {
      icon: BellRing,
      color: 'text-amber-400',
      ring: 'bg-amber-500/10 border-amber-500/20',
      title: copy.col1Title,
      desc: copy.col1Desc,
    },
    {
      icon: Radio,
      color: 'text-blue-400',
      ring: 'bg-blue-500/10 border-blue-500/20',
      title: copy.col2Title,
      desc: copy.col2Desc,
    },
    {
      icon: SearchCheck,
      color: 'text-cyan-400',
      ring: 'bg-cyan-500/10 border-cyan-500/20',
      title: copy.col3Title,
      desc: copy.col3Desc,
    },
  ];

  return (
    <section id="features" className="relative bg-[#090A0D] text-white overflow-hidden">
      {/* Top Urban Street Strip + Floating Notification Stack (Citizen Image 3) */}
      <div className="relative pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Subtle night street backdrop strip */}
        <div className="absolute inset-x-0 top-0 h-56 overflow-hidden pointer-events-none">
          <img
            src="/images/landing/skyline.webp"
            alt=""
            className="w-full h-full object-cover object-bottom opacity-20 blur-[1px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090A0D]/70 via-[#090A0D]/80 to-[#090A0D]" />
        </div>

        {/* Floating Push Notification Stack */}
        <div className="relative z-10 max-w-2xl mx-auto px-5">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-md mx-auto"
          >
            {/* Floating User Avatar Pin on Left (Signature Citizen Detail) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -left-24 -top-6 w-11 h-11 rounded-full border-2 border-emerald-400 overflow-hidden shadow-[0_0_24px_rgba(52,211,153,0.45)] bg-neutral-800"
            >
              <img
                src="/images/landing/citizen-thumb.webp"
                alt="Citizen responder"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Stacked back notification cards */}
            <div className="relative">
              <div className="absolute inset-x-6 -bottom-3 h-5 bg-white/35 backdrop-blur-md rounded-b-2xl pointer-events-none" />
              <div className="absolute inset-x-3 -bottom-1.5 h-5 bg-white/60 backdrop-blur-md rounded-b-2xl pointer-events-none" />

              {/* Front Active iOS Push Notification Card */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                onClick={() => setAlertIdx((prev) => (prev + 1) % 3)}
                className="relative z-10 bg-white/95 backdrop-blur-xl text-neutral-900 rounded-2xl p-4 sm:p-5 shadow-[0_25px_70px_rgba(0,0,0,0.65)] border border-white cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-neutral-900 text-white flex items-center justify-center">
                      <BrandMark className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-neutral-700">
                      {copy.appName}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-neutral-400">
                    {copy.timeNow}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={alertIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-sm sm:text-[15px] font-bold text-neutral-950 leading-snug">
                      {currentAlert.title}
                    </p>
                    <p className="text-xs sm:text-[13px] text-neutral-500 mt-0.5">
                      {currentAlert.loc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Feature Strip (Citizen Image 3) */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {columns.map((col, idx) => {
              const Icon = col.icon;
              return (
                <motion.div
                  key={col.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className={`p-2.5 rounded-xl border ${col.ring} shrink-0 mt-0.5`}>
                    <Icon className={`w-5 h-5 ${col.color}`} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
                      {col.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {col.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Smooth Upward White Curved Dome with LIVE Pill (Citizen Image 3 bottom -> Image 4) */}
      <div className="relative pt-12 sm:pt-16">
        <div className="relative w-[150%] -ml-[25%] sm:w-[130%] sm:-ml-[15%] bg-white rounded-t-[100%] pt-20 sm:pt-28 pb-12 px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-screen max-w-xl mx-auto px-6"
          >
            {/* Pulsing Red LIVE Pill */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E11D48] text-white text-[11px] font-bold tracking-[0.18em] uppercase shadow-[0_6px_20px_rgba(225,29,72,0.35)] mb-5">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              {copy.liveBadge}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.03em] leading-[1.12] text-neutral-950">
              {copy.domeTitleLine1}
              <br />
              {copy.domeTitleLine2}
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
