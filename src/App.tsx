/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DemoModal, PrivacyModal } from './components/Modals';
import {
  AboutSection,
  ContactSection,
  FaqSection,
  FloatingWhatsAppButton,
  Footer,
  ProcessSection,
  ServicesSection,
  WorkSection,
} from './components/Sections';
import { DemoProjectId, SectionId, ServiceOption } from './data/mavgrowData';

const SPY_SECTIONS: SectionId[] = [
  'top',
  'services',
  'process',
  'work',
  'about',
  'faq',
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('mavgrow-theme');
        if (saved === 'light' || saved === 'dark') return saved;
      } catch {
        // ignore storage errors
      }
    }
    return 'dark';
  });
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [selectedService, setSelectedService] = useState<ServiceOption>(
    'Complete Growth Package'
  );
  const [highlightedServiceId, setHighlightedServiceId] = useState<string | null>(null);
  const [activeDemoProject, setActiveDemoProject] = useState<DemoProjectId | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Sync Tailwind v4 .dark class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('mavgrow-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Scroll-spy for floating nav dock
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id') as SectionId | null;
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    SPY_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll reveal animation observer
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  const handleSelectService = useCallback((service: ServiceOption) => {
    setSelectedService(service);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleGoToServiceCard = useCallback((cardId: string) => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setHighlightedServiceId(null);
    window.setTimeout(() => {
      setHighlightedServiceId(cardId);
    }, 60);
    window.setTimeout(() => {
      setHighlightedServiceId((current) => (current === cardId ? null : current));
    }, 2800);
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-slate-900 dark:bg-navy-950 dark:text-slate-50 transition-colors duration-200">
      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSelectService={handleSelectService}
        onGoToServiceCard={handleGoToServiceCard}
        onOpenDemoModal={setActiveDemoProject}
      />

      <main>
        <Hero />
        <ServicesSection
          highlightedServiceId={highlightedServiceId}
          onSelectService={handleSelectService}
        />
        <ProcessSection />
        <WorkSection onOpenDemoModal={setActiveDemoProject} />
        <AboutSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
      </main>

      <Footer onOpenPrivacyModal={() => setPrivacyOpen(true)} />
      <FloatingWhatsAppButton />

      <DemoModal
        projectId={activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
        onEnquireWebsite={handleSelectService}
      />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
