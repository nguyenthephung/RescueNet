'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/store';
import { loadLanguageFromStorage } from '@/store/slices/languageSlice';
import {
  LandingNavbar,
  HeroSection,
  StoriesAndArchSection,
  NotificationsAndFeaturesSection,
  LiveTrackingDomeSection,
  MissionDomeSection,
  LandingFooter,
} from '@/components/landing';

export default function HomePage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadLanguageFromStorage());

    // Prevent white rubber-band flash on dark landing canvas
    const prevHtmlBg = document.documentElement.style.backgroundColor;
    const prevBodyBg = document.body.style.backgroundColor;
    document.documentElement.style.backgroundColor = '#090A0D';
    document.body.style.backgroundColor = '#090A0D';

    return () => {
      document.documentElement.style.backgroundColor = prevHtmlBg;
      document.body.style.backgroundColor = prevBodyBg;
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#090A0D] text-white selection:bg-blue-600 selection:text-white overflow-x-hidden">
      <LandingNavbar />
      <main>
        <HeroSection />
        <StoriesAndArchSection />
        <NotificationsAndFeaturesSection />
        <LiveTrackingDomeSection />
        <MissionDomeSection />
      </main>
      <LandingFooter />
    </div>
  );
}
