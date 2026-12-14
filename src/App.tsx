import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useState } from 'react';
import { AboutAndBrandSection } from './components/AboutAndBrandSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesAndPricingSection } from './components/ServicesAndPricingSection';
import type { ScopeConfig, ServiceCode } from './types/studio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [scope, setScope] = useState<ScopeConfig>({
    serviceCategory: 'web',
    complexity: 'custom',
    needsDatabaseOrAuth: false,
    maintenanceRequested: false,
  });

  const [prefillService, setPrefillService] = useState<ServiceCode>('web');
  const [prefillTimeline, setPrefillTimeline] = useState<string>('2–3 weeks');
  const [prefillBrief, setPrefillBrief] = useState<string>('');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: 0 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((section) => {
        gsap.from(section, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  const handleApplyScopeToContact = (
    service: ServiceCode,
    timeline: string,
    brief: string
  ) => {
    setPrefillService(service);
    setPrefillTimeline(timeline);
    setPrefillBrief(brief);
  };

  return (
    <ErrorBoundary>
      <CustomCursor />
      <div className="min-h-screen bg-white text-[#111215] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutAndBrandSection />
          <ServicesAndPricingSection
            scope={scope}
            onChangeScope={setScope}
            onApplyScopeToContact={handleApplyScopeToContact}
          />
          <PortfolioSection />
          <ContactSection
            prefillService={prefillService}
            prefillTimeline={prefillTimeline}
            prefillMaintenance={scope.maintenanceRequested}
            prefillBrief={prefillBrief}
          />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
