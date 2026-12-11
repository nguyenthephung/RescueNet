'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, UserPlus, Eye, Share2, Maximize2, X, Heart, Shield, Radio } from 'lucide-react';
import { useLanguageRedux } from '@/hooks';
import { LANDING_COPY, STORY_ITEMS, type LandingLang } from './landingData';

const FLOATING_PARTICLES = [
  { id: 1, icon: 'heart', delay: 0, x: -6 },
  { id: 2, icon: 'shield', delay: 0.9, x: 8 },
  { id: 3, icon: 'heart', delay: 1.7, x: -12 },
  { id: 4, icon: 'radio', delay: 2.4, x: 4 },
];

export function HeroSection() {
  const { language } = useLanguageRedux();
  const lang: LandingLang = language === 'vi' ? 'vi' : 'en';
  const copy = LANDING_COPY[lang].hero;

  const [activeIncidentIdx, setActiveIncidentIdx] = useState(0);
  const activeIncident = STORY_ITEMS[activeIncidentIdx];

  // Auto-cycle live feed inside hero phone subtly unless hovered
  const [isPaused, setIsPaused] = useState(false);
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIncidentIdx((prev) => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="relative bg-[#090A0D] text-white pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-visible">
      {/* Citizen-style Dark Urban Street Map Grid Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Diagonal City Street SVG Grid */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.22]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <g transform="rotate(-11 720 450)">
            {/* Horizontal avenues */}
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="-200"
                y1={i * 80 - 60}
                x2="1700"
                y2={i * 80 - 60}
                stroke="#2A2F3A"
                strokeWidth={i % 3 === 0 ? '2.2' : '1'}
              />
            ))}
            {/* Vertical cross-streets */}
            {Array.from({ length: 18 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 110 - 100}
                y1="-200"
                x2={i * 110 - 100}
                y2="1150"
                stroke="#232832"
                strokeWidth={i % 4 === 0 ? '2' : '1'}
              />
            ))}
            {/* Diagonal boulevard */}
            <line x1="-100" y1="680" x2="1550" y2="120" stroke="#303746" strokeWidth="3" />
          </g>

          {/* Subtle District Watermark Labels (matching SOHO / MOTT ST / DELANCEY vibe) */}
          <text x="150" y="130" fill="#1F242D" fontSize="54" fontWeight="800" letterSpacing="8" transform="rotate(-11 150 130)">
            QUẬN 1
          </text>
          <text x="530" y="155" fill="#1D222B" fontSize="34" fontWeight="700" letterSpacing="6" transform="rotate(79 530 155)">
            LÊ LỢI
          </text>
          <text x="205" y="615" fill="#1B2028" fontSize="48" fontWeight="800" letterSpacing="7" transform="rotate(-9 205 615)">
            BẾN THÀNH
          </text>
          <text x="805" y="545" fill="#1E232D" fontSize="40" fontWeight="800" letterSpacing="6" transform="rotate(14 805 545)">
            HOÀN KIẾM
          </text>
        </svg>

        {/* Ambient Radar Glows */}
        <motion.div
          animate={{ opacity: [0.22, 0.42, 0.22], scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[18%] top-[28%] w-72 h-72 rounded-full bg-[#2563EB]/20 blur-[100px]"
        />
        <motion.div
          animate={{ opacity: [0.15, 0.3, 0.15], scale: [1, 1.12, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute left-[46%] bottom-[12%] w-64 h-64 rounded-full bg-rose-600/20 blur-[100px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0D]/40 via-transparent to-[#090A0D]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pr-6"
          >
            <h1 className="text-[40px] sm:text-[52px] lg:text-[56px] font-medium tracking-[-0.03em] leading-[1.08] text-white mb-6">
              {copy.headlineLine1}
              <br />
              {copy.headlineLine2}
            </h1>

            <p className="text-base sm:text-[17px] text-neutral-400 leading-relaxed max-w-md mb-10">
              {copy.subtitle}
            </p>

            {/* Eyebrow + Citizen-style Twin Dark Action Buttons */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 mb-3.5">
                {copy.eyebrow}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/emergency"
                  className="group inline-flex items-center gap-3 px-5 py-3 rounded-md bg-white/[0.03] hover:bg-rose-600/15 border border-white/20 hover:border-rose-500/60 transition-all duration-200"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
                  </span>
                  <span className="text-left">
                    <span className="block text-[9px] font-bold tracking-[0.16em] uppercase text-neutral-400 group-hover:text-rose-300">
                      {copy.primaryBtnLabel}
                    </span>
                    <span className="block text-xs font-bold tracking-[0.12em] uppercase text-white">
                      {copy.primaryBtnTitle}
                    </span>
                  </span>
                </Link>

                <Link
                  href="/auth/register"
                  className="group inline-flex items-center gap-3 px-5 py-3 rounded-md bg-white/[0.03] hover:bg-white/[0.08] border border-white/20 hover:border-white/40 transition-all duration-200"
                >
                  <UserPlus className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
                  <span className="text-left">
                    <span className="block text-[9px] font-bold tracking-[0.16em] uppercase text-neutral-400">
                      {copy.secondaryBtnLabel}
                    </span>
                    <span className="block text-xs font-bold tracking-[0.12em] uppercase text-white">
                      {copy.secondaryBtnTitle}
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Overlapping Floating iPhone Mockup (Signature Citizen Overlap) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative w-[290px] sm:w-[318px] -mb-24 sm:-mb-32 lg:-mb-40 z-30"
            >
              {/* Soft outer glow behind phone */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-[#2563EB]/20 via-transparent to-rose-500/15 rounded-[56px] blur-2xl pointer-events-none" />

              {/* iPhone Bezel */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative rounded-[42px] bg-[#121318] p-[10px] border border-white/15 shadow-[0_35px_90px_rgba(0,0,0,0.75)]"
              >
                {/* Screen Container */}
                <div className="relative rounded-[34px] overflow-hidden bg-[#0E0F13] aspect-[9/19] flex flex-col">
                  {/* Top Notch & Status Bar */}
                  <div className="absolute top-0 inset-x-0 z-20 px-5 pt-2.5 flex items-center justify-between text-[10px] font-semibold text-white/90">
                    <span>9:41</span>
                    <div className="w-24 h-4 bg-black rounded-full mx-auto" />
                    <div className="flex items-center gap-1">
                      <span className="inline-block w-3 h-2 border border-white/80 rounded-[2px] relative">
                        <span className="absolute inset-0.5 bg-white rounded-[1px]" />
                      </span>
                    </div>
                  </div>

                  {/* Live Video/Incident Feed Area */}
                  <div className="relative flex-1 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeIncident.id}
                        src={activeIncident.image}
                        alt={activeIncident.title[lang]}
                        initial={{ opacity: 0.35, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.6 }}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Dark editorial scrim */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/85" />

                    {/* Top Feed Overlay (Citizen style) */}
                    <div className="relative z-10 pt-10 px-3.5 flex items-start justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-white/95 drop-shadow">
                        <Eye className="w-3.5 h-3.5 text-white" />
                        <span>{copy.phoneViews}</span>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <span className="w-6 h-6 rounded-full bg-white/90 text-neutral-900 flex items-center justify-center shadow">
                          <X className="w-3 h-3" />
                        </span>
                        <span className="w-6 h-6 rounded-full bg-black/45 backdrop-blur text-white flex items-center justify-center">
                          <Maximize2 className="w-3 h-3" />
                        </span>
                        <span className="w-6 h-6 rounded-full bg-black/45 backdrop-blur text-white flex items-center justify-center">
                          <Share2 className="w-3 h-3" />
                        </span>
                      </div>
                    </div>

                    {/* Floating Live Reaction Particles (Bottom-right inside video) */}
                    <div className="absolute bottom-14 right-4 z-10 w-10 h-32 pointer-events-none">
                      {FLOATING_PARTICLES.map((p) => (
                        <motion.div
                          key={p.id}
                          initial={{ opacity: 0, y: 20, x: 0, scale: 0.7 }}
                          animate={{
                            opacity: [0, 0.95, 0.7, 0],
                            y: [20, -24, -68, -105],
                            x: [0, p.x, -p.x * 0.6, p.x],
                            scale: [0.7, 1, 0.95, 0.8],
                          }}
                          transition={{
                            duration: 3.2,
                            delay: p.delay,
                            repeat: Infinity,
                            ease: 'easeOut',
                          }}
                          className="absolute bottom-0 right-1"
                        >
                          {p.icon === 'heart' && (
                            <Heart className="w-4 h-4 text-rose-400 fill-rose-500 drop-shadow" />
                          )}
                          {p.icon === 'shield' && (
                            <Shield className="w-4 h-4 text-sky-400 fill-sky-500/60 drop-shadow" />
                          )}
                          {p.icon === 'radio' && (
                            <Radio className="w-4 h-4 text-amber-400 drop-shadow" />
                          )}
                        </motion.div>
                      ))}
                    </div>

                    {/* Live Pill + Interactive Incident Thumbnails Strip */}
                    <div className="absolute bottom-3 inset-x-3 z-10">
                      <div className="flex justify-center mb-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600 text-[9px] font-bold tracking-wider text-white shadow">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          {copy.phoneLive} · #RescueNet
                        </span>
                      </div>

                      <div className="flex items-center justify-center gap-1.5">
                        {STORY_ITEMS.slice(0, 4).map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveIncidentIdx(idx)}
                            className={`relative w-9 h-9 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                              idx === activeIncidentIdx
                                ? 'border-emerald-400 scale-105 shadow-md'
                                : 'border-white/30 opacity-75 hover:opacity-100'
                            }`}
                            aria-label={item.shortLabel[lang]}
                          >
                            <img
                              src={item.image}
                              alt={item.shortLabel[lang]}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Dark Incident Sheet (Citizen Phone Bottom Bar) */}
                  <div className="bg-[#0B0C10] px-4 pt-3 pb-4 border-t border-white/10">
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="font-semibold text-amber-400">
                        {copy.phoneDistance}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold">
                        {activeIncident.priority[lang]}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-white leading-snug truncate">
                      {activeIncident.title[lang]}
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-0.5 truncate">
                      {activeIncident.location}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] font-semibold text-neutral-400">
                      <span className="inline-flex items-center gap-1 text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {copy.phoneActionStatus}
                      </span>
                      <span>ETA {activeIncident.eta}</span>
                      <Link
                        href="/emergency"
                        className="inline-flex items-center gap-1 text-white hover:text-sky-400 transition-colors"
                      >
                        <ShieldAlert className="w-3 h-3" />
                        {copy.phoneActionShare}
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
