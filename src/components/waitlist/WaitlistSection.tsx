import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls } from 'motion/react';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { gsap, prefersReducedMotion, registerGsapPlugins } from '../../animations/gsapConfig.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import { ArchitecturalMonogram } from '../motion/ArchitecturalMonogram.tsx';
import { MagneticButton } from '../motion/MagneticButton.tsx';
import {
  AnimatedContent,
  BlurText,
  DotGrid,
  GlassSurface,
  ShinyText,
  SpotlightCard,
} from '../reactbits/index.ts';

const clientWaitlistSchema = z.object({
  name: z.string().trim().max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(254, 'Email address is too long.')
    .email('Enter a valid email address.'),
  businessName: z.string().trim().max(160, 'Business name must be 160 characters or fewer.'),
});

type SubmitState = 'idle' | 'submitting' | 'success' | 'duplicate' | 'error';

export function WaitlistSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const reduced = useReducedMotion();
  const shakeControls = useAnimationControls();

  const sectionRef = useRef<HTMLElement>(null);
  const checkPathRef = useRef<SVGPathElement>(null);

  const triggerShake = () => {
    if (reduced) return;
    void shakeControls.start({
      x: [0, -6, 6, -4, 4, 0],
      transition: { duration: 0.34, ease: 'easeInOut' },
    });
  };

  useEffect(() => {
    registerGsapPlugins();
    if (submitState !== 'success' && submitState !== 'duplicate') return;
    if (prefersReducedMotion() || !checkPathRef.current) return;

    const path = checkPathRef.current;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 0.55,
      ease: 'power2.out',
      delay: 0.08,
    });
  }, [submitState]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedbackMessage('');

    const validated = clientWaitlistSchema.safeParse({ name, email, businessName });
    if (!validated.success) {
      setSubmitState('error');
      setFeedbackMessage(validated.error.issues[0]?.message ?? 'Enter a valid email address.');
      triggerShake();
      return;
    }

    setSubmitState('submitting');

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: validated.data.name,
          email: validated.data.email,
          businessName: validated.data.businessName,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        status?: 'created' | 'already_registered';
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState('error');
        setFeedbackMessage(data.error ?? 'Unable to join the waitlist right now. Please try again.');
        triggerShake();
        return;
      }

      if (data.status === 'already_registered') {
        setSubmitState('duplicate');
        setFeedbackMessage(
          data.message ?? "You're already on the list. We'll keep you updated.",
        );
      } else {
        setSubmitState('success');
        setFeedbackMessage(data.message ?? "You're on the list.");
      }
    } catch {
      setSubmitState('error');
      setFeedbackMessage('Network error while saving your request. Please try again.');
      triggerShake();
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setBusinessName('');
    setWebsite('');
    setSubmitState('idle');
    setFeedbackMessage('');
  };

  const isSubmitted = submitState === 'success' || submitState === 'duplicate';

  return (
    <section
      id="waitlist"
      data-nav-theme="dark"
      ref={sectionRef}
      className="scroll-mt-24 relative bg-[#0A0A0A] text-white py-24 sm:py-32 lg:py-36 overflow-hidden border-b border-white/10 dark-surface"
    >
      <DotGrid className="absolute inset-0 opacity-45" tone="dark" />

      {/* Subtle architectural M background motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[18%] -bottom-[15%] w-[110vw] sm:w-[75vw] max-w-[920px]"
      >
        <ArchitecturalMonogram className="w-full h-auto" opacity={0.1} />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Prompt */}
          <AnimatedContent className="lg:col-span-6 space-y-6">
            <p className="text-[11px] tracking-[0.16em] uppercase font-medium">
              <ShinyText text="10 · Early Access" variant="dark" />
            </p>
            <h2 className="text-[36px] leading-[1.08] sm:text-[48px] lg:text-[56px] lg:leading-[1.05] font-semibold tracking-[-0.03em] text-white text-balance">
              A clearer way to run your finances is coming.
            </h2>
            <BlurText
              text="Be among the first to experience Mergin. Join the early-access list and stay informed as we get ready to launch."
              className="text-[16px] sm:text-[18px] leading-[1.65] text-[#B5B5B5] max-w-xl"
              animateBy="block"
            />
          </AnimatedContent>

          {/* Waitlist Liquid Glass Card / Conversion Flow */}
          <AnimatedContent delay={0.08} className="lg:col-span-6">
            <motion.div animate={shakeControls}>
              <GlassSurface variant="dark" className="rounded-[20px]">
                <SpotlightCard variant="dark" className="rounded-[20px] p-6 sm:p-10">
                  {isSubmitted ? (
                    <motion.div
                      key="waitlist-submitted"
                      role="status"
                      aria-live="polite"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="py-6 space-y-6"
                    >
                      <div className="w-12 h-12 rounded-full border border-white/30 bg-white/8 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
                          <path
                            ref={checkPathRef}
                            d="M5 13l4 4L19 7"
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-[28px] font-semibold tracking-[-0.025em] text-white">
                          {submitState === 'duplicate' ? "You're already on the list." : "You're on the list."}
                        </h3>
                        <p className="text-[15px] leading-[1.6] text-[#B5B5B5]">
                          {submitState === 'duplicate'
                            ? feedbackMessage
                            : "Thanks for your interest in Mergin. We'll be in touch."}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-[12px] text-[#929292]">
                          Recorded for {email.trim().toLowerCase()}
                        </span>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="text-[13px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white cursor-pointer"
                        >
                          Register another email
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form key="waitlist-form" onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Honeypot field hidden from human users */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="waitlist-website">Website</label>
                      <input
                        id="waitlist-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-name"
                        className="block text-[13px] font-medium text-[#E6E6E6] mb-2"
                      >
                        Name <span className="text-[#929292] font-normal">(optional)</span>
                      </label>
                      <input
                        id="waitlist-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Maya Chen"
                        className="w-full h-12 px-4 rounded-xl bg-[#0A0A0A]/75 border border-white/15 text-[14px] text-white placeholder:text-[#686868] transition-all duration-200 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-email"
                        className="block text-[13px] font-medium text-[#E6E6E6] mb-2"
                      >
                        Email address <span className="text-[#929292] font-normal">(required)</span>
                      </label>
                      <input
                        id="waitlist-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (submitState === 'error') {
                            setSubmitState('idle');
                            setFeedbackMessage('');
                          }
                        }}
                        placeholder="maya@northstar.example"
                        aria-invalid={submitState === 'error'}
                        aria-describedby={submitState === 'error' ? 'waitlist-error' : undefined}
                        className="w-full h-12 px-4 rounded-xl bg-[#0A0A0A]/75 border border-white/15 text-[14px] text-white placeholder:text-[#686868] transition-all duration-200 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-business"
                        className="block text-[13px] font-medium text-[#E6E6E6] mb-2"
                      >
                        Business name <span className="text-[#929292] font-normal">(optional)</span>
                      </label>
                      <input
                        id="waitlist-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Northstar Creative"
                        className="w-full h-12 px-4 rounded-xl bg-[#0A0A0A]/75 border border-white/15 text-[14px] text-white placeholder:text-[#686868] transition-all duration-200 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/15"
                      />
                    </div>

                    {submitState === 'error' && feedbackMessage && (
                      <div
                        id="waitlist-error"
                        role="alert"
                        className="rounded-xl border border-white/25 bg-[#1F1F1F] px-4 py-3 flex items-center gap-2.5 text-[13px] text-white"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 text-white" aria-hidden="true" />
                        <span>{feedbackMessage}</span>
                      </div>
                    )}

                    <div className="pt-2 space-y-3">
                      <MagneticButton
                        type="submit"
                        variant="primary-light"
                        disabled={submitState === 'submitting'}
                        className="w-full"
                      >
                        {submitState === 'submitting' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            <span>Saving your request...</span>
                          </>
                        ) : (
                          <>
                            <span>Get early access</span>
                            <ArrowRight
                              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </MagneticButton>

                      <p className="text-[12px] text-[#929292] text-center">
                        No noise. Just meaningful updates about Mergin.
                      </p>
                    </div>
                  </form>
                )}
              </SpotlightCard>
            </GlassSurface>
            </motion.div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
