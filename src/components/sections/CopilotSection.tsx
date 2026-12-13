import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lock, MessageSquare } from 'lucide-react';
import { COPILOT_SCENARIOS, type CopilotScenario } from '../../data/productData.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import {
  AnimatedContent,
  BlurText,
  GlareHover,
  GlassSurface,
  SpotlightCard,
} from '../reactbits/index.ts';

export function CopilotSection() {
  const [activeId, setActiveId] = useState<string>(COPILOT_SCENARIOS[0].id);
  const reduced = useReducedMotion();

  const activeScenario: CopilotScenario =
    COPILOT_SCENARIOS.find((s) => s.id === activeId) ?? COPILOT_SCENARIOS[0];

  return (
    <section
      data-nav-theme="light"
      className="scroll-mt-24 bg-white text-[#0A0A0A] py-20 sm:py-28 lg:py-32 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Column + Question Selector */}
          <AnimatedContent className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-4">
                07 · Finance Copilot
              </p>
              <h2 className="text-[32px] leading-[1.12] sm:text-[42px] lg:text-[46px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance mb-4">
                Ask better questions of your finances.
              </h2>
              <BlurText
                text="Explore your financial information through an assistant that grounds its answers in recorded data and supporting evidence."
                className="text-[16px] leading-[1.65] text-[#686868]"
                animateBy="block"
              />
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#686868] font-medium">
                Suggested workspace questions
              </p>
              <div className="space-y-2">
                {COPILOT_SCENARIOS.map((item, idx) => {
                  const isSelected = item.id === activeScenario.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-[0_12px_28px_-14px_rgba(10,10,10,0.45)]'
                          : 'bg-[#F6F6F6] text-[#0A0A0A] border-[#E6E6E6] hover:border-[#0A0A0A]/40'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-medium tabular-nums mt-0.5 shrink-0 ${
                          isSelected ? 'text-[#929292]' : 'text-[#686868]'
                        }`}
                      >
                        Q{idx + 1}
                      </span>
                      <span className="text-[13px] font-medium leading-[1.45]">
                        {item.question}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guardrail Statement */}
            <GlassSurface
              variant="light"
              specular={false}
              className="rounded-xl p-4 flex items-start gap-3"
            >
              <Lock className="w-4 h-4 text-[#333333] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[13px] leading-[1.55] text-[#686868]">
                Financial figures, counts and evidence references are calculated deterministically in
                TypeScript before optional AI phrasing. Copilot cannot move money, send invoices or
                modify records.
              </p>
            </GlassSurface>
          </AnimatedContent>

          {/* Copilot Workspace Conversation & Deterministic Grounding */}
          <AnimatedContent delay={0.08} className="lg:col-span-7">
            <GlareHover tone="dark">
              <SpotlightCard
                variant="light"
                className="rounded-[18px] border border-[#E6E6E6] bg-[#F6F6F6] p-4 sm:p-6 space-y-4"
              >
                <div className="rounded-[14px] border border-[#E6E6E6] bg-white p-5 sm:p-7">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#EFEFEF]">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0A0A0A]">
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>Grounded financial reasoning</span>
                    </div>
                    <GlassSurface
                      variant="light"
                      specular={false}
                      className="px-2.5 py-1 rounded-md text-[11px] uppercase tracking-[0.1em] text-[#686868]"
                    >
                      Deterministic · Read-only
                    </GlassSurface>
                  </div>

                  {/* Conversation Thread */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScenario.id}
                      initial={reduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-6"
                    >
                      {/* User Question */}
                      <motion.div
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24, delay: reduced ? 0 : 0.04 }}
                        className="flex justify-end"
                      >
                        <div className="max-w-lg rounded-2xl bg-[#0A0A0A] text-white px-4 py-3 text-[14px] leading-[1.5]">
                          {activeScenario.question}
                        </div>
                      </motion.div>

                      {/* Copilot Calculated Figure + Explanation */}
                      <div className="space-y-5 border border-[#E6E6E6] rounded-2xl p-5 bg-[#FAFAFA]">
                        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#E6E6E6]">
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.1em] text-[#686868] font-medium">
                              {activeScenario.figureLabel}
                            </p>
                            <p className="text-[34px] font-semibold tracking-[-0.025em] text-[#0A0A0A] tabular-nums mt-1">
                              {activeScenario.headlineFigure}
                            </p>
                          </div>
                          <span className="text-[11px] text-[#686868] border border-[#E6E6E6] bg-white px-2.5 py-1 rounded-md">
                            Computed in TypeScript
                          </span>
                        </div>

                        <p className="text-[14px] leading-[1.65] text-[#333333]">
                          {activeScenario.answer}
                        </p>

                        {/* Deterministic Calculation Trace */}
                        <div className="space-y-2 pt-2">
                          <p className="text-[11px] uppercase tracking-[0.1em] text-[#686868] font-medium">
                            Calculation trace
                          </p>
                          <ol className="divide-y divide-[#EFEFEF] border-y border-[#EFEFEF]">
                            {activeScenario.calculationSteps.map((step, stepIdx) => (
                              <motion.li
                                key={step}
                                initial={reduced ? false : { opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.24,
                                  delay: reduced ? 0 : 0.08 + stepIdx * 0.05,
                                }}
                                className="py-2 flex items-baseline gap-3 text-[12px] text-[#333333] tabular-nums"
                              >
                                <span className="text-[11px] text-[#929292] shrink-0">
                                  0{stepIdx + 1}
                                </span>
                                <span>{step}</span>
                              </motion.li>
                            ))}
                          </ol>
                        </div>

                        {/* Evidence References */}
                        <div className="space-y-2 pt-2">
                          <p className="text-[11px] uppercase tracking-[0.1em] text-[#686868] font-medium">
                            Supporting evidence
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeScenario.evidenceRefs.map((ev, evIdx) => (
                              <motion.div
                                key={ev.title}
                                initial={reduced ? false : { opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.25,
                                  delay: reduced ? 0 : 0.16 + evIdx * 0.06,
                                }}
                                className="rounded-xl border border-[#E6E6E6] bg-white p-3.5"
                              >
                                <p className="text-[13px] font-medium text-[#0A0A0A]">{ev.title}</p>
                                <p className="text-[12px] text-[#686868] mt-0.5">{ev.detail}</p>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </SpotlightCard>
            </GlareHover>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
