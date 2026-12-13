import { useRef, useState } from 'react';
import { EyeOff } from 'lucide-react';
import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import { SENTINEL_PATTERNS, type SentinelPattern } from '../../data/productData.ts';
import { formatCents } from '../../utils/financialCalculations.ts';
import {
  AnimatedContent,
  BlurText,
  CountUp,
  GlassSurface,
  ShinyText,
  SpotlightCard,
} from '../reactbits/index.ts';

type DecisionState = 'open' | 'dismissed' | 'follow_up' | 'cancel_planned';

export function SentinelSection() {
  const [selectedId, setSelectedId] = useState<string>('clouddesk');
  const [decisions, setDecisions] = useState<Record<string, DecisionState>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const svgPathsRef = useRef<SVGGElement>(null);
  const svgNodesRef = useRef<SVGGElement>(null);
  const patternOutputRef = useRef<SVGGElement>(null);

  const selectedPattern: SentinelPattern =
    SENTINEL_PATTERNS.find((p) => p.id === selectedId) ?? SENTINEL_PATTERNS[0];

  const currentDecision = decisions[selectedPattern.id] ?? 'open';

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      if (svgNodesRef.current) {
        const nodes = svgNodesRef.current.querySelectorAll('.sentinel-obs-node');
        tl.fromTo(
          nodes,
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 0.35, stagger: 0.1, ease: 'power2.out' },
          0,
        );
      }

      if (svgPathsRef.current) {
        const lines = svgPathsRef.current.querySelectorAll('path');
        lines.forEach((line) => {
          const length = line.getTotalLength();
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        });

        tl.to(
          lines,
          {
            strokeDashoffset: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
          },
          0.18,
        );
      }

      if (patternOutputRef.current) {
        tl.fromTo(
          patternOutputRef.current,
          { opacity: 0, scale: 0.96, transformOrigin: 'center center' },
          { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' },
          0.42,
        );
      }
    },
    { scope: sectionRef, dependencies: [selectedId] },
  );

  const setPatternDecision = (patternId: string, state: DecisionState) => {
    setDecisions((prev) => ({ ...prev, [patternId]: state }));
  };

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="scroll-mt-24 bg-[#0A0A0A] text-white py-20 sm:py-28 lg:py-32 border-b border-white/10 dark-surface"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <AnimatedContent className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.16em] uppercase font-medium mb-4">
              <ShinyText text="06 · Sentinel Recurring Intelligence" variant="dark" />
            </p>
            <h2 className="text-[32px] leading-[1.12] sm:text-[42px] lg:text-[50px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-white text-balance">
              The charges that quietly add up.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <BlurText
              text="Sentinel looks for recurring charges in your transaction history, helping surface repeating costs, price changes and overlapping vendors."
              className="text-[16px] leading-[1.65] text-[#B5B5B5]"
              animateBy="block"
            />
          </div>
        </AnimatedContent>

        {/* Truthful Usage Telemetry Notice in Liquid Glass */}
        <AnimatedContent delay={0.05}>
          <GlassSurface
            variant="dark"
            className="rounded-xl px-4 py-3.5 mb-8 flex items-start sm:items-center gap-3 text-[13px] text-[#D4D4D4]"
          >
            <EyeOff className="w-4 h-4 text-[#929292] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              Sentinel identifies recurring patterns from recorded transaction evidence. Subscription
              usage telemetry is not connected, so it never claims whether a service is actively used.
            </span>
          </GlassSurface>
        </AnimatedContent>

        {/* Interactive Split: Queue & Pattern Evidence Visualizer */}
        <AnimatedContent delay={0.1} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Detected Patterns Queue */}
          <SpotlightCard
            variant="dark"
            className="lg:col-span-5 rounded-[16px] border border-white/12 bg-[#141414]"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-[14px] font-semibold text-white">Detected patterns</h3>
                <p className="text-[12px] text-[#929292]">
                  Minimum 3 matching ledger observations required
                </p>
              </div>
              <span className="text-[12px] text-[#B5B5B5] tabular-nums">$603.00/mo</span>
            </div>

            <div className="divide-y divide-white/10">
              {SENTINEL_PATTERNS.map((pattern) => {
                const isSelected = pattern.id === selectedPattern.id;
                const decision = decisions[pattern.id] ?? 'open';
                return (
                  <button
                    key={pattern.id}
                    type="button"
                    onClick={() => setSelectedId(pattern.id)}
                    className={`w-full text-left px-5 py-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected ? 'bg-[#1F1F1F]' : 'hover:bg-[#191919]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-medium text-white">
                          {pattern.vendor}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.06em] px-2 py-0.5 rounded bg-white/10 text-[#E6E6E6]">
                          {pattern.signalType}
                        </span>
                        {pattern.deltaLabel && (
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-white text-[#0A0A0A] tabular-nums">
                            {pattern.deltaLabel}
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-[#929292] mt-1">
                        {pattern.cadence} · {pattern.observations} observations · {pattern.confidence}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-[15px] font-semibold text-white tabular-nums">
                        {formatCents(pattern.amountCents)}
                      </p>
                      <p className="text-[11px] text-[#929292] mt-1 capitalize">
                        {decision === 'open' ? 'Open review' : decision.replace('_', ' ')}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>

          {/* Right: Animated Evidence Convergence & Decision Panel */}
          <SpotlightCard
            variant="dark"
            className="lg:col-span-7 rounded-[16px] border border-white/12 bg-[#141414] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#929292]">
                      Evidence Trace · {selectedPattern.observations} Observations
                    </p>
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white mt-1">
                      {selectedPattern.vendor}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-[24px] font-semibold text-white tabular-nums">
                      <CountUp
                        to={selectedPattern.amountCents / 100}
                        prefix="$"
                        decimals={2}
                        durationMs={500}
                      />
                      <span className="text-[13px] font-normal text-[#929292]">/mo</span>
                    </p>
                    <p className="text-[12px] text-[#929292]">
                      Next expected: {selectedPattern.nextExpected}
                    </p>
                  </div>
                </div>

                {/* Animated SVG Observation-to-Pattern Graph */}
                <div className="my-6 rounded-xl border border-white/10 bg-[#0A0A0A] p-4 sm:p-5">
                  <svg
                    viewBox="0 0 640 175"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`Evidence convergence graph showing ${selectedPattern.observations} recorded ledger observations for ${selectedPattern.vendor}`}
                  >
                    <g ref={svgPathsRef}>
                      <path
                        d="M 190 32 C 290 32, 310 87, 415 87"
                        fill="none"
                        stroke="#686868"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M 190 87 L 415 87"
                        fill="none"
                        stroke="#929292"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M 190 142 C 290 142, 310 87, 415 87"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.75"
                      />
                    </g>

                    <g ref={svgNodesRef}>
                      {selectedPattern.observationDates.map((obs, idx) => {
                        const y = 32 + idx * 55;
                        const isLast = idx === selectedPattern.observationDates.length - 1;
                        return (
                          <g key={obs.date} className="sentinel-obs-node">
                            <rect
                              x="12"
                              y={y - 17}
                              width="178"
                              height="34"
                              rx="8"
                              fill="#171717"
                              stroke={isLast ? '#FFFFFF' : 'rgba(255,255,255,0.18)'}
                              strokeWidth="1"
                            />
                            <text
                              x="24"
                              y={y + 4}
                              fill="#B5B5B5"
                              fontSize="11"
                              fontFamily="Inter, sans-serif"
                            >
                              {obs.date}
                            </text>
                            <text
                              x="178"
                              y={y + 4}
                              textAnchor="end"
                              fill="#FFFFFF"
                              fontSize="11"
                              fontWeight="600"
                              fontFamily="Inter, sans-serif"
                            >
                              {formatCents(obs.amountCents)}
                            </text>
                          </g>
                        );
                      })}
                    </g>

                    {/* Converged Pattern Output Box */}
                    <g ref={patternOutputRef}>
                      <rect
                        x="415"
                        y="45"
                        width="212"
                        height="84"
                        rx="12"
                        fill="#1F1F1F"
                        stroke="#FFFFFF"
                        strokeOpacity="0.4"
                        strokeWidth="1"
                      />
                      <text
                        x="431"
                        y="72"
                        fill="#929292"
                        fontSize="10"
                        fontFamily="Inter, sans-serif"
                        letterSpacing="0.08em"
                      >
                        PATTERN DETECTED
                      </text>
                      <text
                        x="431"
                        y="94"
                        fill="#FFFFFF"
                        fontSize="14"
                        fontWeight="600"
                        fontFamily="Inter, sans-serif"
                      >
                        {selectedPattern.signalType}
                      </text>
                      <text
                        x="431"
                        y="114"
                        fill="#B5B5B5"
                        fontSize="11"
                        fontFamily="Inter, sans-serif"
                      >
                        {selectedPattern.confidence}
                      </text>
                    </g>
                  </svg>
                </div>

                <p className="text-[14px] leading-[1.65] text-[#B5B5B5] mb-6">
                  {selectedPattern.summary}
                </p>
              </div>

              {/* User-Controlled Review Actions */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[12px] text-[#929292]">
                  Review decision stays under your control:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'dismissed', label: 'Dismiss' },
                      { id: 'follow_up', label: 'Follow up' },
                      { id: 'cancel_planned', label: 'Mark for cancellation' },
                    ] as const
                  ).map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() =>
                        setPatternDecision(
                          selectedPattern.id,
                          currentDecision === action.id ? 'open' : action.id,
                        )
                      }
                      className={`h-8 px-3.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer border ${
                        currentDecision === action.id
                          ? 'bg-white text-[#0A0A0A] border-white'
                          : 'bg-transparent text-[#D4D4D4] border-white/20 hover:border-white/50'
                      }`}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </AnimatedContent>
      </div>
    </section>
  );
}
