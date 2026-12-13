import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface SpotlightCardProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

export function SpotlightCard({
  children,
  variant = 'light',
  className = '',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  const spotlightGradient =
    variant === 'dark'
      ? `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(255, 255, 255, 0.085), transparent 60%)`
      : `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(10, 10, 10, 0.04), transparent 60%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: spotlightGradient,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
