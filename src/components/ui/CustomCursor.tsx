import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'text';

const CURSOR_INDIGO = '#4F46E5';
const CURSOR_LENS_BG = 'rgba(79, 70, 229, 0.12)';
const CURSOR_LENS_RING = 'inset 0 0 0 0.75px rgba(79, 70, 229, 0.85)';
const CURSOR_RING_BORDER = 'rgba(17, 19, 24, 0.24)';
const CURSOR_RIPPLE_BORDER = 'rgba(79, 70, 229, 0.8)';
const ACTIVE_CLASS = 'custom-cursor-active';
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-cursor-interactive]';
const INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const TEXT_SELECTOR = 'p, h1, h2, h3, h4, h5, h6, blockquote, span, li, label, code';

function resolveCursorMode(target: HTMLElement | null): CursorMode {
  if (!target) return 'default';
  if (target.closest(INTERACTIVE_SELECTOR)) return 'interactive';
  if (target.closest(INPUT_SELECTOR)) return 'default';
  const textEl = target.closest<HTMLElement>(TEXT_SELECTOR);
  if (textEl && textEl.getAttribute('aria-hidden') !== 'true' && textEl.textContent?.trim()) {
    return 'text';
  }
  return 'default';
}

export function CustomCursor() {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const ripplePoolRef = useRef<HTMLDivElement[]>([]);
  const rippleIdxRef = useRef(0);

  const reducedMotionRef = useRef(false);
  const visibleRef = useRef(false);
  const pressedRef = useRef(false);
  const draggingTextRef = useRef(false);
  const activeLabelRef = useRef<string | null>(null);
  const modeRef = useRef<CursorMode>('default');

  const targetRef = useRef({ x: -200, y: -200 });
  const corePosRef = useRef({ x: -200, y: -200 });
  const ringPosRef = useRef({ x: -200, y: -200 });
  const pillPosRef = useRef({ x: -200, y: -200 });
  const ringScaleRef = useRef(1);
  const targetRingScaleRef = useRef(1);
  const coreScaleRef = useRef(1);
  const targetCoreScaleRef = useRef(1);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapabilities = () => {
      setHasFinePointer(pointerQuery.matches);
      reducedMotionRef.current = motionQuery.matches;
      if (ringRef.current) {
        ringRef.current.style.display = motionQuery.matches ? 'none' : 'block';
      }
      if (!pointerQuery.matches) {
        document.documentElement.classList.remove(ACTIVE_CLASS);
      }
    };

    syncCapabilities();
    pointerQuery.addEventListener('change', syncCapabilities);
    motionQuery.addEventListener('change', syncCapabilities);
    window.addEventListener('resize', syncCapabilities, { passive: true });

    return () => {
      document.documentElement.classList.remove(ACTIVE_CLASS);
      pointerQuery.removeEventListener('change', syncCapabilities);
      motionQuery.removeEventListener('change', syncCapabilities);
      window.removeEventListener('resize', syncCapabilities);
    };
  }, []);

  useEffect(() => {
    if (!hasFinePointer) return;

    const applyVisualState = (mode: CursorMode) => {
      const ring = ringRef.current;
      const core = coreRef.current;
      const isInteractive = mode === 'interactive';
      const isText = mode === 'text';

      // Solid #4F46E5 architectural indigo dot resting; translucent lens over text/interactive controls
      targetCoreScaleRef.current = isText ? 3.25 : isInteractive ? 2.95 : 1;
      targetRingScaleRef.current = isText || isInteractive ? 0 : 1;

      if (core) {
        if (isText || isInteractive) {
          core.style.backgroundColor = CURSOR_LENS_BG;
          core.style.boxShadow = CURSOR_LENS_RING;
        } else {
          core.style.backgroundColor = CURSOR_INDIGO;
          core.style.boxShadow = 'none';
        }
      }

      if (ring) {
        ring.style.borderColor = CURSOR_RING_BORDER;
      }
    };

    const setVisibility = (visible: boolean) => {
      visibleRef.current = visible;
      if (visible) {
        document.documentElement.classList.add(ACTIVE_CLASS);
      } else {
        document.documentElement.classList.remove(ACTIVE_CLASS);
      }

      if (coreRef.current) coreRef.current.style.opacity = visible ? '1' : '0';
      if (ringRef.current && !reducedMotionRef.current) {
        ringRef.current.style.opacity = visible && modeRef.current === 'default' ? '1' : '0';
      }
      if (pillRef.current && !visible) {
        pillRef.current.style.opacity = '0';
      }
    };

    const tick = () => {
      rafRef.current = null;
      const target = targetRef.current;
      const corePos = corePosRef.current;
      const ringPos = ringPosRef.current;
      const pill = pillPosRef.current;
      const instant = reducedMotionRef.current;
      const pressScale = pressedRef.current && !draggingTextRef.current ? 0.85 : 1;

      if (instant) {
        corePos.x = target.x;
        corePos.y = target.y;
        pill.x = target.x;
        pill.y = target.y;
        coreScaleRef.current = targetCoreScaleRef.current * pressScale;
      } else {
        corePos.x += (target.x - corePos.x) * 0.42;
        corePos.y += (target.y - corePos.y) * 0.42;
        ringPos.x += (target.x - ringPos.x) * 0.22;
        ringPos.y += (target.y - ringPos.y) * 0.22;
        pill.x += (target.x - pill.x) * 0.38;
        pill.y += (target.y - pill.y) * 0.38;
        coreScaleRef.current += (targetCoreScaleRef.current * pressScale - coreScaleRef.current) * 0.28;
        ringScaleRef.current += (targetRingScaleRef.current - ringScaleRef.current) * 0.26;
      }

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${corePos.x.toFixed(1)}px, ${corePos.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${coreScaleRef.current.toFixed(3)})`;
      }
      if (ringRef.current && !instant) {
        ringRef.current.style.opacity = visibleRef.current && ringScaleRef.current > 0.05 ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringPos.x.toFixed(1)}px, ${ringPos.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${ringScaleRef.current.toFixed(3)})`;
      }
      if (pillRef.current && activeLabelRef.current) {
        pillRef.current.style.transform = `translate3d(${(pill.x + 18).toFixed(1)}px, ${(pill.y + 18).toFixed(1)}px, 0)`;
      }

      if (instant) return;

      const settled =
        Math.abs(target.x - corePos.x) < 0.2 &&
        Math.abs(target.y - corePos.y) < 0.2 &&
        Math.abs(target.x - ringPos.x) < 0.2 &&
        Math.abs(target.y - ringPos.y) < 0.2 &&
        Math.abs(targetCoreScaleRef.current * pressScale - coreScaleRef.current) < 0.01 &&
        Math.abs(targetRingScaleRef.current - ringScaleRef.current) < 0.01;

      if (!settled && visibleRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const ensureLoop = () => {
      if (rafRef.current === null && visibleRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const syncFromTarget = (target: HTMLElement | null) => {
      if (!target) return;

      const labeledEl = target.closest<HTMLElement>('[data-cursor-label]');
      const resolvedMode = resolveCursorMode(target);
      const nextMode: CursorMode =
        draggingTextRef.current && resolvedMode === 'default' && !target.closest(INPUT_SELECTOR)
          ? 'text'
          : resolvedMode;

      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        applyVisualState(nextMode);
        ensureLoop();
      }

      const nextLabel = labeledEl?.dataset.cursorLabel?.trim() || null;
      if (nextLabel !== activeLabelRef.current) {
        activeLabelRef.current = nextLabel;
        if (pillRef.current) {
          if (nextLabel) {
            pillRef.current.textContent = nextLabel;
            pillRef.current.style.opacity = visibleRef.current ? '1' : '0';
          } else {
            pillRef.current.style.opacity = '0';
          }
        }
        ensureLoop();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisibility(false);
        return;
      }
      if (!visibleRef.current) {
        corePosRef.current = { x: e.clientX, y: e.clientY };
        ringPosRef.current = { x: e.clientX, y: e.clientY };
        pillPosRef.current = { x: e.clientX, y: e.clientY };
        applyVisualState(modeRef.current);
        setVisibility(true);
      }
      targetRef.current = { x: e.clientX, y: e.clientY };
      ensureLoop();
    };

    const handlePointerOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      syncFromTarget(e.target as HTMLElement | null);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisibility(false);
        return;
      }

      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        corePosRef.current = { x: e.clientX, y: e.clientY };
        ringPosRef.current = { x: e.clientX, y: e.clientY };
        pillPosRef.current = { x: e.clientX, y: e.clientY };
        applyVisualState(modeRef.current);
        setVisibility(true);
      }

      const downTarget = e.target as HTMLElement | null;
      draggingTextRef.current = resolveCursorMode(downTarget) === 'text';
      if (draggingTextRef.current) {
        syncFromTarget(downTarget);
      }

      pressedRef.current = true;
      ensureLoop();

      if (reducedMotionRef.current) return;
      const pool = ripplePoolRef.current;
      if (pool.length === 0) return;
      const rippleEl = pool[rippleIdxRef.current % pool.length];
      rippleIdxRef.current += 1;
      if (!rippleEl) return;

      rippleEl.style.borderColor = CURSOR_RIPPLE_BORDER;
      rippleEl.animate(
        [
          {
            transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(0.35)`,
            opacity: 0.82,
          },
          {
            transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(2.15)`,
            opacity: 0,
          },
        ],
        {
          duration: 360,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'forwards',
        },
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      pressedRef.current = false;
      draggingTextRef.current = false;
      const underPointer =
        typeof document.elementFromPoint === 'function'
          ? (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)
          : (e.target as HTMLElement | null);
      syncFromTarget(underPointer ?? (e.target as HTMLElement | null));
      ensureLoop();
    };

    const handleMouseLeave = () => {
      pressedRef.current = false;
      draggingTextRef.current = false;
      activeLabelRef.current = null;
      if (modeRef.current !== 'default') {
        modeRef.current = 'default';
        applyVisualState('default');
      }
      setVisibility(false);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const handleMouseEnter = () => {
      applyVisualState(modeRef.current);
      setVisibility(true);
    };

    applyVisualState(modeRef.current);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('blur', handleMouseLeave, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true });

    return () => {
      document.documentElement.classList.remove(ACTIVE_CLASS);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('blur', handleMouseLeave);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [hasFinePointer]);

  if (!hasFinePointer) return null;

  return (
    <>
      {/* Pooled Tactile Click Ripples */}
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          ref={(el) => {
            if (el) ripplePoolRef.current[idx] = el;
          }}
          aria-hidden="true"
          style={{
            opacity: 0,
            transform: 'translate3d(-200px, -200px, 0)',
          }}
          className="pointer-events-none fixed left-0 top-0 z-[9994] h-9 w-9 rounded-full border-[1.5px]"
        />
      ))}

      {/* Subtle Trailing Outline for Resting Default State */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%) scale(1)',
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-8 w-8 rounded-full border-[1.5px] transition-opacity duration-150"
      />

      {/* Solid #4F46E5 Architectural Indigo Dot -> Translucent Lens on Hover */}
      <div
        ref={coreRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          backgroundColor: CURSOR_INDIGO,
          transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%) scale(1)',
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-3.5 w-3.5 rounded-full transition-[opacity,background-color,box-shadow] duration-150"
      />

      {/* Contextual Micro-Pill */}
      <div
        ref={pillRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          transform: 'translate3d(-200px, -200px, 0)',
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded border border-[#D3D7E2] bg-[#F9FAFC]/95 px-2.5 py-1 font-mono text-[11px] leading-tight tracking-wide text-[#111318] shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.16)] transition-opacity duration-150"
      />
    </>
  );
}
