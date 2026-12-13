import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  gsap,
  SplitText,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import { ArchitecturalMonogram } from '../motion/ArchitecturalMonogram.tsx';
import { MagneticButton } from '../motion/MagneticButton.tsx';
import { DotGrid, ShinyText } from '../reactbits/index.ts';

export type IntroPhase = 'intro' | 'revealing' | 'ready';

interface HeroSectionProps {
  onJoinWaitlist: () => void;
  onExplore: () => void;
  introPhase?: IntroPhase;
}

export function HeroSection({
  onJoinWaitlist,
  onExplore,
  introPhase = 'ready',
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const monogramWrapRef = useRef<HTMLDivElement>(null);
  const heroInnerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const revealCtxRef = useRef<gsap.Context | null>(null);
  const hasPlayedRevealRef = useRef(false);

  // Scroll-linked hero transformation on exit (persistent across intro phases)
  useGSAP(
    () => {
      registerGsapPlugins();
      const reduced = prefersReducedMotion();

      if (!reduced && sectionRef.current) {
        if (heroInnerRef.current) {
          gsap.to(heroInnerRef.current, {
            y: -48,
            opacity: 0.18,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.65,
            },
          });
        }

        if (monogramWrapRef.current) {
          gsap.to(monogramWrapRef.current, {
            y: -36,
            scale: 1.07,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.75,
            },
          });
        }
      }
    },
    { scope: sectionRef },
  );

  // Clean up Phase 4 reveal context only on unmount so transitioning revealing -> ready never truncates tweens
  useEffect(() => {
    return () => {
      revealCtxRef.current?.revert();
    };
  }, []);

  // Coordinated Phase 4 hero & monogram reveal
  useEffect(() => {
    registerGsapPlugins();
    const targets = [
      monogramWrapRef.current,
      wordmarkRef.current,
      eyebrowRef.current,
      headlineRef.current,
      copyRef.current,
      ctaRef.current,
      scrollHintRef.current,
    ].filter((el): el is NonNullable<typeof el> => el !== null);

    if (introPhase === 'intro') {
      gsap.set(targets, { opacity: 0 });
      return;
    }

    if (hasPlayedRevealRef.current) return;
    hasPlayedRevealRef.current = true;

    const reduced = prefersReducedMotion();
    const autostart =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('autostart') === '1';

    if (autostart || introPhase === 'ready') {
      gsap.set(targets, { opacity: 1, clearProps: 'transform,filter' });
      return;
    }

    revealCtxRef.current = gsap.context(() => {
      if (reduced) {
        gsap.to(targets, {
          opacity: 1,
          duration: 0.28,
          ease: 'power2.out',
          clearProps: 'transform,filter',
        });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      if (monogramWrapRef.current) {
        gsap.set(monogramWrapRef.current, { opacity: 1 });
      }

      if (wordmarkRef.current) {
        tl.fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.04,
        );
      }

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.1,
        );
      }

      if (headlineRef.current) {
        gsap.set(headlineRef.current, { opacity: 1 });
        const split = new SplitText(headlineRef.current, {
          type: 'lines,words',
          mask: 'lines',
        });
        tl.from(
          split.words,
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.82,
            stagger: 0.04,
            ease: 'power4.out',
          },
          0.14,
        );
      }

      if (copyRef.current) {
        tl.fromTo(
          copyRef.current,
          { opacity: 0, filter: 'blur(6px)', y: 14 },
          { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.7, clearProps: 'filter' },
          0.32,
        );
      }

      if (ctaRef.current) {
        gsap.set(ctaRef.current, { opacity: 1 });
        tl.fromTo(
          ctaRef.current.children,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
          0.42,
        );
      }

      if (scrollHintRef.current) {
        tl.fromTo(
          scrollHintRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.45 },
          0.54,
        );
      }
    }, sectionRef);
  }, [introPhase]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (introPhase !== 'ready') return;
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    sectionRef.current.style.setProperty('--hero-spot-x', `${e.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--hero-spot-y', `${e.clientY - rect.top}px`);

    if (monogramWrapRef.current) {
      gsap.to(monogramWrapRef.current, {
        x: normX * -28,
        y: normY * -20,
        duration: 0.9,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      data-nav-theme="dark"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] bg-[#0A0A0A] text-white overflow-hidden flex flex-col justify-between dark-surface"
    >
      {/* Subtle monochrome lighting, interactive cursor glow, DotGrid & architectural grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(66% 58% at 72% 38%, rgba(255, 255, 255, 0.068) 0%, rgba(23, 23, 23, 0.25) 48%, rgba(10, 10, 10, 0) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0"
        style={{
          background:
            'radial-gradient(560px circle at var(--hero-spot-x, 72%) var(--hero-spot-y, 38%), rgba(255, 255, 255, 0.045), transparent 65%)',
        }}
      />
      <DotGrid className="absolute inset-0 opacity-60" tone="dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grain opacity-35"
      />

      {/* Oversized architectural M form with scroll perspective */}
      <div
        id="hero-monogram-target"
        ref={monogramWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-[22%] sm:-right-[10%] lg:-right-[6%] -bottom-[10%] w-[125vw] sm:w-[88vw] lg:w-[68vw] max-w-[1040px]"
      >
        <ArchitecturalMonogram className="w-full h-auto" opacity={0.15} />
      </div>

      {/* Top spacer for fixed navbar */}
      <div className="h-16 shrink-0" />

      {/* Hero Core Content */}
      <div
        ref={heroInnerRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 pt-10 pb-16 sm:py-20"
      >
        <div className="max-w-4xl">
          <div ref={wordmarkRef} className="mb-8 sm:mb-10 flex flex-wrap items-center gap-x-4 gap-y-2">
            <img
              src="/brand/mergin-logo-white.webp"
              alt="MERGIN"
              width={480}
              height={102}
              className="h-6 sm:h-7 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="hidden sm:inline-block h-4 w-px bg-white/20" aria-hidden="true" />
            <ShinyText
              text="Merge. Manage. Margin."
              variant="dark"
              className="text-[11px] tracking-[0.16em] uppercase font-medium"
            />
          </div>

          <p
            ref={eyebrowRef}
            className="text-[11px] sm:text-[12px] tracking-[0.16em] uppercase text-[#929292] font-medium mb-5"
          >
            A FINANCIAL WORKSPACE FOR SMALL BUSINESSES
          </p>

          <h1
            ref={headlineRef}
            className="text-[40px] leading-[1.06] sm:text-[58px] lg:text-[76px] lg:leading-[1.03] font-semibold tracking-[-0.035em] text-white text-balance mb-7"
          >
            Your business finances.
            <br />
            Without the noise.
          </h1>

          <p
            ref={copyRef}
            className="text-[16px] sm:text-[19px] leading-[1.6] text-[#B5B5B5] max-w-2xl mb-10 font-normal"
          >
            Invoices, payments, expenses, cash flow and financial intelligence — brought together in
            one clear workspace.
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
            <MagneticButton variant="primary-light" onClick={onJoinWaitlist}>
              <span>Join the waitlist</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton variant="glass-dark" onClick={onExplore}>
              <span>Explore Mergin</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollHintRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 pb-8 flex items-center justify-between border-t border-white/10 pt-5"
      >
        <button
          type="button"
          onClick={onExplore}
          className="inline-flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-[#929292] hover:text-white transition-colors cursor-pointer"
        >
          <span className="inline-block w-4 h-px bg-current" aria-hidden="true" />
          SCROLL TO EXPLORE
        </button>

        <span className="hidden sm:inline text-[12px] text-[#686868]">
          Finance, without the noise.
        </span>
      </div>
    </section>
  );
}
