import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  type SchoolMediaState,
  fetchSchoolMediaState,
  getDefaultSchoolMediaState,
} from '@/src/lib/schoolEventsStore';
import { Navbar } from '@/src/components/sections/Navbar';
import { Hero } from '@/src/components/sections/Hero';
import { AboutSection } from '@/src/components/sections/AboutSection';
import { LeadershipSection } from '@/src/components/sections/LeadershipSection';
import { AcademicsSection } from '@/src/components/sections/AcademicsSection';
import { WhySection } from '@/src/components/sections/WhySection';
import { AchievementsSection } from '@/src/components/sections/AchievementsSection';
import { CampusLifeSection } from '@/src/components/sections/CampusLifeSection';
import { TestimonialsSection } from '@/src/components/sections/TestimonialsSection';
import { VirtualTourSection } from '@/src/components/sections/VirtualTourSection';
import { NewsSection } from '@/src/components/sections/NewsSection';
import { AdmissionsOverviewSection } from '@/src/components/sections/AdmissionsOverviewSection';
import { ApplicationFormSection } from '@/src/components/sections/ApplicationFormSection';
import { FaqSection } from '@/src/components/sections/FaqSection';
import { GalleryMarqueeSection } from '@/src/components/sections/GalleryMarqueeSection';
import { ContactSection } from '@/src/components/sections/ContactSection';
import { Footer } from '@/src/components/sections/Footer';
import { FloatingActions } from '@/src/components/sections/FloatingActions';
import { VideoModal } from '@/src/components/ui/VideoModal';
import { LegalModal, type LegalDocType } from '@/src/components/ui/LegalModal';

export default function App() {
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [preselectedGrade, setPreselectedGrade] = useState<string | undefined>(
    undefined
  );

  const [mediaState, setMediaState] = useState<SchoolMediaState>(() =>
    getDefaultSchoolMediaState()
  );

  useEffect(() => {
    let mounted = true;
    fetchSchoolMediaState().then((loaded) => {
      if (mounted) setMediaState(loaded);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6FAF8] text-[#0F1B2D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0A2A6B] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero onOpenTour={() => setTourModalOpen(true)} />
          <AboutSection />
          <LeadershipSection />
          <AcademicsSection
            onSelectGradeForApply={(grade) => setPreselectedGrade(grade)}
          />
          <WhySection />
          <AchievementsSection />
          <CampusLifeSection />
          <TestimonialsSection />
          <VirtualTourSection onOpenTour={() => setTourModalOpen(true)} />
          <NewsSection
            events={mediaState.events}
            keyDates={mediaState.keyDates}
          />
          <AdmissionsOverviewSection />
          <ApplicationFormSection preselectedGrade={preselectedGrade} />
          <FaqSection />
          <GalleryMarqueeSection gallery={mediaState.gallery} />
          <ContactSection onOpenTour={() => setTourModalOpen(true)} />
        </main>

        <Footer onOpenLegal={(doc) => setLegalDoc(doc)} />
        <FloatingActions />

        <VideoModal
          isOpen={tourModalOpen}
          onClose={() => setTourModalOpen(false)}
        />
        <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}
