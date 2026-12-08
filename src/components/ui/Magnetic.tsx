import { useEffect, useRef } from 'react';
import type { ReactElement } from 'react';
import { useReducedMotion } from 'framer-motion';

interface MagneticProps {
  children: ReactElement;
  intensity?: number;
}

export function Magnetic({ children, intensity = 0.5 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => () => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const applyTransform = () => {
    rafRef.current = null;
    if (!ref.current) return;
    const { x, y } = targetRef.current;
    ref.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    targetRef.current = {
      x: (e.clientX - (left + width / 2)) * intensity,
      y: (e.clientY - (top + height / 2)) * intensity,
    };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(applyTransform);
    }
  };

  const reset = () => {
    targetRef.current = { x: 0, y: 0 };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(applyTransform);
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      className="inline-block transition-transform duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none"
    >
      {children}
    </div>
  );
}
