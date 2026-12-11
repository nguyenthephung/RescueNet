'use client';

import { motion } from 'framer-motion';
import { Smartphone, Orbit, ShieldCheck } from 'lucide-react';
import { useLanguageRedux } from '@/hooks';
import { LANDING_COPY, type LandingLang } from './landingData';

export function MissionDomeSection() {
  const { language } = useLanguageRedux();
  const lang: LandingLang = language === 'vi' ? 'vi' : 'en';
  const copy = LANDING_COPY[lang].mission;

  const pillars = [
    {
      icon: Smartphone,
      color: 'text-amber-400',
      bg: 'bg-amber-400/15 border-amber-400/30',
      title: copy.p1Title,
      desc: copy.p1Desc,
    },
    {
      icon: Orbit,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/15 border-emerald-400/30',
      title: copy.p2Title,
      desc: copy.p2Desc,
    },
    {
      icon: ShieldCheck,
      color: 'text-sky-400',
      bg: 'bg-sky-400/15 border-sky-400/30',
      title: copy.p3Title,
      desc: copy.p3Desc,
    },
  ];

  return (
    <section id="mission" className="relative bg-white overflow-hidden pt-4">
      {/* Curved Dark Slate Dome (Citizen Image 5) */}
      <div className="relative w-[155%] -ml-[27.5%] sm:w-[130%] sm:-ml-[15%] rounded-t-[100%] overflow-hidden bg-[#0D1623] text-white">
        {/* Background Editorial Responder Portrait */}
        <div className="absolute inset-0">
          <img
            src="/images/landing/responder-dome.webp"
            alt="Emergency medical responder"
            className="w-full h-full object-cover object-top sm:object-right opacity-85"
          />
          {/* Moody slate-navy gradient ensuring crisp contrast for left headline & bottom 3 columns */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1726]/95 via-[#0E1B2E]/75 to-[#0C1726]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-[#090A0D]/35 to-transparent" />
        </div>

        {/* Dome Inner Content Container (Constrained back to viewport max-w-6xl) */}
        <div className="relative z-10 w-screen max-w-6xl mx-auto px-5 sm:px-8 pt-32 sm:pt-44 lg:pt-52 pb-20 sm:pb-24">
          {/* Headline on Left */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md mb-24 sm:mb-32"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.025em] leading-[1.15] text-white">
              {copy.titleLine1}
              <br />
              {copy.titleLine2}
            </h2>
          </motion.div>

          {/* 3-Column Bottom Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-9 lg:gap-11">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="flex items-start gap-3.5"
                >
                  <div className={`p-2 rounded-full border ${pillar.bg} shrink-0 mt-0.5`}>
                    <Icon className={`w-4 h-4 ${pillar.color}`} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-white leading-snug mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-neutral-300/85 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
