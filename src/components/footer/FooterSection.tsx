import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';
import { AnimatedContent, GlassSurface } from '../reactbits/index.ts';

interface FooterSectionProps {
  onNavigate: (sectionId: string) => void;
}

type LegalModal = 'privacy' | 'terms' | null;

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [legalModal, setLegalModal] = useState<LegalModal>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  return (
    <>
      <footer
        data-nav-theme="light"
        className="bg-[#F6F6F6] text-[#0A0A0A] py-16 sm:py-20"
      >
        <AnimatedContent className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-[#E6E6E6]">
            <div className="space-y-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('top');
                }}
                aria-label="Back to top"
                className="inline-block"
              >
                <img
                  src="/brand/mergin-logo.webp"
                  alt="MERGIN"
                  width={480}
                  height={102}
                  className="h-6 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <p className="text-[14px] text-[#686868]">Finance, without the noise.</p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] font-medium text-[#333333]"
            >
              <a
                href="#product"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('product');
                }}
                className="mergin-link-underline hover:text-[#0A0A0A] transition-colors whitespace-nowrap"
              >
                Product
              </a>
              <a
                href="https://github.com/sourya2007/Mergin"
                target="_blank"
                rel="noopener noreferrer"
                className="mergin-link-underline hover:text-[#0A0A0A] transition-colors whitespace-nowrap"
              >
                GitHub
              </a>
              <a
                href="https://mergin.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mergin-link-underline hover:text-[#0A0A0A] transition-colors whitespace-nowrap"
              >
                Live demo
              </a>
              <a
                href="#waitlist"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('waitlist');
                }}
                className="mergin-link-underline hover:text-[#0A0A0A] transition-colors whitespace-nowrap"
              >
                Join the waitlist
              </a>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="mergin-link-underline hover:text-[#0A0A0A] transition-colors whitespace-nowrap cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="mergin-link-underline hover:text-[#0A0A0A] transition-colors whitespace-nowrap cursor-pointer"
              >
                Terms
              </button>
            </nav>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#686868]">
            <p>© {new Date().getFullYear()} MERGIN. Merge. Manage. Margin.</p>
            <p>All product preview figures represent the seeded Northstar Creative demonstration workspace.</p>
          </div>
        </AnimatedContent>
      </footer>

      <AnimatePresence>
        {legalModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLegalModal(null)}
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full"
            >
              <GlassSurface
                variant="light"
                specular={false}
                className="rounded-2xl p-6 sm:p-8 space-y-4 text-[#0A0A0A]"
              >
                <div className="flex items-center justify-between border-b border-[#E6E6E6] pb-4">
                  <h3 id="legal-modal-title" className="text-[18px] font-semibold tracking-[-0.015em]">
                    {legalModal === 'privacy' ? 'Early-Access Privacy Notice' : 'Early-Access Terms'}
                  </h3>
                  <button
                    type="button"
                    aria-label="Close dialog"
                    onClick={() => setLegalModal(null)}
                    className="w-8 h-8 rounded-lg border border-[#E6E6E6] bg-white flex items-center justify-center hover:bg-[#F6F6F6] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {legalModal === 'privacy' ? (
                  <div className="space-y-3 text-[14px] leading-[1.65] text-[#686868]">
                    <p>
                      Information submitted through the Mergin waitlist form (your email address, and
                      optional name or business name) is stored solely in the server&apos;s waitlist
                      SQLite database for early-access communications.
                    </p>
                    <p>
                      We do not sell, rent or share waitlist entries with third parties, and we do not
                      display subscriber counts or personal data publicly.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 text-[14px] leading-[1.65] text-[#686868]">
                    <p>
                      Joining the early-access list indicates interest in future Mergin releases and
                      does not create a commercial service agreement or guarantee access on a specific
                      date.
                    </p>
                    <p>
                      Interactive product previews on this site reflect the seeded Northstar Creative
                      demonstration dataset. Live PayPal, email and AI capabilities in Mergin require
                      configured server-side credentials.
                    </p>
                  </div>
                )}
              </GlassSurface>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
