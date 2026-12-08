import { useEffect } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from 'framer-motion';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1.05,
      touchMultiplier: 1.5,
      anchors: true,
      stopInertiaOnNavigate: true,
    });

    let animationFrameId = 0;
    let disposed = false;

    const raf = (time: number) => {
      if (disposed) return;
      lenis.raf(time);
      animationFrameId = window.requestAnimationFrame(raf);
    };

    animationFrameId = window.requestAnimationFrame(raf);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return <>{children}</>;
}
