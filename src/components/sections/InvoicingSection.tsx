import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock, FileText, ShieldCheck } from 'lucide-react';
import { DEMO_INVOICES } from '../../data/productData.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import { computeInvoiceTotals, formatCents } from '../../utils/financialCalculations.ts';
import {
  AnimatedContent,
  BlurText,
  CountUp,
  FluidImageReveal,
  GlareHover,
  SpotlightCard,
  TiltedCard,
} from '../reactbits/index.ts';

export function InvoicingSection() {
  const [invoiceKey, setInvoiceKey] = useState<'settled' | 'draft'>('settled');
  const [viewMode, setViewMode] = useState<'interactive' | 'screenshot'>('interactive');
  const [screenChoice, setScreenChoice] = useState<'detail' | 'create'>('detail');
  const [activeStage, setActiveStage] = useState<number>(3);
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const invoice = DEMO_INVOICES[invoiceKey];
  const totals = computeInvoiceTotals(invoice.items, 0, 0);

  useEffect(() => {
    setActiveStage(invoiceKey === 'settled' ? 3 : 0);
  }, [invoiceKey]);

  const visibleTimeline =
    invoiceKey === 'settled'
      ? invoice.timeline.map((step, idx) => ({
          ...step,
          completed: idx <= activeStage,
        }))
      : invoice.timeline;

  return (
    <section
      id="features"
      data-nav-id="features"
      data-nav-theme="light"
      ref={sectionRef}
      className="scroll-mt-24 bg-white text-[#0A0A0A] py-20 sm:py-28 lg:py-32 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Column */}
          <AnimatedContent className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-4">
                03 · Invoicing &amp; Reconciliation
              </p>
              <h2 className="text-[32px] leading-[1.12] sm:text-[42px] lg:text-[46px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance mb-5">
                From invoice creation to payment clarity.
              </h2>
              <BlurText
                text="Create invoices, manage customers, track outstanding payments and maintain a clear history of every transaction."
                className="text-[16px] leading-[1.65] text-[#686868]"
                animateBy="block"
              />
            </div>

            <div className="border-t border-[#E6E6E6] pt-6 space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-[15px] font-semibold text-[#0A0A0A]">
                  Integer-cent totals &amp; PDF generation
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#686868]">
                  Subtotal, tax and discount amounts are recalculated server-side in integer USD
                  cents. Invoices render cleanly to PDF for download or SMTP email delivery when
                  configured.
                </p>
              </div>

              <div className="border-t border-[#EFEFEF] pt-5 space-y-1.5">
                <h3 className="text-[15px] font-semibold text-[#0A0A0A]">
                  Server-verified PayPal reconciliation
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#686868]">
                  Returning from a hosted PayPal checkout displays a processing state while polling
                  the backend. Payment status changes only from server-side evidence or verified
                  PayPal webhooks — never from a browser redirect.
                </p>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[12px] text-[#686868] mr-1">Sample invoice:</span>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('interactive');
                    setInvoiceKey('settled');
                  }}
                  className={`h-8 px-3.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer border ${
                    viewMode === 'interactive' && invoiceKey === 'settled'
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white text-[#333333] border-[#E6E6E6] hover:border-[#0A0A0A]/40'
                  }`}
                >
                  INV-1054 · Settled
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('interactive');
                    setInvoiceKey('draft');
                  }}
                  className={`h-8 px-3.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer border ${
                    viewMode === 'interactive' && invoiceKey === 'draft'
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white text-[#333333] border-[#E6E6E6] hover:border-[#0A0A0A]/40'
                  }`}
                >
                  INV-1058 · Draft
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) => (prev === 'interactive' ? 'screenshot' : 'interactive'))
                  }
                  className={`h-8 px-3.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer border ${
                    viewMode === 'screenshot'
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-[#F6F6F6] text-[#333333] border-[#E6E6E6] hover:border-[#0A0A0A]/40'
                  }`}
                >
                  {viewMode === 'screenshot' ? 'Back to interactive view' : 'View product screen'}
                </button>
              </div>

              {viewMode === 'screenshot' && (
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-[#686868]">Screen:</span>
                  <button
                    type="button"
                    onClick={() => setScreenChoice('detail')}
                    className={`h-7 px-3 rounded-md text-[11px] font-medium cursor-pointer border transition-colors ${
                      screenChoice === 'detail'
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-[#686868] border-[#E6E6E6] hover:text-[#0A0A0A]'
                    }`}
                  >
                    Invoice Detail
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreenChoice('create')}
                    className={`h-7 px-3 rounded-md text-[11px] font-medium cursor-pointer border transition-colors ${
                      screenChoice === 'create'
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-[#686868] border-[#E6E6E6] hover:text-[#0A0A0A]'
                    }`}
                  >
                    Create Invoice
                  </button>
                </div>
              )}
            </div>
          </AnimatedContent>

          {/* Product Demonstration Surface */}
          <AnimatedContent delay={0.08} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {viewMode === 'screenshot' ? (
                <motion.div
                  key={`screen-${screenChoice}`}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <TiltedCard maxTilt={1.4}>
                    <GlareHover tone="dark">
                      <div className="rounded-[16px] border border-[#E6E6E6] overflow-hidden bg-[#F6F6F6] shadow-[0_20px_50px_-24px_rgba(10,10,10,0.12)]">
                        <div className="px-4 py-3 bg-white border-b border-[#E6E6E6] flex items-center justify-between text-[12px] text-[#686868]">
                          <span>
                            {screenChoice === 'detail'
                              ? 'MERGIN · Invoice Detail & Payment Timeline'
                              : 'MERGIN · Create Invoice'}
                          </span>
                          <span>Demo workspace</span>
                        </div>
                        <FluidImageReveal triggerKey={screenChoice}>
                          <img
                            src={
                              screenChoice === 'detail'
                                ? '/screenshots/invoice-detail.webp'
                                : '/screenshots/create-invoice.webp'
                            }
                            alt={
                              screenChoice === 'detail'
                                ? 'MERGIN Invoice detail and payment timeline screenshot'
                                : 'MERGIN Create invoice screen screenshot'
                            }
                            loading="lazy"
                            decoding="async"
                            width={1440}
                            height={900}
                            className="w-full h-auto block"
                            referrerPolicy="no-referrer"
                          />
                        </FluidImageReveal>
                      </div>
                    </GlareHover>
                  </TiltedCard>
                </motion.div>
              ) : (
                <motion.div
                  key={`interactive-${invoiceKey}`}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <TiltedCard maxTilt={1.1}>
                    <GlareHover tone="dark">
                      <SpotlightCard
                        variant="light"
                        className="rounded-[16px] border border-[#E6E6E6] bg-[#F6F6F6] p-4 sm:p-6 space-y-4"
                      >
                    {/* Invoice Header Card */}
                    <div className="rounded-[14px] border border-[#E6E6E6] bg-white p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E6E6E6]">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="text-[18px] font-semibold tracking-[-0.015em] text-[#0A0A0A]">
                              {invoice.id} — {invoice.customer}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 h-6 px-2.5 rounded-[8px] text-[11px] font-medium tracking-[0.04em] uppercase transition-colors ${
                                invoice.status === 'PAID' && activeStage >= 3
                                  ? 'bg-[#0A0A0A] text-white'
                                  : 'bg-[#EFEFEF] text-[#333333]'
                              }`}
                            >
                              {invoice.status === 'PAID' && activeStage >= 3 ? (
                                <>
                                  <Check className="w-3 h-3" aria-hidden="true" />
                                  PAID
                                </>
                              ) : (
                                'DRAFT'
                              )}
                            </span>
                          </div>
                          <p className="text-[12px] text-[#686868] mt-1.5">
                            {invoice.email} · Issued {invoice.issued} · Due {invoice.due}
                          </p>
                        </div>

                        <div className="text-left sm:text-right">
                          <p className="text-[11px] uppercase tracking-[0.08em] text-[#686868]">
                            Total amount
                          </p>
                          <p className="text-[28px] font-semibold tracking-[-0.02em] text-[#0A0A0A] tabular-nums">
                            <CountUp to={totals.totalCents / 100} prefix="$" decimals={2} durationMs={650} />
                          </p>
                        </div>
                      </div>

                      {/* Line Items Table */}
                      <div className="pt-4">
                        <div className="grid grid-cols-12 text-[11px] uppercase tracking-[0.08em] text-[#686868] pb-2 border-b border-[#EFEFEF]">
                          <span className="col-span-7">Item &amp; description</span>
                          <span className="col-span-2 text-right">Qty</span>
                          <span className="col-span-3 text-right">Amount</span>
                        </div>

                        <div className="divide-y divide-[#EFEFEF]">
                          {invoice.items.map((item) => (
                            <div key={item.id} className="grid grid-cols-12 py-3.5 items-center gap-2">
                              <div className="col-span-7">
                                <p className="text-[14px] font-medium text-[#0A0A0A]">{item.title}</p>
                                <p className="text-[12px] text-[#686868]">{item.description}</p>
                              </div>
                              <span className="col-span-2 text-right text-[14px] text-[#333333] tabular-nums">
                                {item.quantity}
                              </span>
                              <span className="col-span-3 text-right text-[14px] font-medium text-[#0A0A0A] tabular-nums">
                                {formatCents(item.unitCents * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-[#E6E6E6] pt-4 mt-2 flex flex-col items-end space-y-1.5 text-[13px]">
                          <div className="flex items-center justify-between w-full sm:w-64 text-[#686868]">
                            <span>Subtotal</span>
                            <span className="tabular-nums text-[#0A0A0A]">
                              {formatCents(totals.subtotalCents)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between w-full sm:w-64 text-[#686868]">
                            <span>Tax (0%)</span>
                            <span className="tabular-nums text-[#0A0A0A]">
                              {formatCents(totals.taxCents)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between w-full sm:w-64 pt-1.5 border-t border-[#EFEFEF] font-semibold text-[#0A0A0A]">
                            <span>Total</span>
                            <span className="tabular-nums">{formatCents(totals.totalCents)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Timeline & Server Reconciliation */}
                    <div className="rounded-[14px] border border-[#E6E6E6] bg-white p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#0A0A0A]" aria-hidden="true" />
                          <h4 className="text-[14px] font-semibold text-[#0A0A0A]">
                            Payment timeline &amp; PayPal verification
                          </h4>
                        </div>

                        {invoiceKey === 'settled' && (
                          <div className="flex items-center gap-1.5">
                            {[0, 1, 2, 3].map((stageIdx) => (
                              <button
                                key={stageIdx}
                                type="button"
                                onClick={() => setActiveStage(stageIdx)}
                                className={`h-7 px-2.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer border ${
                                  activeStage === stageIdx
                                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                                    : 'bg-white text-[#686868] border-[#E6E6E6] hover:text-[#0A0A0A]'
                                }`}
                              >
                                Step 0{stageIdx + 1}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <ol className="space-y-4">
                        {visibleTimeline.map((step) => (
                          <li key={step.label} className="flex items-start gap-3.5">
                            <span
                              className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors duration-200 ${
                                step.completed
                                  ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white'
                                  : 'bg-[#F6F6F6] border-[#E6E6E6] text-[#929292]'
                              }`}
                            >
                              {step.completed ? (
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <span
                                  className={`text-[14px] font-medium transition-colors ${
                                    step.completed ? 'text-[#0A0A0A]' : 'text-[#686868]'
                                  }`}
                                >
                                  {step.label}
                                </span>
                                <span className="text-[12px] text-[#929292] tabular-nums">
                                  {step.timestamp}
                                </span>
                              </div>
                              <p className="text-[12px] text-[#686868] mt-0.5">{step.detail}</p>
                            </div>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-5 pt-4 border-t border-[#EFEFEF] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#686868]">
                        <span className="inline-flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          Server-side PDF &amp; webhook reconciliation require configured SMTP/PayPal credentials.
                        </span>
                      </div>
                    </div>
                      </SpotlightCard>
                    </GlareHover>
                  </TiltedCard>
                </motion.div>
              )}
            </AnimatePresence>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
