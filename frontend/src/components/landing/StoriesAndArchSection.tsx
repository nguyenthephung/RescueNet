'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useLanguageRedux } from '@/hooks';
import { LANDING_COPY, STORY_ITEMS, type LandingLang, type StoryItem } from './landingData';

export function StoriesAndArchSection() {
  const { language } = useLanguageRedux();
  const lang: LandingLang = language === 'vi' ? 'vi' : 'en';
  const copy = LANDING_COPY[lang].stories;

  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);

  return (
    <section id="stories" className="relative bg-white text-neutral-900 pt-36 sm:pt-44 lg:pt-48 overflow-hidden">
      {/* Real Stories Header */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-[11px] font-bold tracking-[0.22em] uppercase text-neutral-400 mb-3"
        >
          {copy.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.025em] text-neutral-900 mb-12"
        >
          {copy.title}
        </motion.h2>

        {/* 5 Circular Story Thumbnails (Exact Citizen Image 2 Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-5 max-w-4xl mx-auto mb-12">
          {STORY_ITEMS.map((story, idx) => {
            const isSelected = selectedStory?.id === story.id;
            return (
              <motion.button
                key={story.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedStory(isSelected ? null : story)}
                className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
              >
                <div
                  className={`relative w-24 h-24 sm:w-26 sm:h-26 rounded-full p-[3px] bg-gradient-to-tr ${story.ringColor} transition-transform duration-300 group-hover:scale-105 ${
                    isSelected ? 'ring-4 ring-neutral-900/15 scale-105' : ''
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-neutral-100 border-2 border-white">
                    <img
                      src={story.image}
                      alt={story.shortLabel[lang]}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
                <span className="mt-3 text-xs sm:text-[13px] font-medium text-neutral-600 group-hover:text-neutral-900 leading-snug max-w-[130px] transition-colors">
                  {story.shortLabel[lang]}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Story Preview Drawer when user clicks any circle */}
        <AnimatePresence>
          {selectedStory && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl mx-auto mb-12 text-left bg-neutral-50 border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-900 text-white text-[10px] font-bold tracking-wider uppercase mb-2">
                    {selectedStory.priority[lang]}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900">
                    {selectedStory.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStory(null)}
                  className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-500 transition-colors cursor-pointer"
                  aria-label={copy.closePreview}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-neutral-600 leading-relaxed mt-2 mb-4">
                {selectedStory.summary[lang]}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-200">
                <div className="flex items-center gap-4 text-xs text-neutral-500 font-medium">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    {selectedStory.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    ETA {selectedStory.eta}
                  </span>
                </div>
                <Link
                  href="/emergency"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  {copy.trySos}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Signature Citizen Curved Night-Skyline Dome */}
      <div className="relative mt-6 sm:mt-10 pt-4">
        <div className="relative w-[150%] -ml-[25%] sm:w-[130%] sm:-ml-[15%] rounded-t-[100%] overflow-hidden bg-[#090D16] pt-24 sm:pt-32 lg:pt-40 pb-20 sm:pb-28">
          {/* Background Skyline Photo */}
          <motion.div
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src="/images/landing/skyline.webp"
              alt="RescueNet Night City Skyline"
              className="w-full h-full object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/45 via-[#070B14]/35 to-[#090A0D]" />
          </motion.div>

          {/* Centered Bold Headline inside Arch */}
          <div className="relative z-10 w-screen max-w-2xl mx-auto px-6 sm:px-8 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.025em] leading-[1.15] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]"
            >
              {copy.archTitleLine1}
              <br />
              {copy.archTitleLine2}
            </motion.h2>
          </div>
        </div>
      </div>
    </section>
  );
}
