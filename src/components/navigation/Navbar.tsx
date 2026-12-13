import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  introVisible?: boolean;
}

const NAV_LINKS = [
  { id: 'product', label: 'Product' },
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'approach', label: 'Our approach' },
];

export function Navbar({ onNavigate, introVisible = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [surfaceTone, setSurfaceTone] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const updateNavAppearance = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      const probeY = 56;
      const themedSections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let matchedTone: 'dark' | 'light' = 'dark';
      let matchedSection = '';

      themedSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const tone = section.dataset.navTheme;
          if (tone === 'light' || tone === 'dark') {
            matchedTone = tone;
          }
          if (section.dataset.navId) {
            matchedSection = section.dataset.navId;
          }
        }
      });

      setSurfaceTone(matchedTone);
      setActiveSection(matchedSection);
    };

    updateNavAppearance();
    window.addEventListener('scroll', updateNavAppearance, { passive: true });
    window.addEventListener('resize', updateNavAppearance, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavAppearance);
      window.removeEventListener('resize', updateNavAppearance);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const isDarkSurface = surfaceTone === 'dark';

  const containerShellClass = scrolled
    ? `max-w-[1160px] mx-auto rounded-2xl px-4 sm:px-5 h-14 ${
        isDarkSurface ? 'glass-nav-dark' : 'glass-nav-light'
      }`
    : `max-w-[1440px] mx-auto px-5 sm:px-8 h-16 border-b backdrop-blur-xl ${
        isDarkSurface ? 'border-white/10 bg-[#0A0A0A]/55' : 'border-[#E6E6E6] bg-white/70'
      }`;

  const linkColorClass = isDarkSurface
    ? 'text-[#B8B8B8] hover:text-white'
    : 'text-[#686868] hover:text-[#0A0A0A]';

  const ctaClass = isDarkSurface
    ? 'bg-white text-[#0A0A0A] hover:bg-[#EAEAEA] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]'
    : 'bg-[#0A0A0A] text-white hover:bg-[#222222] shadow-[0_6px_18px_-8px_rgba(10,10,10,0.45)]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[padding,opacity,transform] duration-500 ease-out pointer-events-none ${
          scrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
        } ${introVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'} ${
          isDarkSurface ? 'dark-surface' : ''
        }`}
      >
        <div
          className={`${
            introVisible ? 'pointer-events-auto' : 'pointer-events-none'
          } flex items-center justify-between gap-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${containerShellClass}`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('top');
            }}
            aria-label="MERGIN home"
            className="inline-flex items-center shrink-0 focus-visible:outline-offset-4"
          >
            <img
              src={isDarkSurface ? '/brand/mergin-logo-white.webp' : '/brand/mergin-logo.webp'}
              alt="MERGIN"
              width={480}
              height={102}
              className="h-5 sm:h-[21px] w-auto object-contain select-none transition-opacity duration-200"
              referrerPolicy="no-referrer"
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-xl text-[13px] font-medium tracking-[-0.005em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? isDarkSurface
                        ? 'text-white'
                        : 'text-[#0A0A0A]'
                      : linkColorClass
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={reduced ? undefined : 'mergin-nav-active'}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-xl ${
                        isDarkSurface
                          ? 'bg-white/12 border border-white/15'
                          : 'bg-[#0A0A0A]/6 border border-[#0A0A0A]/10'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 mergin-link-underline">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('waitlist')}
              className={`hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-xl text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] cursor-pointer mergin-glare-target ${
                isDarkSurface ? 'mergin-glare-dark' : ''
              } ${ctaClass}`}
            >
              <span className="mergin-glare-beam" aria-hidden="true" />
              <span className="relative z-10">Join the waitlist</span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors cursor-pointer ${
                isDarkSurface
                  ? 'border-white/15 text-white hover:bg-white/10'
                  : 'border-[#E6E6E6] text-[#0A0A0A] hover:bg-[#F6F6F6]'
              }`}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/96 backdrop-blur-xl text-white flex flex-col justify-between px-6 pt-24 pb-8 md:hidden dark-surface"
          >
            <nav aria-label="Mobile sections" className="flex flex-col border-t border-white/12">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="flex items-center justify-between py-5 border-b border-white/12 text-[22px] font-medium tracking-[-0.02em] text-white hover:text-[#B8B8B8] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-[12px] text-[#686868] tabular-nums">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => handleLinkClick('waitlist')}
                className="w-full h-12 rounded-xl bg-white text-[#0A0A0A] text-[14px] font-medium cursor-pointer hover:bg-[#EAEAEA] transition-colors"
              >
                Join the waitlist →
              </button>
              <p className="text-[12px] text-[#929292] text-center">
                MERGIN — Merge. Manage. Margin.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
