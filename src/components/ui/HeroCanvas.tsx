import { useEffect, useRef } from 'react';

const COLS = 44;
const ROWS = 24;
const RIPPLE_RADIUS = 160;
const RIPPLE_RADIUS_SQ = RIPPLE_RADIUS * RIPPLE_RADIUS;

const SPECTRUM: [number, number, number][] = [
  [59, 130, 246],  // Deep Cobalt (#3B82F6)
  [56, 189, 248],  // Electric Cyan (#38BDF8)
  [16, 185, 129],  // Emerald (#10B981)
  [168, 85, 247],  // Amethyst Violet (#A855F7)
  [251, 113, 133], // Coral-Rose (#FB7185)
];
const AMBER: [number, number, number] = [245, 158, 11]; // Warm Amber (#F59E0B)

function sampleSpectrum(t: number, peakBoost: number): [number, number, number] {
  const clamped = Math.max(0, Math.min(0.9999, t));
  const scaled = clamped * (SPECTRUM.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const c0 = SPECTRUM[idx];
  const c1 = SPECTRUM[idx + 1];

  let r = c0[0] + (c1[0] - c0[0]) * frac;
  let g = c0[1] + (c1[1] - c0[1]) * frac;
  let b = c0[2] + (c1[2] - c0[2]) * frac;

  if (peakBoost > 0) {
    r += (AMBER[0] - r) * peakBoost;
    g += (AMBER[1] - g) * peakBoost;
    b += (AMBER[2] - b) * peakBoost;
  }

  return [Math.round(r), Math.round(g), Math.round(b)];
}

/**
 * 60fps HTML5 2D Canvas 3D Perspective Kinetic Dot-Topography (44 x 24 = 1,056 points).
 * Caps DPR at 1.5, pauses RAF completely offscreen or when tab is hidden,
 * and draws a single crisp static frame under prefers-reduced-motion: reduce.
 */
export function HeroCanvas({ inView }: { inView: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const smoothPointerRef = useRef({ x: 0.65, y: 0.4, influence: 0 });
  const inViewRef = useRef(inView);
  const syncLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    inViewRef.current = inView;
    syncLoopRef.current?.();
  }, [inView]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 1280;
    let height = 720;
    let rafId: number | null = null;
    let lastTimestamp = performance.now();
    let elapsedTime = 1.8;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(320, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#06070A';
      ctx.fillRect(0, 0, width, height);

      const targetP = pointerRef.current;
      const smoothP = smoothPointerRef.current;
      const targetInfluence = targetP.active && !reducedMotion ? 1 : 0;
      if (targetP.active) {
        smoothP.x += (targetP.x - smoothP.x) * 0.14;
        smoothP.y += (targetP.y - smoothP.y) * 0.14;
      }
      smoothP.influence += (targetInfluence - smoothP.influence) * 0.1;

      const ptrX = smoothP.x;
      const ptrY = smoothP.y;

      // Subtle camera pitch + roll tilting field higher toward upper-right
      const pitch = 0.56;
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      const roll = -0.17;
      const cosRoll = Math.cos(roll);
      const sinRoll = Math.sin(roll);

      const focalLength = Math.min(width, height) * 0.92;
      const fieldWidth = Math.max(width * 1.48, 1280);
      const fieldDepth = 980;
      const originX = width * 0.58;
      const originY = height * 0.44;
      const cameraZ = 540;
      const isNarrowViewport = width < 768;
      const rowStep = isNarrowViewport ? 2 : 1;
      const colStep = isNarrowViewport ? 2 : 1;

      // Draw far-to-near (adaptive lower density on narrow mobile viewports; exact 44x24 on desktop)
      for (let row = 0; row < ROWS; row += rowStep) {
        const nz = row / (ROWS - 1); // 0 (far) -> 1 (near)
        const worldZBase = (0.5 - nz) * fieldDepth;

        for (let col = 0; col < COLS; col += colStep) {
          const nx = col / (COLS - 1); // 0 (left) -> 1 (right)
          const worldXBase = (nx - 0.5) * fieldWidth;

          // Layered multi-frequency wave interference
          const w1 = Math.sin(nx * 6.4 + nz * 3.1 - timeSec * 0.85) * 34;
          const w2 = Math.cos(nx * 3.8 - nz * 5.6 + timeSec * 0.62) * 24;
          const w3 = Math.sin((nx + nz) * 8.2 - timeSec * 1.15) * 12;
          const waveY = w1 + w2 + w3;
          const crestNorm = Math.max(0, Math.min(1, (waveY + 70) / 140));

          // Base gentle incline lifting higher toward upper-right
          const inclineY = -nx * 78 + (1 - nz) * 28;
          const worldY = inclineY - waveY;

          // Camera pitch around X axis
          const y1 = worldY * cosPitch - worldZBase * sinPitch;
          const z1 = worldY * sinPitch + worldZBase * cosPitch + cameraZ;
          if (z1 <= 40) continue;

          // Subtle camera roll around Z axis
          const rx = worldXBase * cosRoll - y1 * sinRoll;
          const ry = worldXBase * sinRoll + y1 * cosRoll;

          const scale = focalLength / z1;
          let sx = originX + rx * scale;
          let sy = originY + ry * scale;

          if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) continue;

          // Localized 3D magnetic cursor ripple (~160px radius)
          let cursorBoost = 0;
          if (smoothP.influence > 0.01) {
            const dx = sx - ptrX;
            const dy = sy - ptrY;
            const distSq = dx * dx + dy * dy;
            if (distSq < RIPPLE_RADIUS_SQ) {
              const dist = Math.sqrt(distSq);
              const falloff = (1 - dist / RIPPLE_RADIUS);
              const ease = falloff * falloff * smoothP.influence;
              cursorBoost = ease;
              const invDist = dist > 1 ? 1 / dist : 0;
              sx += dx * invDist * ease * 14;
              sy += dy * invDist * ease * 14 - ease * 22;
            }
          }

          // Depth factor: 0 (far) -> 1 (near)
          const depthFactor = Math.max(0, Math.min(1, 1 - (z1 - 120) / 1080));
          const radius = Math.max(0.9, Math.min(2.6, 0.9 + depthFactor * 1.1 + crestNorm * 0.5 + cursorBoost * 0.65));

          // Seamless horizon fade into #06070A
          const horizonFade = Math.min(1, nz * 3.2);
          const alpha = Math.max(
            0.14,
            Math.min(0.92, (0.14 + depthFactor * 0.42 + crestNorm * 0.34 + cursorBoost * 0.36) * (0.28 + 0.72 * horizonFade)),
          );

          // Studio spectrum across X/Z + crest height, with amber glint on highest peaks
          const spectrumPos = (nx * 0.64 + nz * 0.24 + crestNorm * 0.26) % 1;
          const peakAmber = crestNorm > 0.74 ? (crestNorm - 0.74) * 2.4 : 0;
          const [r, g, b] = sampleSpectrum(spectrumPos, Math.min(0.85, peakAmber + cursorBoost * 0.25));

          // Soft additive halo only on brightest wave peaks & near cursor
          if (crestNorm > 0.76 || cursorBoost > 0.2) {
            const haloIntensity = Math.max((crestNorm - 0.76) * 0.95, cursorBoost * 0.55);
            ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(haloIntensity * 0.16).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, radius * 3.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalCompositeOperation = 'source-over';
          }

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      rafId = null;
      if (reducedMotion || !inViewRef.current || document.hidden) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTimestamp) * 0.001));
      lastTimestamp = now;
      elapsedTime += dt;
      drawFrame(elapsedTime);
      rafId = window.requestAnimationFrame(tick);
    };

    const startOrPause = () => {
      if (reducedMotion) {
        stopLoop();
        drawFrame(1.8);
        return;
      }
      if (inViewRef.current && !document.hidden) {
        if (rafId === null) {
          lastTimestamp = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };
    syncLoopRef.current = startOrPause;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (!pointerRef.current.active) {
        smoothPointerRef.current.x = px;
        smoothPointerRef.current.y = py;
      }
      pointerRef.current = { x: px, y: py, active: true };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const handleMotionChange = () => {
      reducedMotion = motionQuery.matches;
      startOrPause();
    };

    updateSize();
    drawFrame(1.8);
    startOrPause();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (reducedMotion || !inViewRef.current) {
        drawFrame(1.8);
      }
    });
    resizeObserver.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', startOrPause);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      syncLoopRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', startOrPause);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 right-0 overflow-hidden bg-[#06070A] lg:-left-44 xl:-left-48"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="hero-canvas-vignette pointer-events-none absolute inset-0" />
    </div>
  );
}
