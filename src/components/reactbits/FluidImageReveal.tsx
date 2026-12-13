import { useRef } from 'react';
import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface FluidImageRevealProps {
  children: React.ReactNode;
  className?: string;
  triggerKey?: string;
  scrollTriggered?: boolean;
}

/**
 * Lightweight CSS/SVG clip-path & contrast reveal adapted from OriginKit Fluid Image Reveal
 * without heavy WebGL shaders.
 */
export function FluidImageReveal({
  children,
  className = '',
  triggerKey = 'default',
  scrollTriggered = false,
}: FluidImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion() || reduced || !wrapRef.current) return;

      const el = wrapRef.current;

      gsap.fromTo(
        el,
        {
          clipPath: 'inset(6% 2% 8% 2% round 16px)',
          scale: 1.028,
          filter: 'contrast(1.06) brightness(0.96)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          scale: 1,
          filter: 'contrast(1) brightness(1)',
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,filter',
          ...(scrollTriggered
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 84%',
                  once: true,
                },
              }
            : {}),
        },
      );
    },
    { scope: wrapRef, dependencies: [triggerKey, reduced, scrollTriggered] },
  );

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
