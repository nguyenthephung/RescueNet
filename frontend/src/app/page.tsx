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
