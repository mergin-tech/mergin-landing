import { useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig.ts';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?:
    | 'primary-light'
    | 'primary-dark'
    | 'secondary-dark'
    | 'secondary-light'
    | 'glass-dark';
  className?: string;
  ariaLabel?: string;
  magneticStrength?: number;
}

export function MagneticButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary-light',
  className = '',
  ariaLabel,
  magneticStrength = 0.16,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || prefersReducedMotion()) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = btnRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * magneticStrength;
    const relY = (e.clientY - rect.top - rect.height / 2) * (magneticStrength + 0.02);

    el.style.setProperty('--glass-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--glass-y', `${e.clientY - rect.top}px`);

    gsap.to(el, {
      x: relX,
      y: relY,
      duration: 0.25,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.42,
      ease: 'power3.out',
    });
  };

  const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    'primary-light':
      'bg-white text-[#0A0A0A] hover:bg-[#EAEAEA] border border-white mergin-glare-target mergin-glare-dark',
    'primary-dark':
      'bg-[#0A0A0A] text-white hover:bg-[#222222] border border-[#0A0A0A] mergin-glare-target',
    'secondary-dark':
      'bg-transparent text-white border border-white/25 hover:border-white/60 hover:bg-white/8 mergin-glare-target',
    'secondary-light':
      'bg-white text-[#0A0A0A] border border-[#E6E6E6] hover:bg-[#F6F6F6] hover:border-[#0A0A0A]/40 mergin-glare-target mergin-glare-dark',
    'glass-dark':
      'glass-cta-dark glass-specular text-white hover:border-white/45 mergin-glare-target',
  };

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      className={`group relative inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.985] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
    >
      <span className="mergin-glare-beam" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </button>
  );
}
