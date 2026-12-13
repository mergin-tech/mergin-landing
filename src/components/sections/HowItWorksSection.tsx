import { useRef, useState } from 'react';
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import {
  AnimatedContent,
  BlurText,
  GlareHover,
  SpotlightCard,
} from '../reactbits/index.ts';

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  screenLabel: string;
  screenTitle: string;
  screenshot: string;
  detailLine: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Bring things together.',
    description:
      'Manage your invoices, transactions, expenses and financial activity in one workspace.',
    screenLabel: 'Step 01 · Unified Ledger & Invoicing',
    screenTitle: 'Invoices & settled records in one structured system',
    screenshot: '/screenshots/invoices.webp',
    detailLine: 'Integer-cent invoices · Server-verified settlement · Searchable ledger',
  },
  {
    number: '02',
    title: 'Understand what is happening.',
    description:
      'Explore financial summaries, spending patterns, budgets and cash-flow scenarios.',
    screenLabel: 'Step 02 · Visibility & Liquidity Scenarios',
    screenTitle: 'Real balances alongside 7-day & 30-day cash-flow projections',
    screenshot: '/screenshots/cash-flow.webp',
    detailLine: 'Baseline vs Conservative (+10%) · Receivables separated cleanly',
  },
  {
    number: '03',
    title: 'Make informed decisions.',
    description:
      'Review recurring charges, inspect supporting evidence and ask the Finance Copilot questions about your numbers.',
    screenLabel: 'Step 03 · Sentinel & Grounded Copilot',
    screenTitle: 'Evidence-backed reasoning without guesswork or silent mutations',
    screenshot: '/screenshots/copilot.webp',
    detailLine: 'Deterministic TypeScript calculations · Full source row citations',
  },
];

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const beamFillRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const manualSelectRef = useRef(false);

  const activeStep = WORKFLOW_STEPS[activeIndex] ?? WORKFLOW_STEPS[0];

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const wrap = trackWrapRef.current;
      const beam = beamFillRef.current;

      if (wrap && beam) {
        gsap.fromTo(
          beam,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 62%',
              end: 'bottom 58%',
              scrub: 0.45,
            },
          },
        );
      }

      stepRefs.current.forEach((stepEl, idx) => {
        if (!stepEl) return;
        ScrollTrigger.create({
          trigger: stepEl,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => {
            if (!manualSelectRef.current) setActiveIndex(idx);
          },
          onEnterBack: () => {
            if (!manualSelectRef.current) setActiveIndex(idx);
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const handleSelectStep = (idx: number) => {
    manualSelectRef.current = true;
    setActiveIndex(idx);
    window.setTimeout(() => {
      manualSelectRef.current = false;
    }, 900);
  };

  return (
    <section
      id="how-it-works"
      data-nav-id="how-it-works"
      data-nav-theme="light"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F6F6F6] text-[#0A0A0A] py-20 sm:py-28 lg:py-32 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <AnimatedContent className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-4">
            08 · How Mergin Works
          </p>
          <h2 className="text-[32px] leading-[1.12] sm:text-[42px] lg:text-[48px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance">
            Clarity, built into the workflow.
          </h2>
        </AnimatedContent>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Vertical Tracing Beam + Interactive Steps */}
          <div ref={trackWrapRef} className="lg:col-span-6 relative pl-7 sm:pl-9 space-y-6">
            {/* Vertical Monochrome Tracing Beam */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-3 top-4 bottom-4 w-[1.5px] bg-[#E6E6E6]"
            >
              <div
                ref={beamFillRef}
                className="w-full h-full bg-[#0A0A0A] origin-top"
              />
            </div>

            {WORKFLOW_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-pressed={isActive}
                  className="relative w-full text-left block cursor-pointer group"
                >
                  {/* Tracing Beam Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[31px] top-8 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? 'bg-[#0A0A0A] border-[#0A0A0A] scale-110 shadow-[0_0_0_4px_rgba(10,10,10,0.08)]'
                        : 'bg-white border-[#929292] group-hover:border-[#0A0A0A]'
                    }`}
                  />

                  <SpotlightCard
                    variant="light"
                    className={`rounded-[16px] border p-6 sm:p-7 transition-all duration-300 ${
                      isActive
                        ? 'border-[#0A0A0A] bg-white shadow-[0_22px_48px_-24px_rgba(10,10,10,0.16)]'
                        : 'border-[#E6E6E6] bg-white/70 hover:bg-white hover:border-[#0A0A0A]/30'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`text-[30px] sm:text-[36px] font-semibold tracking-[-0.03em] tabular-nums transition-colors ${
                            isActive ? 'text-[#0A0A0A]' : 'text-[#929292]'
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`text-[11px] uppercase tracking-[0.12em] font-medium transition-colors ${
                            isActive ? 'text-[#0A0A0A]' : 'text-[#929292]'
                          }`}
                        >
                          {isActive ? 'Active stage' : 'Select stage'}
                        </span>
                      </div>

                      <h3 className="text-[21px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                        {step.title}
                      </h3>

                      <BlurText
                        text={step.description}
                        className="text-[15px] leading-[1.65] text-[#686868]"
                        animateBy="block"
                      />

                      <p className="pt-2 text-[12px] text-[#686868] border-t border-[#EFEFEF]">
                        {step.detailLine}
                      </p>
                    </div>
                  </SpotlightCard>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Crossfading Product Context Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <GlareHover tone="dark">
              <div className="rounded-[18px] border border-[#E6E6E6] bg-white overflow-hidden shadow-[0_28px_64px_-24px_rgba(10,10,10,0.14)]">
                <div className="px-5 py-3.5 border-b border-[#E6E6E6] bg-[#FAFAFA] flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-[#686868]">
                    {activeStep.screenLabel}
                  </span>
                  <span className="text-[11px] text-[#929292] tabular-nums">
                    Stage {activeStep.number} of 03
                  </span>
                </div>

                <div className="relative bg-[#F6F6F6] overflow-hidden aspect-[16/10]">
                  {WORKFLOW_STEPS.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={step.number}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'opacity-100 scale-100 z-10'
                            : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
                        }`}
                      >
                        <img
                          src={step.screenshot}
                          alt={`MERGIN workflow step ${step.number} — ${step.title}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full block object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="px-5 py-3.5 border-t border-[#E6E6E6] bg-[#0A0A0A] text-white flex items-center justify-between gap-4">
                  <span className="text-[12px] font-medium text-white">
                    {activeStep.screenTitle}
                  </span>
                  <span className="text-[11px] text-[#929292] shrink-0 tabular-nums">
                    {activeStep.number} / 03
                  </span>
                </div>
              </div>
            </GlareHover>
          </div>
        </div>
      </div>
    </section>
  );
}
