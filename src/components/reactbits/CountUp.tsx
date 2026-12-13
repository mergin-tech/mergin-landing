import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface CountUpProps {
  to: number;
  from?: number;
  durationMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  separator?: string;
  className?: string;
}

function formatNumber(value: number, decimals: number, separator: string): string {
  const fixed = Math.abs(value).toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  const sign = value < 0 ? '-' : '';
  return decPart !== undefined ? `${sign}${withCommas}.${decPart}` : `${sign}${withCommas}`;
}

export function CountUp({
  to,
  from,
  durationMs = 850,
  decimals = 2,
  prefix = '',
  suffix = '',
  separator = ',',
  className = '',
}: CountUpProps) {
  const reduced = useReducedMotion();
  const elRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const prevTargetRef = useRef(to);
  const [displayValue, setDisplayValue] = useState<number>(to);

  useEffect(() => {
    if (reduced) {
      setDisplayValue(to);
      prevTargetRef.current = to;
      return;
    }

    const startAnimation = (startVal: number, endVal: number) => {
      const startTime = performance.now();
      let rafId = 0;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Cubic ease-out for restrained financial settling
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startVal + (endVal - startVal) * eased;
        setDisplayValue(current);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(endVal);
        }
      };

      rafId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(rafId);
    };

    if (hasAnimatedRef.current) {
      const startVal = prevTargetRef.current;
      prevTargetRef.current = to;
      return startAnimation(startVal, to);
    }

    const node = elRef.current;
    if (!node) return;

    let cancelAnim: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const initialStart = from ?? to * 0.72;
          prevTargetRef.current = to;
          cancelAnim = startAnimation(initialStart, to);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnim?.();
    };
  }, [to, from, durationMs, reduced]);

  const absFormatted = formatNumber(Math.abs(displayValue), decimals, separator);
  const signPrefix = displayValue < 0 ? '-' : '';

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {signPrefix}
      {prefix}
      {absFormatted}
      {suffix}
    </span>
  );
}
