import { BlurText, ScrollFloat, ShinyText } from '../reactbits/index.ts';

const MARQUEE_ITEMS = [
  'INVOICES',
  'PAYMENTS',
  'CASH FLOW',
  'EXPENSES',
  'INTELLIGENCE',
];

export function BrandStatementSection() {
  return (
    <section
      id="statement"
      data-nav-theme="light"
      className="relative bg-white text-[#0A0A0A] border-b border-[#E6E6E6]"
    >
      {/* Subtle tonal bridge from dark hero */}
      <div
        aria-hidden="true"
        className="h-16 sm:h-24 w-full bg-gradient-to-b from-[#0A0A0A] via-[#3A3A3A]/15 to-white"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] tracking-[0.16em] uppercase font-medium mb-6">
              <ShinyText
                text="01 · The Problem With Fragmented Tools"
                variant="light"
              />
            </p>
            <ScrollFloat
              as="h2"
              className="text-[32px] leading-[1.12] sm:text-[48px] lg:text-[58px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance"
            >
              Running a business is complicated. Your finances shouldn&apos;t be.
            </ScrollFloat>
          </div>

          <div className="lg:col-span-4">
            <BlurText
              text="Financial information often lives across disconnected tools, invoices, transactions and spreadsheets. Mergin brings those moving parts into one workspace, helping you understand what has happened and what may be coming next."
              className="text-[16px] leading-[1.68] text-[#686868]"
              animateBy="block"
              delay={0.08}
            />
          </div>
        </div>
      </div>

      {/* Restrained editorial ticker */}
      <div className="border-t border-[#E6E6E6] bg-[#F6F6F6] overflow-hidden py-4">
        <div className="animate-mergin-marquee" aria-hidden="true">
          {[0, 1, 2, 3].map((repeatIndex) => (
            <div key={repeatIndex} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${repeatIndex}-${item}`}
                  className="inline-flex items-center text-[11px] tracking-[0.22em] font-medium text-[#686868] px-6 whitespace-nowrap"
                >
                  {item}
                  <span className="ml-12 text-[#929292]" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
