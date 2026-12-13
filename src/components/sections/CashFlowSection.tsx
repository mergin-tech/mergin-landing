import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import {
  computeCashFlowProjection,
  formatCents,
  type CashFlowHorizon,
  type CashFlowScenario,
} from '../../utils/financialCalculations.ts';
import {
  AnimatedContent,
  BlurText,
  CountUp,
  GlareHover,
  GlassSurface,
  SpotlightCard,
} from '../reactbits/index.ts';

export function CashFlowSection() {
  const [horizon, setHorizon] = useState<CashFlowHorizon>(30);
  const [scenario, setScenario] = useState<CashFlowScenario>('baseline');
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const recordedPathRef = useRef<SVGPathElement>(null);
  const recordedAreaRef = useRef<SVGPathElement>(null);
  const forecastPathRef = useRef<SVGPathElement>(null);
  const todayMarkerRef = useRef<SVGGElement>(null);

  const projection = computeCashFlowProjection({
    recordedBalanceCents: 1842050,
    confirmedReceiptsCents: 725000,
    outstandingReceivablesCents: 549000,
    baseSevenDayOutflowsCents: 21400,
    baseThirtyDayOutflowsCents: 60300,
    horizon,
    scenario,
  });

  // Forecast endpoint Y varies visibly between 7D/30D and Baseline/Conservative
  const forecastEndY =
    horizon === 7
      ? scenario === 'baseline'
        ? 102
        : 109
      : scenario === 'baseline'
        ? 122
        : 136;

  const forecastMidY =
    horizon === 7
      ? scenario === 'baseline'
        ? 94
        : 98
      : scenario === 'baseline'
        ? 106
        : 115;

  const forecastPathD = `M 380 86 L 470 ${forecastMidY} L 560 ${forecastMidY + 6} L 650 ${forecastEndY} L 760 ${forecastEndY}`;
  const recordedPathD = 'M 40 228 L 110 218 L 175 244 L 240 214 L 310 86 L 380 86';

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const rec = recordedPathRef.current;
      const area = recordedAreaRef.current;
      const todayEl = todayMarkerRef.current;
      const forecast = forecastPathRef.current;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      if (rec) {
        const len = rec.getTotalLength();
        gsap.set(rec, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(rec, {
          strokeDashoffset: 0,
          duration: 0.95,
          ease: 'power2.out',
        });
      }

      if (area) {
        gsap.set(area, { opacity: 0 });
        tl.to(area, { opacity: 1, duration: 0.65, ease: 'power2.out' }, 0.35);
      }

      if (todayEl) {
        gsap.set(todayEl, { opacity: 0, y: 6 });
        tl.to(todayEl, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.55);
      }

      if (forecast) {
        gsap.set(forecast, { opacity: 0 });
        tl.to(forecast, { opacity: 1, duration: 0.55, ease: 'power2.out' }, 0.65);
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="scroll-mt-24 bg-white text-[#0A0A0A] py-20 sm:py-28 lg:py-32 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Header & Interactive Controls */}
        <AnimatedContent className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-4">
              05 · Cash-Flow Intelligence
            </p>
            <h2 className="text-[32px] leading-[1.12] sm:text-[42px] lg:text-[48px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance mb-4">
              Look beyond today&apos;s balance.
            </h2>
            <BlurText
              text="Understand your recorded financial position alongside detected recurring outflows and upcoming financial scenarios."
              className="text-[16px] leading-[1.65] text-[#686868]"
              animateBy="block"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Forecast horizon"
              className="flex items-center gap-1 p-1 rounded-xl bg-[#F6F6F6] border border-[#E6E6E6]"
            >
              {([7, 30] as CashFlowHorizon[]).map((h) => {
                const active = horizon === h;
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHorizon(h)}
                    className={`relative h-8 px-3.5 rounded-lg text-[12px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      active ? 'text-white' : 'text-[#686868] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reduced ? undefined : 'mergin-cashflow-horizon'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0A0A0A]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{h} days</span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Forecast scenario"
              className="flex items-center gap-1 p-1 rounded-xl bg-[#F6F6F6] border border-[#E6E6E6]"
            >
              {(['baseline', 'conservative'] as CashFlowScenario[]).map((sc) => {
                const active = scenario === sc;
                return (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setScenario(sc)}
                    className={`relative h-8 px-3.5 rounded-lg text-[12px] font-medium whitespace-nowrap capitalize cursor-pointer transition-colors ${
                      active ? 'text-white' : 'text-[#686868] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reduced ? undefined : 'mergin-cashflow-scenario'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0A0A0A]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {sc === 'baseline' ? 'Baseline' : 'Conservative (+10%)'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedContent>

        {/* Metrics Strip */}
        <AnimatedContent delay={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E6E6E6] border border-[#E6E6E6] rounded-[16px] overflow-hidden mb-8">
          <div className="bg-white p-6">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#686868] font-medium">
              Recorded balance · Today
            </p>
            <p className="text-[28px] font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums mt-2">
              <CountUp to={projection.recordedBalanceCents / 100} prefix="$" decimals={2} />
            </p>
            <p className="text-[12px] text-[#929292] mt-1">Settled ledger position only</p>
          </div>

          <div className="bg-white p-6">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#686868] font-medium">
              Confirmed receipts · MTD
            </p>
            <p className="text-[28px] font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums mt-2">
              <CountUp to={projection.confirmedReceiptsCents / 100} prefix="$" decimals={2} />
            </p>
            <p className="text-[12px] text-[#929292] mt-1">Settled incoming transactions</p>
          </div>

          <div className="bg-white p-6">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#686868] font-medium">
              Scheduled outflows · {horizon}D
            </p>
            <p className="text-[28px] font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums mt-2">
              <CountUp
                to={-projection.scheduledOutflowsCents / 100}
                prefix="$"
                decimals={2}
                durationMs={550}
              />
            </p>
            <p className="text-[12px] text-[#929292] mt-1">
              {scenario === 'conservative'
                ? 'Detected recurring + 10% outflow buffer'
                : 'Detected recurring charges only'}
            </p>
          </div>

          <div className="bg-white p-6">
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#686868] font-medium">
              Projected balance · Day {horizon}
            </p>
            <p className="text-[28px] font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums mt-2">
              <CountUp
                to={projection.projectedBalanceCents / 100}
                prefix="$"
                decimals={2}
                durationMs={550}
              />
            </p>
            <p className="text-[12px] text-[#929292] mt-1 tabular-nums">
              {formatCents(-projection.scheduledOutflowsCents)} vs today
            </p>
          </div>
        </AnimatedContent>

        {/* Monochrome SVG Liquidity Trajectory */}
        <AnimatedContent delay={0.1}>
          <GlareHover tone="dark">
            <SpotlightCard
              variant="light"
              className="rounded-[16px] border border-[#E6E6E6] bg-[#FAFAFA] p-5 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-[16px] font-semibold text-[#0A0A0A]">
                    {horizon}-day liquidity trajectory ·{' '}
                    {scenario === 'baseline' ? 'Baseline' : 'Conservative'}
                  </h3>
                  <p className="text-[13px] text-[#686868] mt-0.5">
                    Recorded balances through today, then forecast balances after detected recurring
                    outflows.
                  </p>
                </div>

                <GlassSurface
                  variant="light"
                  specular={false}
                  className="flex items-center gap-5 px-4 py-2 rounded-xl text-[12px] text-[#333333]"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block w-5 h-[2px] bg-[#0A0A0A]" aria-hidden="true" />
                    Recorded balance
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="inline-block w-5 h-0 border-t-2 border-dashed border-[#333333]"
                      aria-hidden="true"
                    />
                    Estimated forecast
                  </span>
                </GlassSurface>
              </div>

              <svg
                viewBox="0 0 800 280"
                className="w-full h-auto"
                role="img"
                aria-label={`Monochrome cash-flow line graph showing recorded balance $18,420.50 and ${horizon}-day ${scenario} forecast ${formatCents(projection.projectedBalanceCents)}`}
              >
                <defs>
                  <linearGradient id="cashflow-area-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Horizontal 1px grey grid lines */}
                {[50, 100, 150, 200, 250].map((y) => (
                  <line
                    key={y}
                    x1="40"
                    y1={y}
                    x2="760"
                    y2={y}
                    stroke="#E6E6E6"
                    strokeWidth="1"
                  />
                ))}

                {/* Today vertical boundary */}
                <g ref={todayMarkerRef}>
                  <line
                    x1="380"
                    y1="30"
                    x2="380"
                    y2="255"
                    stroke="#929292"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <text
                    x="380"
                    y="22"
                    textAnchor="middle"
                    fill="#686868"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    Today · $18,420.50
                  </text>
                </g>

                {/* Subtle achromatic area fill under recorded curve */}
                <path
                  ref={recordedAreaRef}
                  d={`${recordedPathD} L 380 250 L 40 250 Z`}
                  fill="url(#cashflow-area-fade)"
                />

                {/* Recorded solid black line */}
                <path
                  ref={recordedPathRef}
                  d={recordedPathD}
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Animated Forecast dashed graphite line */}
                <motion.path
                  ref={forecastPathRef}
                  d={forecastPathD}
                  initial={false}
                  animate={reduced ? undefined : { d: forecastPathD }}
                  transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  fill="none"
                  stroke="#333333"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Outflow & Endpoint Markers */}
                <g>
                  <circle cx="40" cy="228" r="3.5" fill="#0A0A0A" />
                  <circle cx="380" cy="86" r="4.5" fill="#0A0A0A" />
                  <motion.circle
                    cx="470"
                    cy={forecastMidY}
                    initial={false}
                    animate={reduced ? undefined : { cy: forecastMidY }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    r="3.5"
                    fill="#FFFFFF"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />
                  <motion.circle
                    cx="650"
                    cy={forecastEndY}
                    initial={false}
                    animate={reduced ? undefined : { cy: forecastEndY }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    r="3.5"
                    fill="#FFFFFF"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />
                  <motion.circle
                    cx="760"
                    cy={forecastEndY}
                    initial={false}
                    animate={reduced ? undefined : { cy: forecastEndY }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    r="5"
                    fill="#0A0A0A"
                  />

                  <motion.g
                    initial={false}
                    animate={{ y: forecastEndY - 122 }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <rect x="615" y={122 - 34} width="145" height="24" rx="6" fill="#0A0A0A" />
                    <text
                      x="687.5"
                      y={122 - 18}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="500"
                      fontFamily="Inter, sans-serif"
                    >
                      Day {horizon}: {formatCents(projection.projectedBalanceCents)}
                    </text>
                  </motion.g>
                </g>

                {/* X-axis dates */}
                <text x="40" y="272" fill="#929292" fontSize="11" fontFamily="Inter, sans-serif">
                  Prior 30D
                </text>
                <text x="380" y="272" textAnchor="middle" fill="#333333" fontSize="11" fontFamily="Inter, sans-serif">
                  Today · Nov 11
                </text>
                <text x="760" y="272" textAnchor="end" fill="#929292" fontSize="11" fontFamily="Inter, sans-serif">
                  +{horizon} days
                </text>
              </svg>

              {/* Truthful distinction between receivables & guaranteed cash */}
              <div className="mt-6 pt-5 border-t border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[13px] text-[#333333]">
                  <span className="font-semibold">Outstanding receivables ({formatCents(projection.outstandingReceivablesCents)}):</span>{' '}
                  <span className="text-[#686868]">
                    Unpaid invoices are shown separately as receivables and are never counted as
                    guaranteed future cash.
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </GlareHover>
        </AnimatedContent>
      </div>
    </section>
  );
}
