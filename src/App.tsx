import { useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { BackToTopButton } from './components/BackToTopButton';
import { BottomNavDock } from './components/BottomNavDock';
import { CampusLifeSection } from './components/CampusLifeSection';
import { ContactSection } from './components/ContactSection';
import { FacultySection } from './components/FacultySection';
import { FaqSection } from './components/FaqSection';
import { FloatingEnquiryPanel } from './components/FloatingEnquiryPanel';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OpeningIntro } from './components/OpeningIntro';
import { ProgrammesSection } from './components/ProgrammesSection';
import { ResultsSection } from './components/ResultsSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [preferredStream, setPreferredStream] = useState<string>('Commerce');
  const admissionNameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToAdmissions = (stream?: 'Commerce' | 'Arts & Humanities') => {
    if (stream) {
      setPreferredStream(stream);
    }
    const admissionsEl = document.getElementById('admissions');
    if (admissionsEl) {
      admissionsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      admissionNameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171717]">
      <OpeningIntro />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-[#171717] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header onApplyClick={() => scrollToAdmissions()} />

      <main id="main-content">
        <HeroSection onEnquireClick={() => scrollToAdmissions()} />
        <AboutSection />
        <ProgrammesSection onSelectStreamEnquiry={(stream) => scrollToAdmissions(stream)} />
        <WhyChooseSection />
        <FacultySection />
        <ResultsSection />
        <CampusLifeSection />
        <FaqSection onEnquireClick={() => scrollToAdmissions()} />
        <AdmissionsSection
          preferredStream={preferredStream}
          onStreamChange={setPreferredStream}
          nameInputRef={admissionNameInputRef}
        />
        <ContactSection />
      </main>

      <Footer onSelectStreamEnquiry={(stream) => scrollToAdmissions(stream)} />
      <FloatingEnquiryPanel onOpenFullForm={(stream) => scrollToAdmissions(stream)} />
      <BottomNavDock onApplyClick={() => scrollToAdmissions()} />
      <BackToTopButton />
    </div>
  );
}
