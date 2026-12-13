import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import { PRODUCT_SCREEN_TABS } from '../../data/productData.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import {
  AnimatedContent,
  BlurText,
  GlareHover,
  ScrollTiltedGrid,
  SpotlightCard,
  TiltedCard,
} from '../reactbits/index.ts';

const SCROLL_STORY_TAB_IDS = ['overview', 'invoices', 'cash-flow', 'copilot'] as const;

export function ProductShowcaseSection() {
  const [activeTabId, setActiveTabId] = useState<string>('overview');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const expandWrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const lastAutoIndexRef = useRef<number>(-1);
  const manualLockedRef = useRef<boolean>(false);
  const galleryLockUntilRef = useRef<number>(0);

  const activeTab =
    PRODUCT_SCREEN_TABS.find((t) => t.id === activeTabId) ?? PRODUCT_SCREEN_TABS[0];

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const stageEl = stageRef.current;
        const expandEl = expandWrapRef.current;
        if (!stageEl || !expandEl) return;

        // Scroll Expand: contained showcase expands cleanly into full frame as it enters stage
        gsap.fromTo(
          expandEl,
          { scale: 0.91, y: 28, borderRadius: 26 },
          {
            scale: 1,
            y: 0,
            borderRadius: 18,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stageEl,
              start: 'top 90%',
              end: 'top 22%',
              scrub: 0.55,
            },
          },
        );

        ScrollTrigger.create({
          trigger: stageEl,
          start: 'top 88px',
          end: '+=960',
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            const nextIndex = Math.min(
              SCROLL_STORY_TAB_IDS.length - 1,
              Math.floor(self.progress * SCROLL_STORY_TAB_IDS.length),
            );
            if (nextIndex !== lastAutoIndexRef.current) {
              lastAutoIndexRef.current = nextIndex;
              if (!manualLockedRef.current && Date.now() > galleryLockUntilRef.current) {
                setActiveTabId(SCROLL_STORY_TAB_IDS[nextIndex]);
              }
            }
          },
          onLeave: () => {
            if (Date.now() > galleryLockUntilRef.current) {
              manualLockedRef.current = false;
            }
          },
          onEnterBack: () => {
            if (Date.now() > galleryLockUntilRef.current) {
              manualLockedRef.current = false;
            }
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const handleSelectTab = (tabId: string) => {
    manualLockedRef.current = true;
    setActiveTabId(tabId);
  };

  const handleSelectFromGallery = (tabId: string) => {
    galleryLockUntilRef.current = Date.now() + 1400;
    handleSelectTab(tabId);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="product"
      data-nav-id="product"
      data-nav-theme="light"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F6F6F6] text-[#0A0A0A] py-20 sm:py-28 lg:py-28 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <AnimatedContent className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-4">
              02 · Unified Workspace
            </p>
            <h2 className="text-[32px] leading-[1.12] sm:text-[44px] lg:text-[52px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance">
              One workspace. A clearer financial picture.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <BlurText
              text="Everything you need to manage financial activity and understand where your business stands, without constantly switching between tools."
              className="text-[16px] leading-[1.65] text-[#686868]"
              animateBy="block"
            />
            <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#686868]">
              <span>Demonstration workspace: Northstar Creative</span>
              <span aria-hidden="true">·</span>
              <a
                href="https://mergin.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A] underline decoration-[#929292] underline-offset-4 hover:decoration-[#0A0A0A]"
              >
                <span>Open live demo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </AnimatedContent>

        {/* Pinned Scroll-Expand Stage on Desktop (>= 1024px); clean interactive stack on Mobile */}
        <div>
          <div ref={stageRef} className="space-y-5">
          {/* Interactive Module Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Mergin workspace views"
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {PRODUCT_SCREEN_TABS.map((tab) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`relative h-9 px-4 rounded-xl text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border ${
                      isSelected
                        ? 'text-white border-[#0A0A0A]'
                        : 'bg-white text-[#686868] border-[#E6E6E6] hover:text-[#0A0A0A] hover:border-[#0A0A0A]/40'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={reduced ? undefined : 'mergin-showcase-tab'}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[11px] bg-[#0A0A0A]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="hidden lg:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#686868]">
              Scroll to expand · Select view
            </span>
          </div>

          {/* Scroll Expand Browser Frame Product Showcase */}
          <div ref={expandWrapRef} className="origin-center will-change-transform">
            <TiltedCard maxTilt={1.2}>
              <SpotlightCard
                variant="light"
                className="bg-white rounded-[18px] border border-[#E6E6E6] shadow-[0_28px_70px_-24px_rgba(10,10,10,0.14)]"
              >
                <div
                  ref={frameRef}
                  id={`panel-${activeTab.id}`}
                  role="tabpanel"
                  className="overflow-hidden"
                >
                  {/* Minimal Browser Top Chrome + Scroll Story Track */}
                  <div className="relative h-11 px-4 sm:px-5 border-b border-[#E6E6E6] bg-[#FAFAFA] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full border border-[#D4D4D4] bg-white" />
                      <span className="w-2.5 h-2.5 rounded-full border border-[#D4D4D4] bg-white" />
                      <span className="w-2.5 h-2.5 rounded-full border border-[#D4D4D4] bg-white" />
                    </div>

                    <div className="px-3 py-1 rounded-lg bg-white border border-[#E6E6E6] text-[11px] text-[#686868] truncate max-w-md">
                      mergin.onrender.com/app/{activeTab.id === 'overview' ? '' : activeTab.id}
                    </div>

                    <div className="hidden sm:block text-[11px] text-[#686868] whitespace-nowrap">
                      Demo workspace · Seeded ledger
                    </div>

                    {/* Subtle 1px scroll story progress bar */}
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute bottom-0 left-0 h-[1.5px] bg-[#0A0A0A] transition-[width] duration-150"
                      style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                    />
                  </div>

                  {/* Authentic Product Screenshot with zero-flash crossfade, GlareHover & high-contrast badge */}
                  <GlareHover tone="dark">
                    <div className="relative bg-[#F6F6F6] overflow-hidden aspect-[16/9] lg:aspect-auto lg:h-[420px] xl:h-[460px]">
                      {PRODUCT_SCREEN_TABS.map((tab) => {
                        const isActive = tab.id === activeTab.id;
                        return (
                          <div
                            key={tab.id}
                            aria-hidden={!isActive}
                            className={`absolute inset-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isActive
                                ? 'opacity-100 scale-100 z-10 pointer-events-auto'
                                : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
                            }`}
                          >
                            <img
                              src={tab.screenshot}
                              alt={`MERGIN ${tab.label} screen — ${tab.title}`}
                              loading="lazy"
                              decoding="async"
                              onLoad={() => ScrollTrigger.refresh()}
                              className="w-full h-full block object-cover object-top"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        );
                      })}

                      {/* High-contrast Liquid Glass contextual readout */}
                      <div className="hidden sm:block absolute bottom-4 right-4 z-20 pointer-events-none">
                        <div className="glass-badge-dark rounded-xl px-3.5 py-2 text-white">
                          <p className="text-[11px] font-medium tracking-[0.04em]">
                            {activeTab.label} · {activeTab.title}
                          </p>
                        </div>
                      </div>
                    </div>
                  </GlareHover>

                  {/* Synchronized Context & Tabular Figures Strip */}
                  <div className="border-t border-[#E6E6E6] bg-white p-5 sm:p-7">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#E6E6E6]">
                      <div>
                        <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0A0A0A]">
                          {activeTab.title}
                        </h3>
                        <p className="text-[14px] text-[#686868] mt-1 max-w-3xl">
                          {activeTab.caption}
                        </p>
                      </div>
                      <span className="text-[12px] text-[#929292] whitespace-nowrap shrink-0">
                        Sample figures from seeded Northstar Creative demo
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
                      {activeTab.metrics.map((metric) => (
                        <div key={metric.label} className="space-y-1">
                          <p className="text-[11px] tracking-[0.08em] uppercase text-[#686868] font-medium">
                            {metric.label}
                          </p>
                          <p className="text-[22px] sm:text-[25px] font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums">
                            {metric.value}
                          </p>
                          <p className="text-[12px] text-[#929292]">{metric.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </TiltedCard>
          </div>
          </div>
        </div>

        {/* Scroll Tilted Multi-Screen Perspective Gallery */}
        <ScrollTiltedGrid
          activeTabId={activeTab.id}
          onSelectScreen={handleSelectFromGallery}
        />
      </div>
    </section>
  );
}
