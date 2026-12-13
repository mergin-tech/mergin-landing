import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from './animations/gsapConfig.ts';
import { FooterSection } from './components/footer/FooterSection.tsx';
import { HeroSection, type IntroPhase } from './components/hero/HeroSection.tsx';
import { MerginIntro } from './components/motion/MerginIntro.tsx';
import { Navbar } from './components/navigation/Navbar.tsx';
import { ProductShowcaseSection } from './components/product-showcase/ProductShowcaseSection.tsx';
import { ApproachSection } from './components/sections/ApproachSection.tsx';
import { BrandStatementSection } from './components/sections/BrandStatementSection.tsx';
import { CashFlowSection } from './components/sections/CashFlowSection.tsx';
import { CopilotSection } from './components/sections/CopilotSection.tsx';
import { FaqSection } from './components/sections/FaqSection.tsx';
import { FinancialVisibilitySection } from './components/sections/FinancialVisibilitySection.tsx';
import { HowItWorksSection } from './components/sections/HowItWorksSection.tsx';
import { InvoicingSection } from './components/sections/InvoicingSection.tsx';
import { SentinelSection } from './components/sections/SentinelSection.tsx';
import { WaitlistSection } from './components/waitlist/WaitlistSection.tsx';
import { scrollToSection, useLenisGsap } from './hooks/useLenisGsap.ts';

export default function App() {
  const lenisRef = useLenisGsap();
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() => {
    if (typeof window !== 'undefined') {
      if (new URLSearchParams(window.location.search).get('autostart') === '1') {
        return 'ready';
      }
      // Repeat visits in the same tab skip the 2.6s intro animation.
      try {
        if (sessionStorage.getItem('mergin-intro-seen') === '1') return 'ready';
      } catch {
        /* storage blocked: show the intro */
      }
    }
    return 'intro';
  });

  useEffect(() => {
    if (introPhase === 'intro') {
      window.scrollTo(0, 0);
      document.documentElement.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(rafId);
    }

    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [introPhase, lenisRef]);

  const handleIntroReveal = useCallback(() => {
    setIntroPhase((prev) => (prev === 'intro' ? 'revealing' : prev));
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem('mergin-intro-seen', '1');
    } catch {
      /* storage blocked: intro will replay */
    }
    setIntroPhase('ready');
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      scrollToSection(lenisRef.current, sectionId);
    },
    [lenisRef],
  );

  return (
    <div
      data-intro-phase={introPhase}
      className="min-h-screen bg-white text-[#0A0A0A] antialiased"
    >
      {introPhase !== 'ready' && (
        <MerginIntro
          onReveal={handleIntroReveal}
          onComplete={handleIntroComplete}
        />
      )}

      <Navbar
        onNavigate={handleNavigate}
        introVisible={introPhase !== 'intro'}
      />

      <main>
        <HeroSection
          onJoinWaitlist={() => handleNavigate('waitlist')}
          onExplore={() => handleNavigate('statement')}
          introPhase={introPhase}
        />
        <BrandStatementSection />
        <ProductShowcaseSection />
        <InvoicingSection />
        <FinancialVisibilitySection />
        <CashFlowSection />
        <SentinelSection />
        <CopilotSection />
        <HowItWorksSection />
        <ApproachSection />
        <WaitlistSection />
        <FaqSection />
      </main>

      <FooterSection onNavigate={handleNavigate} />
    </div>
  );
}
