'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Gauge, Radio, CheckCircle2, Maximize2, Share2, X } from 'lucide-react';
import { useLanguageRedux } from '@/hooks';
import { DISPATCH_STAGES, LANDING_COPY, type LandingLang } from './landingData';

export function LiveTrackingDomeSection() {
  const { language } = useLanguageRedux();
  const lang: LandingLang = language === 'vi' ? 'vi' : 'en';
  const copy = LANDING_COPY[lang].tracking;

  const [stageIdx, setStageIdx] = useState(2); // Default "On Route"
  const activeStage = DISPATCH_STAGES[stageIdx];

  const featureRows = [
    {
      icon: Video,
      color: 'text-rose-500',
      bg: 'bg-rose-50 border-rose-200/70',
      title: copy.row1Title,
      desc: copy.row1Desc,
    },
    {
      icon: Gauge,
      color: 'text-amber-500',
      bg: 'bg-amber-50 border-amber-200/70',
      title: copy.row2Title,
      desc: copy.row2Desc,
    },
    {
      icon: Radio,
      color: 'text-sky-600',
      bg: 'bg-sky-50 border-sky-200/70',
      title: copy.row3Title,
      desc: copy.row3Desc,
    },
  ];

  return (
    <section id="tracking" className="relative bg-white text-neutral-900 pt-6 pb-20 sm:pb-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Interactive Verified Incident Phone Mockup (Citizen Image 4) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative w-[280px] sm:w-[305px]">
              {/* Subtle soft shadow */}
              <div className="absolute -inset-4 bg-neutral-900/10 rounded-[50px] blur-2xl pointer-events-none" />

              <div className="relative rounded-[42px] bg-[#14161C] p-[10px] border border-neutral-800 shadow-[0_30px_80px_rgba(15,23,42,0.22)]">
                <div className="relative rounded-[34px] overflow-hidden bg-[#0E0F13] aspect-[9/19] flex flex-col">
                  {/* Notch Bar */}
                  <div className="absolute top-0 inset-x-0 z-20 px-5 pt-2.5 flex items-center justify-between text-[10px] font-semibold text-white">
                    <span>9:41</span>
                    <div className="w-24 h-4 bg-black rounded-full mx-auto" />
                    <span className="inline-block w-3 h-2 border border-white/80 rounded-[2px] relative">
                      <span className="absolute inset-0.5 bg-white rounded-[1px]" />
                    </span>
                  </div>

                  {/* Scene Image */}
                  <div className="relative flex-1 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeStage.id}
                        src={activeStage.image}
                        alt={activeStage.title[lang]}
                        initial={{ opacity: 0.4, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.45 }}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/90" />

                    {/* Top VERIFIED Green Pill + Controls (Citizen Image 4) */}
                    <div className="relative z-10 pt-10 px-3.5 flex items-start justify-between">
                      <div className="text-[10px] font-semibold text-white/90">
                        GPS ±12m · Live
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-[9px] font-bold tracking-wider uppercase text-white shadow">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          {activeStage.badge[lang]}
                        </span>
                        <span className="w-6 h-6 rounded-full bg-white/90 text-neutral-900 flex items-center justify-center">
                          <X className="w-3 h-3" />
                        </span>
                      </div>
                    </div>

                    {/* Right floating action buttons */}
                    <div className="absolute top-20 right-3.5 z-10 flex flex-col gap-1.5">
                      <span className="w-6 h-6 rounded-full bg-black/45 backdrop-blur text-white flex items-center justify-center">
                        <Maximize2 className="w-3 h-3" />
                      </span>
                      <span className="w-6 h-6 rounded-full bg-black/45 backdrop-blur text-white flex items-center justify-center">
                        <Share2 className="w-3 h-3" />
                      </span>
                    </div>

                    {/* Interactive Stage Thumbnails inside Phone */}
                    <div className="absolute bottom-3 inset-x-3 z-10 flex items-center justify-center gap-1.5">
                      {DISPATCH_STAGES.map((stage, idx) => (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => setStageIdx(idx)}
                          className={`relative w-10 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            idx === stageIdx
                              ? 'border-emerald-400 scale-105 shadow-lg'
                              : 'border-white/35 opacity-75 hover:opacity-100'
                          }`}
                          aria-label={stage.badge[lang]}
                        >
                          <img
                            src={stage.image}
                            alt={stage.badge[lang]}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Telemetry Card */}
                  <div className="bg-[#0B0C10] px-4 pt-3 pb-4 border-t border-white/10">
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="font-semibold text-amber-400">
                        ~240m · {activeStage.badge[lang]}
                      </span>
                      <span className="font-bold text-sky-400">
                        ETA {activeStage.eta}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-white leading-snug">
                      {activeStage.title[lang]}
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-1">
                      {activeStage.detail[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Feature Rows (Citizen Image 4) */}
          <div className="lg:col-span-6 space-y-9">
            {featureRows.map((row, idx) => {
              const Icon = row.icon;
              return (
                <motion.div
                  key={row.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className={`p-2.5 rounded-xl border ${row.bg} shrink-0 mt-0.5`}>
                    <Icon className={`w-5 h-5 ${row.color}`} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-[17px] font-semibold text-neutral-950 mb-1.5 tracking-tight">
                      {row.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {row.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="pt-2 pl-14"
            >
              <Link
                href="/emergency"
                className="inline-flex items-center text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
              >
                {copy.ctaLink}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
