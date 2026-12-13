import { useRef } from 'react';
import {
  gsap,
  SplitText,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';

interface ScrollFloatProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  scrub?: number | boolean;
}

export function ScrollFloat({
  children,
  className = '',
  as = 'h2',
  scrub = 0.65,
}: ScrollFloatProps) {
  const elRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion() || !elRef.current) return;

      const split = new SplitText(elRef.current, { type: 'words' });
      gsap.from(split.words, {
        opacity: 0.16,
        y: 16,
        scale: 0.985,
        stagger: 0.035,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: elRef.current,
          start: 'top 82%',
          end: 'top 32%',
          scrub,
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: elRef, dependencies: [children] },
  );

  const Tag = as;
  return (
    <Tag ref={elRef} className={className}>
      {children}
    </Tag>
  );
}
