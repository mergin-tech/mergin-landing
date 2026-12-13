import { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import { DEMO_BUDGETS, DEMO_TRANSACTIONS } from '../../data/productData.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import { computeBudgetUtilisation, formatCents } from '../../utils/financialCalculations.ts';
import {
  AnimatedContent,
  BlurText,
  CountUp,
  GlareHover,
  SpotlightCard,
} from '../reactbits/index.ts';

const EXPENSE_CATEGORIES = [
  { name: 'Contractors', spentCents: 185000, sharePercent: 42.2 },
  { name: 'Software', spentCents: 121820, sharePercent: 27.8 },
  { name: 'Marketing', spentCents: 79200, sharePercent: 18.1 },
  { name: 'Travel & Ops', spentCents: 52000, sharePercent: 11.9 },
];

export function FinancialVisibilitySection() {
  const [directionFilter, setDirectionFilter] = useState<'all' | 'in' | 'out'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const expenseBarsRef = useRef<SVGGElement>(null);
  const budgetBarsRef = useRef<HTMLDivElement>(null);

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_TRANSACTIONS.filter((tx) => {
      if (directionFilter !== 'all' && tx.direction !== directionFilter) return false;
      if (!q) return true;
      return (
        tx.counterparty.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.invoiceRef.toLowerCase().includes(q) ||
        tx.subtitle.toLowerCase().includes(q)
      );
    });
  }, [directionFilter, searchQuery]);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      if (expenseBarsRef.current) {
        const rects = expenseBarsRef.current.querySelectorAll('.expense-bar-fill');
        gsap.fromTo(
          rects,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: expenseBarsRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }

      if (budgetBarsRef.current) {
        const bars = budgetBarsRef.current.querySelectorAll('.budget-bar-fill');
        gsap.fromTo(
          bars,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: budgetBarsRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="scroll-mt-24 bg-[#F6F6F6] text-[#0A0A0A] py-20 sm:py-28 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <AnimatedContent className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-4">
              04 · Financial Visibility
            </p>
            <h2 className="text-[32px] leading-[1.12] sm:text-[42px] lg:text-[48px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance">
              Understand where the money goes.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <BlurText
              text="Bring recorded transactions, expenses and budgets together to build a clearer picture of business finances."
              className="text-[16px] leading-[1.65] text-[#686868]"
              animateBy="block"
            />
          </div>
        </AnimatedContent>

        {/* Responsive Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Panel 1: Searchable Transaction Ledger */}
          <AnimatedContent className="lg:col-span-7 flex">
            <GlareHover tone="dark" className="w-full flex">
              <SpotlightCard
                variant="light"
                className="w-full rounded-[16px] border border-[#E6E6E6] bg-white p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-5 border-b border-[#E6E6E6]">
                    <div>
                      <p className="text-[11px] tracking-[0.12em] uppercase text-[#686868] font-medium">
                        01 · Transaction Ledger
                      </p>
                      <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0A0A0A] mt-1">
                        Searchable incoming &amp; outgoing activity
                      </h3>
                    </div>
                    <span className="text-[12px] text-[#929292] tabular-nums">
                      Net settled: +$3,205.00
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-1 p-1 bg-[#F6F6F6] rounded-xl border border-[#E6E6E6] w-fit">
                      {[
                        { id: 'all', label: 'All (20)' },
                        { id: 'in', label: 'Incoming (4)' },
                        { id: 'out', label: 'Outgoing (16)' },
                      ].map((tab) => {
                        const active = directionFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setDirectionFilter(tab.id as 'all' | 'in' | 'out')}
                            className={`relative h-8 px-3 rounded-lg text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                              active ? 'text-[#0A0A0A]' : 'text-[#686868] hover:text-[#0A0A0A]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId={reduced ? undefined : 'mergin-tx-filter'}
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-lg bg-white border border-[#E6E6E6] shadow-xs"
                                aria-hidden="true"
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search
                        className="w-4 h-4 text-[#929292] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        aria-label="Search sample transactions"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter counterparty or invoice..."
                        className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#E6E6E6] bg-white text-[13px] text-[#0A0A0A] placeholder:text-[#929292] focus:outline-none focus:border-[#0A0A0A] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="divide-y divide-[#EFEFEF]">
                    {filteredTransactions.length === 0 ? (
                      <p className="py-8 text-center text-[13px] text-[#686868]">
                        No sample ledger records match &ldquo;{searchQuery}&rdquo;.
                      </p>
                    ) : (
                      filteredTransactions.map((tx, idx) => (
                        <motion.div
                          key={tx.id}
                          initial={reduced ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.28,
                            delay: reduced ? 0 : idx * 0.03,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="py-3.5 flex items-center justify-between gap-4 hover:bg-[#FAFAFA] px-2.5 -mx-2.5 rounded-lg transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-[14px] font-medium text-[#0A0A0A] truncate">
                              {tx.counterparty}
                            </p>
                            <p className="text-[12px] text-[#686868] truncate">
                              {tx.date} · {tx.category} · {tx.subtitle}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-[14px] font-semibold text-[#0A0A0A] tabular-nums">
                              {formatCents(tx.amountCents, true)}
                            </p>
                            <p className="text-[11px] text-[#686868] uppercase tracking-[0.06em]">
                              {tx.status}
                            </p>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EFEFEF] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#686868]">
                  <span>Sample subset from 20 settled ledger entries · Nov 2026</span>
                  <span className="tabular-nums text-[#0A0A0A] font-medium">
                    $8,150.00 in · $4,945.00 out
                  </span>
                </div>
              </SpotlightCard>
            </GlareHover>
          </AnimatedContent>

          {/* Right Column: Expense Breakdown + Monthly Category Budgets */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
            {/* Panel 2: Expense Categories (Custom SVG Visualization) */}
            <AnimatedContent delay={0.06}>
              <GlareHover tone="dark">
                <SpotlightCard
                  variant="light"
                  className="rounded-[16px] border border-[#E6E6E6] bg-white p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-5 border-b border-[#E6E6E6]">
                      <div>
                        <p className="text-[11px] tracking-[0.12em] uppercase text-[#686868] font-medium">
                          02 · Expense Management
                        </p>
                        <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0A0A0A] mt-1">
                          Category spend distribution
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-[20px] font-semibold text-[#0A0A0A] tabular-nums">
                          <CountUp to={4380.2} prefix="$" decimals={2} />
                        </p>
                        <p className="text-[11px] text-[#686868]">Nov 2026 recorded</p>
                      </div>
                    </div>

                    {/* Custom Monochrome SVG Breakdown */}
                    <svg
                      viewBox="0 0 540 218"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Monochrome horizontal bar chart of November 2026 expenses by category"
                    >
                      {[0, 25, 50].map((tick) => {
                        const x = 135 + (tick / 50) * 380;
                        return (
                          <g key={tick}>
                            <line
                              x1={x}
                              y1={10}
                              x2={x}
                              y2={188}
                              stroke="#EFEFEF"
                              strokeWidth="1"
                            />
                            <text
                              x={x}
                              y={206}
                              textAnchor="middle"
                              fill="#929292"
                              fontSize="10"
                              fontFamily="Inter, sans-serif"
                            >
                              {tick}%
                            </text>
                          </g>
                        );
                      })}

                      <g ref={expenseBarsRef}>
                        {EXPENSE_CATEGORIES.map((cat, idx) => {
                          const y = 20 + idx * 44;
                          const barWidth = (cat.sharePercent / 50) * 380;
                          const fillShade =
                            idx === 0 ? '#0A0A0A' : idx === 1 ? '#333333' : idx === 2 ? '#686868' : '#929292';
                          return (
                            <g key={cat.name}>
                              <text
                                x={0}
                                y={y + 14}
                                fill="#0A0A0A"
                                fontSize="13"
                                fontWeight="500"
                                fontFamily="Inter, sans-serif"
                              >
                                {cat.name}
                              </text>
                              <rect
                                x={135}
                                y={y + 2}
                                width={380}
                                height={16}
                                rx={4}
                                fill="#F6F6F6"
                              />
                              <rect
                                className="expense-bar-fill"
                                x={135}
                                y={y + 2}
                                width={barWidth}
                                height={16}
                                rx={4}
                                fill={fillShade}
                              />
                              <text
                                x={135 + barWidth + 8}
                                y={y + 14}
                                fill="#333333"
                                fontSize="11"
                                fontFamily="Inter, sans-serif"
                              >
                                {formatCents(cat.spentCents)}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    </svg>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EFEFEF] text-[12px] text-[#686868]">
                    Receipt filenames are stored as ledger references; file uploads are not stored in the
                    current workspace build.
                  </div>
                </SpotlightCard>
              </GlareHover>
            </AnimatedContent>

            {/* Panel 3: Monthly Category Budgets */}
            <AnimatedContent delay={0.12}>
              <GlareHover tone="dark">
                <SpotlightCard
                  variant="light"
                  className="rounded-[16px] border border-[#E6E6E6] bg-white p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-5 border-b border-[#E6E6E6]">
                      <div>
                        <p className="text-[11px] tracking-[0.12em] uppercase text-[#686868] font-medium">
                          03 · Monthly Category Budgets
                        </p>
                        <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0A0A0A] mt-1">
                          Server-recomputed utilisation
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-[20px] font-semibold text-[#0A0A0A] tabular-nums">
                          <CountUp to={67.4} suffix="%" decimals={1} />
                        </p>
                        <p className="text-[11px] text-[#686868] tabular-nums">
                          $4,380.20 of $6,500.00
                        </p>
                      </div>
                    </div>

                    <div ref={budgetBarsRef} className="space-y-4">
                      {DEMO_BUDGETS.map((budget) => {
                        const util = computeBudgetUtilisation(budget.spentCents, budget.limitCents);
                        const isNear = util.status === 'Near limit' || util.status === 'Over limit';
                        return (
                          <div key={budget.id} className="space-y-1.5">
                            <div className="flex items-baseline justify-between gap-4">
                              <div className="flex items-center gap-2.5">
                                <span className="text-[14px] font-medium text-[#0A0A0A]">
                                  {budget.category}
                                </span>
                                <span
                                  className={`inline-flex items-center h-5 px-2 rounded-md text-[10px] font-medium uppercase tracking-[0.06em] ${
                                    isNear
                                      ? 'bg-[#0A0A0A] text-white'
                                      : 'bg-[#EFEFEF] text-[#333333]'
                                  }`}
                                >
                                  {util.status}
                                </span>
                              </div>
                              <span className="text-[13px] font-semibold text-[#0A0A0A] tabular-nums">
                                {util.percent.toFixed(1)}%
                              </span>
                            </div>

                            <div className="h-2 w-full rounded-full bg-[#EFEFEF] overflow-hidden">
                              <div
                                className={`budget-bar-fill h-full rounded-full ${
                                  isNear ? 'bg-[#0A0A0A]' : 'bg-[#686868]'
                                }`}
                                style={{ width: `${Math.min(100, util.percent)}%` }}
                              />
                            </div>

                            <p className="text-[12px] text-[#686868] tabular-nums">
                              {formatCents(budget.spentCents)} spent of {formatCents(budget.limitCents)} ·{' '}
                              {formatCents(util.remainingCents)} remaining
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#EFEFEF] text-[12px] text-[#686868]">
                    Under 80% is on track · 80–99% is near limit · 100% or more is over. Pending items
                    are excluded.
                  </div>
                </SpotlightCard>
              </GlareHover>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}
