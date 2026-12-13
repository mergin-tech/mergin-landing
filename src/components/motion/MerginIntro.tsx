import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
  useGSAP,
} from '../../animations/gsapConfig.ts';
import {
  computeMonogramHandoffTransform,
  getIntroPreset,
} from '../../utils/introGeometry.ts';
import {
  ArchitecturalMonogram,
  MERGIN_MONOGRAM_PATHS,
  MONOGRAM_VIEWBOX,
} from './ArchitecturalMonogram.tsx';

interface MerginIntroProps {
  onReveal: () => void;
  onComplete: () => void;
}

interface StageBounds {
  width: number;
  height: number;
  initialScale: number;
  targetX: number;
  targetY: number;
}

const DEFAULT_ASPECT = 760 / 1200;

export function MerginIntro({ onReveal, onComplete }: MerginIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const blurWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const depthGroupRef = useRef<HTMLDivElement>(null);
  const frontFaceRef = useRef<HTMLDivElement>(null);
  const ghostFaceRef = useRef<HTMLDivElement>(null);
  const sweepGroupRef = useRef<SVGGElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  const revealCalledRef = useRef(false);
  const completeCalledRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const [reduced] = useState(() => prefersReducedMotion());
  const [viewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  );
  const preset = useMemo(() => getIntroPreset(viewportWidth), [viewportWidth]);

  const [stageBounds, setStageBounds] = useState<StageBounds>(() => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
    const fallbackWidth = Math.min(1040, Math.round(vw * 0.68));
    const fallbackHeight = Math.round(fallbackWidth * DEFAULT_ASPECT);
    return {
      width: fallbackWidth,
      height: fallbackHeight,
      initialScale: Math.min(1, preset.centerWidth / Math.max(1, fallbackWidth)),
      targetX: Math.round(vw * 0.22),
      targetY: Math.round(vh * 0.22),
    };
  });

  const triggerReveal = useCallback(() => {
    if (revealCalledRef.current) return;
    revealCalledRef.current = true;
    onReveal();
  }, [onReveal]);

  const triggerComplete = useCallback(() => {
    triggerReveal();
    if (completeCalledRef.current) return;
    completeCalledRef.current = true;
    onComplete();
  }, [onComplete, triggerReveal]);

  const handleSkip = useCallback(() => {
    timelineRef.current?.kill();
    triggerReveal();

    if (!rootRef.current || prefersReducedMotion()) {
      triggerComplete();
      return;
    }

    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.24,
      ease: 'power2.out',
      onComplete: triggerComplete,
    });
  }, [triggerComplete, triggerReveal]);

  // Escape key & failsafe timeout so a visitor is never trapped on the intro overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const failsafeTimer = window.setTimeout(() => {
      triggerComplete();
    }, 3900);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(failsafeTimer);
    };
  }, [handleSkip, triggerComplete]);

  useGSAP(
    () => {
      registerGsapPlugins();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targetEl = document.getElementById('hero-monogram-target');

      let measuredBounds: StageBounds = stageBounds;
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 10 && rect.height > 10) {
          const handoff = computeMonogramHandoffTransform(
            rect,
            vw,
            vh,
            preset.centerWidth,
          );
          measuredBounds = {
            width: rect.width,
            height: rect.height,
            initialScale: handoff.initialScale,
            targetX: handoff.targetX,
            targetY: handoff.targetY,
          };
          setStageBounds(measuredBounds);
        }
      }

      if (
        !stageRef.current ||
        !backdropRef.current ||
        !blurWrapRef.current ||
        !frontFaceRef.current ||
        !ghostFaceRef.current
      ) {
        triggerComplete();
        return;
      }

      gsap.set(stageRef.current, {
        width: measuredBounds.width,
        height: measuredBounds.height,
        marginLeft: -measuredBounds.width / 2,
        marginTop: -measuredBounds.height / 2,
      });

      if (reduced) {
        gsap.set(stageRef.current, {
          x: 0,
          y: 0,
          scale: measuredBounds.initialScale,
          opacity: 0,
        });
        gsap.set(ghostFaceRef.current, { opacity: 0 });
        if (depthGroupRef.current) {
          gsap.set(depthGroupRef.current, { opacity: 0 });
        }

        const tl = gsap.timeline({ onComplete: triggerComplete });
        timelineRef.current = tl;

        tl.to(stageRef.current, { opacity: 1, duration: 0.18, ease: 'power2.out' }, 0)
          .add(() => triggerReveal(), 0.28)
          .to(backdropRef.current, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 0.28)
          .to(stageRef.current, { opacity: 0, duration: 0.24, ease: 'power2.out' }, 0.28);
        return;
      }

      // Initial concealed 3D orientation before Phase 01 emergence
      gsap.set(stageRef.current, {
        x: 0,
        y: 0,
        z: -60,
        scale: measuredBounds.initialScale * 0.72,
        rotationY: -54,
        rotationX: 11,
        rotationZ: -7,
        opacity: 0,
        transformOrigin: '50% 50%',
        force3D: true,
      });

      gsap.set(blurWrapRef.current, { filter: 'blur(7px)' });
      gsap.set(frontFaceRef.current, { opacity: 1 });
      gsap.set(ghostFaceRef.current, { opacity: 0 });
      if (depthGroupRef.current) {
        gsap.set(depthGroupRef.current, { opacity: 0.9 });
      }
      if (sweepGroupRef.current) {
        gsap.set(sweepGroupRef.current, { x: -1250 });
      }

      const tl = gsap.timeline({
        onComplete: triggerComplete,
      });
      timelineRef.current = tl;

      // Phase 01 — Initial Appearance (0.00s -> 0.42s)
      tl.to(
        stageRef.current,
        {
          opacity: 1,
          scale: measuredBounds.initialScale,
          z: 0,
          rotationY: 0,
          rotationX: 4,
          rotationZ: 0,
          duration: 0.42,
          ease: 'power3.out',
        },
        0,
      ).to(
        blurWrapRef.current,
        {
          filter: 'blur(0px)',
          duration: 0.36,
          ease: 'power2.out',
          clearProps: 'filter',
        },
        0,
      );

      if (skipBtnRef.current) {
        tl.fromTo(
          skipBtnRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.32, ease: 'power2.out' },
          0.18,
        );
      }

      // Phase 02 — Smooth 360-degree 3D Y-axis rotation + subtle X tilt & specular light sweep (0.42s -> 1.40s)
      tl.to(
        stageRef.current,
        {
          rotationY: 360,
          duration: 0.98,
          ease: 'power2.inOut',
        },
        0.42,
      )
        .to(
          stageRef.current,
          {
            rotationX: 11,
            rotationZ: 3.5,
            z: 46,
            duration: 0.46,
            ease: 'sine.inOut',
          },
          0.42,
        )
        .to(
          stageRef.current,
          {
            rotationX: 2,
            rotationZ: 0,
            z: 0,
            duration: 0.52,
            ease: 'sine.out',
          },
          0.88,
        );

      if (sweepGroupRef.current) {
        tl.to(
          sweepGroupRef.current,
          {
            x: 1320,
            duration: 0.84,
            ease: 'power2.inOut',
          },
          0.52,
        );
      }

      // Phase 03 — Expansion, translation into lower-right hero target & graphite transition (1.28s -> 2.16s)
      // Completes 100% before Phase 4 crossfade begins so there is zero positional drift during handoff
      tl.to(
        stageRef.current,
        {
          x: measuredBounds.targetX,
          y: measuredBounds.targetY,
          z: 0,
          scale: 1,
          rotationX: 0,
          rotationZ: 0,
          duration: 0.88,
          ease: 'power3.inOut',
        },
        1.28,
      );

      if (depthGroupRef.current) {
        tl.to(
          depthGroupRef.current,
          {
            opacity: 0,
            duration: 0.38,
            ease: 'power2.out',
          },
          1.3,
        );
      }

      tl.to(
        frontFaceRef.current,
        {
          opacity: 0,
          duration: 0.62,
          ease: 'power2.inOut',
        },
        1.38,
      ).to(
        ghostFaceRef.current,
        {
          opacity: 1,
          duration: 0.56,
          ease: 'power2.out',
        },
        1.42,
      );

      // Phase 04 — Seamless hero reveal & lockstep backdrop+ghost fadeout (2.16s -> 2.62s)
      tl.add(() => {
        triggerReveal();
      }, 2.16);

      if (skipBtnRef.current) {
        tl.to(
          skipBtnRef.current,
          {
            opacity: 0,
            duration: 0.2,
            ease: 'power2.out',
          },
          2.1,
        );
      }

      tl.to(
        [backdropRef.current, stageRef.current],
        {
          opacity: 0,
          duration: 0.46,
          ease: 'power2.out',
        },
        2.16,
      );
    },
    { scope: rootRef },
  );

  // Depth slice layers create solid architectural extrusion along -Z during the 3D rotation
  const depthIndices = useMemo(
    () => Array.from({ length: preset.depthLayers }, (_, i) => i + 1),
    [preset.depthLayers],
  );

  return (
    <div
      ref={rootRef}
      role="presentation"
      aria-label="Mergin loading introduction"
      className="fixed inset-0 z-[60] pointer-events-auto overflow-hidden select-none dark-surface"
    >
      {/* Pure obsidian backdrop with faint ambient architectural light */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[#0A0A0A]"
        style={{
          backgroundImage:
            'radial-gradient(48% 48% at 50% 50%, rgba(255, 255, 255, 0.045) 0%, rgba(10, 10, 10, 0) 100%)',
        }}
      />

      {/* Blur wrapper isolated outside preserve-3d perspective so Chromium maintains crisp 3D children */}
      <div
        ref={blurWrapRef}
        className="relative w-full h-full pointer-events-none"
        style={{
          perspective: `${preset.perspectivePx}px`,
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          ref={stageRef}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: `${stageBounds.width}px`,
            height: `${stageBounds.height}px`,
            marginLeft: `${-stageBounds.width / 2}px`,
            marginTop: `${-stageBounds.height / 2}px`,
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
          }}
        >
          {/* Extruded 3D Graphite Depth Slices */}
          <div
            ref={depthGroupRef}
            aria-hidden="true"
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {depthIndices.map((idx) => {
              const isRearCap = idx === preset.depthLayers;
              const shade = Math.max(24, Math.round(78 - idx * 5));
              const hex = shade.toString(16).padStart(2, '0');
              const sliceFill = isRearCap ? '#363636' : `#${hex}${hex}${hex}`;
              const sliceStroke = isRearCap ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.08)';

              return (
                <svg
                  key={idx}
                  viewBox={MONOGRAM_VIEWBOX}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 w-full h-full"
                  style={{
                    transform: `translateZ(${-idx * preset.depthStepPx}px)`,
                    backfaceVisibility: 'visible',
                  }}
                >
                  <path
                    d={MERGIN_MONOGRAM_PATHS.leftRibbon}
                    fill={sliceFill}
                    stroke={sliceStroke}
                    strokeWidth="1.2"
                  />
                  <path
                    d={MERGIN_MONOGRAM_PATHS.innerFold}
                    fill={isRearCap ? '#2B2B2B' : sliceFill}
                    stroke={sliceStroke}
                    strokeWidth="1.2"
                  />
                  <path
                    d={MERGIN_MONOGRAM_PATHS.rightRibbon}
                    fill={sliceFill}
                    stroke={sliceStroke}
                    strokeWidth="1.2"
                  />
                  <path
                    d={MERGIN_MONOGRAM_PATHS.verticalColumn}
                    fill={isRearCap ? '#323232' : sliceFill}
                    stroke={sliceStroke}
                    strokeWidth="1.2"
                  />
                </svg>
              );
            })}
          </div>

          {/* Translucent Hero Graphite Target State (crossfaded during Phase 03) */}
          <div
            ref={ghostFaceRef}
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              transform: 'translateZ(0px)',
              backfaceVisibility: 'visible',
            }}
          >
            <ArchitecturalMonogram className="w-full h-auto" opacity={0.15} />
          </div>

          {/* Bright Silver-White Metallic Front Face + Specular Light Sweep */}
          <div
            ref={frontFaceRef}
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              transform: 'translateZ(1px)',
              backfaceVisibility: 'visible',
            }}
          >
            <svg
              viewBox={MONOGRAM_VIEWBOX}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="intro-silver-left" x1="110" y1="664" x2="540" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D6D6D6" />
                  <stop offset="48%" stopColor="#F5F5F5" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <linearGradient id="intro-silver-mid" x1="476" y1="96" x2="640" y2="664" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8E8E8E" />
                  <stop offset="50%" stopColor="#B8B8B8" />
                  <stop offset="100%" stopColor="#7C7C7C" />
                </linearGradient>
                <linearGradient id="intro-silver-right" x1="600" y1="664" x2="1040" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#DCDCDC" />
                  <stop offset="52%" stopColor="#F7F7F7" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <linearGradient id="intro-silver-col" x1="936" y1="96" x2="1072" y2="664" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#C8C8C8" />
                  <stop offset="55%" stopColor="#EAEAEA" />
                  <stop offset="100%" stopColor="#B2B2B2" />
                </linearGradient>
                <linearGradient id="intro-specular-band" x1="0" y1="0" x2="420" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.18" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <clipPath id="intro-monogram-clip">
                  <path d={MERGIN_MONOGRAM_PATHS.leftRibbon} />
                  <path d={MERGIN_MONOGRAM_PATHS.innerFold} />
                  <path d={MERGIN_MONOGRAM_PATHS.rightRibbon} />
                  <path d={MERGIN_MONOGRAM_PATHS.verticalColumn} />
                </clipPath>
              </defs>

              <path
                d={MERGIN_MONOGRAM_PATHS.leftRibbon}
                fill="url(#intro-silver-left)"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="1.5"
              />
              <path
                d={MERGIN_MONOGRAM_PATHS.innerFold}
                fill="url(#intro-silver-mid)"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1.5"
              />
              <path
                d={MERGIN_MONOGRAM_PATHS.rightRibbon}
                fill="url(#intro-silver-right)"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="1.5"
              />
              <path
                d={MERGIN_MONOGRAM_PATHS.verticalColumn}
                fill="url(#intro-silver-col)"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.5"
              />

              {/* Animated specular reflection clipped tightly inside the M surface */}
              <g clipPath="url(#intro-monogram-clip)">
                <g ref={sweepGroupRef}>
                  <polygon
                    points="-120,-80 340,-80 620,840 160,840"
                    fill="url(#intro-specular-band)"
                  />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Discreet keyboard-accessible skip control */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkip}
        className="fixed bottom-6 right-6 z-20 px-3 py-1.5 rounded-lg text-[11px] font-medium uppercase tracking-[0.14em] text-white/55 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        Skip intro
      </button>
    </div>
  );
}
