import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  duration?: number;
  delay?: number;
  scale?: number;
  className?: string;
}

export function AnimatedContent({
  children,
  distance = 20,
  direction = 'vertical',
  reverse = false,
  duration = 0.6,
  delay = 0,
  scale = 1,
  className = '',
}: AnimatedContentProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const offset = reverse ? -distance : distance;
  const initialPos =
    direction === 'vertical' ? { y: offset, x: 0 } : { x: offset, y: 0 };

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...initialPos, scale }}
      animate={
        visible
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, ...initialPos, scale }
      }
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
