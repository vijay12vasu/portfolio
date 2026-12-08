import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function TiltCard({ children, className = '', onClick }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const tiltRef = useRef({ rx: 0, ry: 0, mx: 50, my: 50 });
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => () => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const flushTilt = () => {
    rafRef.current = null;
    const el = ref.current;
    if (!el) return;
    const { rx, ry, mx, my } = tiltRef.current;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--mx', `${mx.toFixed(1)}%`);
    el.style.setProperty('--my', `${my.toFixed(1)}%`);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    tiltRef.current = {
      rx: -ny * 8,
      ry: nx * 8,
      mx: ((nx + 1) / 2) * 100,
      my: ((ny + 1) / 2) * 100,
    };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushTilt);
    }
  };

  const handlePointerLeave = () => {
    tiltRef.current = { rx: 0, ry: 0, mx: 50, my: 50 };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushTilt);
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      style={
        reduceMotion
          ? undefined
          : {
              transform: 'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
            }
      }
      className={`group preserve-3d relative transition-transform duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
        onClick ? 'w-full text-left focus:outline-none focus:ring-2 focus:ring-accent-cyan/50' : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:hidden"
        style={{
          background:
            'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(34, 211, 238, 0.14), rgba(217, 70, 239, 0.08) 45%, transparent 72%)',
        }}
      />
      <div
        className="backface-hidden preserve-3d h-full w-full"
        style={reduceMotion ? undefined : { transform: 'translateZ(18px)' }}
      >
        {children}
      </div>
    </div>
  );
}
