import {
  AnimatedContent,
  BlurText,
  GlareHover,
  SpotlightCard,
  TiltedCard,
} from '../reactbits/index.ts';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Evidence over assumptions',
    body: 'Financial information should be grounded in recorded activity and verifiable evidence.',
    geometry: (
      <svg viewBox="0 0 64 24" className="w-16 h-6" aria-hidden="true">
        <line x1="0" y1="12" x2="64" y2="12" stroke="#E6E6E6" strokeWidth="1" />
        <circle cx="12" cy="12" r="3" fill="#0A0A0A" />
        <circle cx="32" cy="12" r="3" fill="#0A0A0A" />
        <circle cx="52" cy="12" r="3" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    index: '02',
    title: 'Clarity over complexity',
    body: 'Show the important information without unnecessary interface noise.',
    geometry: (
      <svg viewBox="0 0 64 24" className="w-16 h-6" aria-hidden="true">
        <rect x="2" y="5" width="60" height="14" rx="2" fill="none" stroke="#E6E6E6" strokeWidth="1" />
        <line x1="10" y1="12" x2="42" y2="12" stroke="#0A0A0A" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    index: '03',
    title: 'Useful intelligence, not automation theatre',
    body: 'Surface meaningful patterns and context without claiming capabilities the software does not have.',
    geometry: (
      <svg viewBox="0 0 64 24" className="w-16 h-6" aria-hidden="true">
        <path d="M2 18 L20 14 L38 10 L62 6" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
        <line x1="2" y1="20" x2="62" y2="20" stroke="#E6E6E6" strokeWidth="1" />
      </svg>
    ),
  },
  {
    index: '04',
    title: 'Control stays with you',
    body: 'Keep financial decisions and record-changing actions under the user’s control.',
    geometry: (
      <svg viewBox="0 0 64 24" className="w-16 h-6" aria-hidden="true">
        <rect x="24" y="4" width="16" height="16" rx="3" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
        <line x1="0" y1="12" x2="24" y2="12" stroke="#E6E6E6" strokeWidth="1" />
        <line x1="40" y1="12" x2="64" y2="12" stroke="#E6E6E6" strokeWidth="1" />
      </svg>
    ),
  },
];

export function ApproachSection() {
  return (
    <section
      id="approach"
      data-nav-id="approach"
      data-nav-theme="light"
      className="scroll-mt-24 bg-white text-[#0A0A0A] py-20 sm:py-28 lg:py-32 border-b border-[#E6E6E6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <AnimatedContent className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#686868] font-medium mb-4">
              09 · The Mergin Approach
            </p>
            <h2 className="text-[32px] leading-[1.12] sm:text-[42px] lg:text-[48px] lg:leading-[1.08] font-semibold tracking-[-0.03em] text-[#0A0A0A] text-balance">
              Financial intelligence should be transparent.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <BlurText
              text="Every calculation, reconciliation rule and pattern check in Mergin is built to be inspectable — so you always know where a number came from."
              className="text-[16px] leading-[1.65] text-[#686868]"
              animateBy="block"
            />
          </div>
        </AnimatedContent>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {PRINCIPLES.map((principle, idx) => (
            <AnimatedContent key={principle.index} delay={idx * 0.06}>
              <TiltedCard maxTilt={2.2} className="h-full">
                <GlareHover tone="dark" className="h-full rounded-[16px]">
                  <SpotlightCard
                    variant="light"
                    className="h-full rounded-[16px] p-8 sm:p-10 border border-[#E6E6E6] bg-white transition-colors duration-200 hover:border-[#0A0A0A]/30 flex flex-col justify-between gap-8"
                  >
                    <div className="flex flex-col justify-between gap-8 h-full">
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-medium text-[#929292] tabular-nums">
                          {principle.index}
                        </span>
                        {principle.geometry}
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                          {principle.title}
                        </h3>
                        <p className="text-[15px] leading-[1.65] text-[#686868] max-w-md">
                          {principle.body}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </GlareHover>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
