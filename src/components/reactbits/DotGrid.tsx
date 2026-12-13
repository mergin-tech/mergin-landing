import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion.ts';

interface DotGridProps {
  className?: string;
  tone?: 'dark' | 'light';
  interactive?: boolean;
}

export function DotGrid({
  className = '',
  tone = 'dark',
  interactive = true,
}: DotGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!interactive || reduced) return;
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let isDestroyed = false;

    let width = 0;
    let height = 0;
    const spacing = 28;
    const radiusInfluence = 185;

    const pointer = { x: -9999, y: -9999, active: false };
    const smoothPointer = { x: -9999, y: -9999, strength: 0 };

    const rgb = tone === 'dark' ? '255, 255, 255' : '10, 10, 10';
    const baseAlpha = tone === 'dark' ? 0.14 : 0.12;
    const peakAlpha = tone === 'dark' ? 0.52 : 0.42;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStaticOrFrame();
    };

    const drawStaticOrFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width % spacing) * 0.5;
      const offsetY = (height % spacing) * 0.5;
      const cx = width * 0.5;
      const cy = height * 0.45;
      const rx = Math.max(1, width * 0.44);
      const ry = Math.max(1, height * 0.42);

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * spacing;
        const dyMask = (y - cy) / ry;
        const dy2 = dyMask * dyMask;

        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const dxMask = (x - cx) / rx;
          const ellDist = Math.sqrt(dxMask * dxMask + dy2);
          if (ellDist >= 1.12) continue;

          const vignette =
            ellDist <= 0.42 ? 1 : Math.max(0, 1 - (ellDist - 0.42) / 0.7);

          let boost = 0;
          if (smoothPointer.strength > 0.01) {
            const dx = x - smoothPointer.x;
            const dy = y - smoothPointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusInfluence * radiusInfluence) {
              const t = 1 - Math.sqrt(distSq) / radiusInfluence;
              boost = t * t * smoothPointer.strength;
            }
          }

          const alpha = (baseAlpha + (peakAlpha - baseAlpha) * boost) * vignette;
          if (alpha <= 0.01) continue;

          const radius = 1 + boost * 0.85;
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      rafId = 0;
      if (isDestroyed || !isVisible) return;

      const targetStrength = pointer.active ? 1 : 0;
      smoothPointer.strength += (targetStrength - smoothPointer.strength) * 0.14;

      if (pointer.active) {
        if (smoothPointer.x < -1000) {
          smoothPointer.x = pointer.x;
          smoothPointer.y = pointer.y;
        } else {
          smoothPointer.x += (pointer.x - smoothPointer.x) * 0.2;
          smoothPointer.y += (pointer.y - smoothPointer.y) * 0.2;
        }
      }

      drawStaticOrFrame();

      const stillSettling =
        pointer.active ||
        smoothPointer.strength > 0.015 ||
        Math.abs(pointer.x - smoothPointer.x) > 0.5 ||
        Math.abs(pointer.y - smoothPointer.y) > 0.5;

      if (stillSettling && pointer.active) {
        rafId = window.requestAnimationFrame(tick);
      } else if (smoothPointer.strength > 0.015) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId && isVisible && !isDestroyed) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) {
        if (pointer.active) {
          pointer.active = false;
          scheduleTick();
        }
        return;
      }
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      scheduleTick();
    };

    const onWindowLeave = () => {
      pointer.active = false;
      scheduleTick();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (!isVisible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (isVisible) {
          drawStaticOrFrame();
        }
      },
      { threshold: 0.01 },
    );

    io.observe(container);
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onWindowLeave);

    return () => {
      isDestroyed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseleave', onWindowLeave);
    };
  }, [interactive, reduced, tone]);

  const dotColor =
    tone === 'dark' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(10, 10, 10, 0.12)';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {/* Static CSS fallback shown on mobile, coarse pointers, and reduced motion */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 75% 70% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 45%, black 35%, transparent 100%)',
        }}
      />
      {reduced || !interactive ? (
        <div
          className="hidden md:block absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
            maskImage:
              'radial-gradient(ellipse 75% 70% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 70% at 50% 45%, black 35%, transparent 100%)',
          }}
        />
      ) : (
        <canvas ref={canvasRef} className="hidden md:block w-full h-full" />
      )}
    </div>
  );
}
