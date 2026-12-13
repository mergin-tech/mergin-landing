import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface GlassSurfaceProps {
  children: React.ReactNode;
  variant?: 'dark' | 'light';
  specular?: boolean;
  className?: string;
}

export function GlassSurface({
  children,
  variant = 'dark',
  specular = true,
  className = '',
}: GlassSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!specular || reduced) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--glass-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--glass-y', `${e.clientY - rect.top}px`);
  };

  const baseClass =
    variant === 'dark' ? 'glass-surface-dark' : 'glass-surface-light';

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`${baseClass} ${specular ? 'glass-specular' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
