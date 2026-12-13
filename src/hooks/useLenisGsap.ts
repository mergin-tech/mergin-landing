import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import {
  gsap,
  ScrollTrigger,
  registerGsapPlugins,
  prefersReducedMotion,
} from '../animations/gsapConfig.ts';

export function useLenisGsap(): React.RefObject<Lenis | null> {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    registerGsapPlugins();

    const reduced = prefersReducedMotion();
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const isNarrowViewport = window.innerWidth < 1024;

    const refreshAll = () => {
      ScrollTrigger.refresh();
    };

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(refreshAll).catch(() => {});
    }

    const onLoad = () => refreshAll();
    window.addEventListener('load', onLoad);

    if (reduced || isCoarsePointer || isNarrowViewport) {
      refreshAll();
      return () => {
        window.removeEventListener('load', onLoad);
      };
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    // Refresh once initial layout settles
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('load', onLoad);
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(onTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}

export function scrollToSection(lenis: Lenis | null, targetId: string): void {
  const id = targetId.replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return;

  if (lenis) {
    lenis.scrollTo(el, { offset: -72, duration: 1.0 });
  } else {
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}
