import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { InquiryModal } from '../components/InquiryModal';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ToolsSection } from '../components/sections/ToolsSection';
import { WorkSection } from '../components/sections/WorkSection';

export function HomePage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('');
  const location = useLocation();

  useEffect(() => {
    document.title = 'Shivam Jain — Video Editor, Image Editor & Creative Designer';
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openInquiry = (topic = '') => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  };

  return (
    <main className="relative z-10 flex flex-col gap-6 pb-4 sm:gap-7">
      {/* Row 1 — Hero Slide */}
      <HeroSection
        onExploreWork={() => scrollTo('work')}
        onContactClick={() => scrollTo('contact')}
      />

      {/* Row 2 — 2-Column Bento Deck directly mirroring reference About Me + My Skills row */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[1.03fr_1fr] lg:gap-7 lg:px-8">
        <AboutSection />
        <ToolsSection />
      </div>

      {/* Row 3 — Services Slide */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ServicesSection onInquireService={(title) => openInquiry(title)} />
      </div>

      {/* Row 4 — My Work Gallery Slide */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <WorkSection />
      </div>

      {/* Row 5 — Let's Work Together! Contact Slide */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ContactSection onOpenInquiry={() => openInquiry('')} />
      </div>

      <InquiryModal
        open={inquiryOpen}
        initialSubject={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />
    </main>
  );
}
