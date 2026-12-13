import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import { GlareHover } from './GlareHover.tsx';

export interface GalleryScreenItem {
  id: string;
  tabId: string;
  label: string;
  title: string;
  screenshot: string;
}

const GALLERY_COLUMNS: GalleryScreenItem[][] = [
  [
    {
      id: 'gal-overview',
      tabId: 'overview',
      label: '01 · Overview',
      title: 'Treasury snapshot',
      screenshot: '/screenshots/dashboard.webp',
    },
    {
      id: 'gal-transactions',
      tabId: 'transactions',
      label: '03 · Transactions',
      title: 'Verified ledger',
      screenshot: '/screenshots/transactions.webp',
    },
    {
      id: 'gal-expenses',
      tabId: 'budgets',
      label: '04 · Expenses',
      title: 'Spend breakdown',
      screenshot: '/screenshots/expenses.webp',
    },
  ],
  [
    {
      id: 'gal-invoices',
      tabId: 'invoices',
      label: '02 · Invoices',
      title: 'Invoice operations',
      screenshot: '/screenshots/invoices.webp',
    },
    {
      id: 'gal-cash-flow',
      tabId: 'cash-flow',
      label: '05 · Cash Flow',
      title: 'Liquidity scenarios',
      screenshot: '/screenshots/cash-flow.webp',
    },
    {
      id: 'gal-invoice-detail',
      tabId: 'invoices',
      label: '02B · Reconciliation',
      title: 'Payment timeline',
      screenshot: '/screenshots/invoice-detail.webp',
    },
  ],
  [
    {
      id: 'gal-budgets',
      tabId: 'budgets',
      label: '04 · Budgets',
      title: 'Category limits',
      screenshot: '/screenshots/budgets.webp',
    },
    {
      id: 'gal-sentinel',
      tabId: 'sentinel',
      label: '06 · Sentinel',
      title: 'Recurring charges',
      screenshot: '/screenshots/sentinel.webp',
    },
    {
      id: 'gal-copilot',
      tabId: 'copilot',
      label: '07 · Copilot',
      title: 'Grounded reasoning',
      screenshot: '/screenshots/copilot.webp',
    },
  ],
];

interface ScrollTiltedGridProps {
  activeTabId: string;
  onSelectScreen: (tabId: string) => void;
}

export function ScrollTiltedGrid({
  activeTabId,
  onSelectScreen,
}: ScrollTiltedGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const col0Ref = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion() || !gridRef.current) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const planeEl = gridRef.current;
        if (!planeEl) return;

        gsap.fromTo(
          planeEl,
          { rotateX: 6, scale: 0.985, transformPerspective: 1200 },
          {
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: planeEl,
              start: 'top 88%',
              end: 'center 52%',
              scrub: 0.65,
            },
          },
        );

        if (col0Ref.current) {
          gsap.fromTo(
            col0Ref.current,
            { y: 26 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: planeEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            },
          );
        }

        if (col1Ref.current) {
          gsap.fromTo(
            col1Ref.current,
            { y: -14 },
            {
              y: 16,
              ease: 'none',
              scrollTrigger: {
                trigger: planeEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            },
          );
        }

        if (col2Ref.current) {
          gsap.fromTo(
            col2Ref.current,
            { y: 32 },
            {
              y: -22,
              ease: 'none',
              scrollTrigger: {
                trigger: planeEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: gridRef },
  );

  const columnRefs = [col0Ref, col1Ref, col2Ref];

  return (
    <div className="pt-12 sm:pt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-2">
            Full Workspace Gallery
          </p>
          <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
            Nine core views. Zero disconnected tools.
          </h3>
        </div>
        <p className="text-[13px] text-[#686868]">
          Select any screen below to inspect it in the interactive frame above.
        </p>
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-start"
      >
        {GALLERY_COLUMNS.map((col, colIdx) => (
          <div
            key={colIdx}
            ref={columnRefs[colIdx]}
            className={`space-y-5 sm:space-y-6 ${
              colIdx === 1 ? 'lg:pt-6' : ''
            } ${colIdx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
          >
            {col.map((item) => {
              const isSelected = activeTabId === item.tabId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectScreen(item.tabId)}
                  aria-label={`Inspect ${item.title} (${item.label}) in workspace showcase`}
                  className={`group w-full text-left rounded-[16px] border transition-all duration-300 cursor-pointer overflow-hidden bg-white ${
                    isSelected
                      ? 'border-[#0A0A0A] shadow-[0_20px_44px_-20px_rgba(10,10,10,0.22)]'
                      : 'border-[#E6E6E6] hover:border-[#0A0A0A]/45 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(10,10,10,0.16)]'
                  }`}
                >
                  <GlareHover tone="dark">
                    <div className="bg-[#EFEFEF] border-b border-[#EFEFEF] aspect-[16/10] overflow-hidden">
                      <img
                        src={item.screenshot}
                        alt={`MERGIN ${item.title} interface`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="px-4 py-3.5 flex items-center justify-between gap-3 bg-white">
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[#686868] font-medium">
                          {item.label}
                        </p>
                        <p className="text-[14px] font-semibold text-[#0A0A0A] truncate mt-0.5">
                          {item.title}
                        </p>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white'
                            : 'bg-[#F6F6F6] border-[#E6E6E6] text-[#333333] group-hover:border-[#0A0A0A]/40'
                        }`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </GlareHover>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
