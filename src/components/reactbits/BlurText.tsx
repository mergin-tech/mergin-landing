import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stepDelay?: number;
  as?: 'p' | 'span' | 'h2' | 'h3';
  animateBy?: 'words' | 'block';
  immediate?: boolean;
}

export function BlurText({
  text,
  className = '',
  delay = 0,
  stepDelay = 0.03,
  as = 'p',
  animateBy = 'words',
  immediate = false,
}: BlurTextProps) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLParagraphElement & HTMLSpanElement & HTMLHeadingElement>(null);
  const [inView, setInView] = useState(immediate || reduced);

  useEffect(() => {
    if (immediate || reduced) {
      setInView(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, reduced]);

  const Tag = as;

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  if (animateBy === 'block') {
    const MotionTag = motion[Tag];
    return (
      <MotionTag
        ref={containerRef}
        className={className}
        initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
        animate={
          inView
            ? { opacity: 1, filter: 'blur(0px)', y: 0 }
            : { opacity: 0, filter: 'blur(8px)', y: 12 }
        }
        transition={{
          duration: 0.65,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {text}
      </MotionTag>
    );
  }

  const words = text.split(' ');

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${index}-${word}`}
          className="inline-block will-change-[transform,opacity,filter]"
          initial={{ opacity: 0, filter: 'blur(7px)', y: 10 }}
          animate={
            inView
              ? { opacity: 1, filter: 'blur(0px)', y: 0 }
              : { opacity: 0, filter: 'blur(7px)', y: 10 }
          }
          transition={{
            duration: 0.5,
            delay: delay + index * stepDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
