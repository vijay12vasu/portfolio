import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { PointerEvent } from 'react';
import { useInViewport } from '../../hooks/useInViewport';

const spatialNodes = [
  {
    id: 'systems',
    label: 'SYSTEMS',
    hex: '#38BDF8',
    items: ['Technology', 'How Things Work'],
    desc: 'I like taking apart how everyday tools and software work underneath the interface.',
    x: '20%',
    y: '25%',
    parallaxDepth: -40,
    shape: 'rounded-none border-t border-l',
    hitSize: 'w-44 h-24',
  },
  {
    id: 'strategy',
    label: 'STRATEGY',
    hex: '#818CF8',
    items: ['Chess', 'Problem Solving'],
    desc: 'Chess, logic puzzles, and anything that rewards thinking three moves ahead.',
    x: '50%',
    y: '12%',
    parallaxDepth: -20,
    shape: 'rounded-sm rotate-45',
    hitSize: 'w-40 h-28',
  },
  {
    id: 'human-thinking',
    label: 'HUMAN\nTHINKING',
    hex: '#C084FC',
    items: ['Psychology', 'Philosophy'],
    desc: 'Why people decide what they decide, and how mental habits shape judgment.',
    x: '80%',
    y: '25%',
    parallaxDepth: 30,
    shape: 'rounded-[2rem]',
    hitSize: 'w-44 h-24',
  },
  {
    id: 'space-science',
    label: 'SPACE &\nSCIENCE',
    hex: '#FB7185',
    items: ['Documentaries', 'Physics'],
    desc: 'Physics, cosmology, and long documentaries about how the physical world runs.',
    x: '85%',
    y: '50%',
    parallaxDepth: -60,
    shape: 'rounded-full',
    hitSize: 'w-44 h-28',
  },
  {
    id: 'creativity',
    label: 'CREATIVITY',
    hex: '#FBBF24',
    items: ['Drawing & Art', 'Writing'],
    desc: 'Sketching and writing by hand when I need a break from screens.',
    x: '75%',
    y: '80%',
    parallaxDepth: 10,
    shape: 'rounded-[40%_60%_70%_30%]',
    hitSize: 'w-44 h-24',
  },
  {
    id: 'discovery',
    label: 'DISCOVERY',
    hex: '#34D399',
    items: ['Mystery & Detective', 'Exploring New Places'],
    desc: 'Detective fiction, riddles, and piecing together small clues.',
    x: '50%',
    y: '88%',
    parallaxDepth: 40,
    shape: 'rounded-sm border-dashed',
    hitSize: 'w-44 h-24',
  },
  {
    id: 'experimentation',
    label: 'EXPERIMENTATION',
    hex: '#2DD4BF',
    items: ['Building Things', 'Trying New Activities'],
    desc: 'Small side builds and odd tests run purely to see what happens.',
    x: '25%',
    y: '80%',
    parallaxDepth: -10,
    shape: 'rounded-sm border-double border-4',
    hitSize: 'w-48 h-24',
  },
  {
    id: 'unusual-skills',
    label: 'UNUSUAL\nSKILLS',
    hex: '#FB923C',
    items: ['Practical Skills', 'Mentalism & Magic'],
    desc: 'Practical hands-on skills and sleight-of-hand mechanics outside software.',
    x: '15%',
    y: '50%',
    parallaxDepth: 20,
    shape: 'rounded-xl skew-x-[-8deg]',
    hitSize: 'w-44 h-24',
  },
];

function VisualCuriosityCore({
  isActive,
  isFaded,
}: {
  isActive: boolean;
  isFaded: boolean;
}) {
  return (
    <div
      className="pointer-events-none absolute left-[50%] top-[50%] z-[15] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center transition-opacity duration-200"
      style={{ opacity: isFaded ? 0.38 : 1 }}
    >
      <div className="relative flex h-32 w-32 items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-45%] rounded-full transition-opacity duration-200"
          style={{
            background: 'radial-gradient(circle at center, rgba(56, 189, 248, 0.24), rgba(192, 132, 252, 0.12) 48%, transparent 72%)',
            opacity: isActive ? 1 : 0.65,
          }}
        />
        <div
          className="absolute h-14 w-14 rounded-full border border-accent-cyan/50 animate-[spin_14s_linear_infinite]"
          style={{ borderStyle: 'dashed' }}
        />
        <div className={`absolute h-9 w-9 rounded-full border border-accent-amethyst/45 transition-transform duration-200 ${isActive ? 'scale-115' : 'scale-100'}`} />
        <div className={`h-2.5 w-2.5 rounded-full bg-text-main shadow-[0_0_16px_rgba(56,189,248,0.75)] transition-transform duration-200 ${isActive ? 'scale-125' : 'scale-100'}`} />
      </div>
      <span className="absolute top-full mt-2 px-2 text-[9px] font-mono tracking-[0.36em] text-text-muted">
        CURIOSITY
      </span>
    </div>
  );
}

function VisualNode({
  node,
  i,
  isActive,
  isFaded,
  reduceMotion,
}: {
  node: typeof spatialNodes[0];
  i: number;
  isActive: boolean;
  isFaded: boolean;
  reduceMotion: boolean;
}) {
  const activeZ = reduceMotion ? 0 : isActive ? 32 : 0;
  const scale = isActive ? 1.09 : node.parallaxDepth < 0 ? 0.96 : node.parallaxDepth > 0 ? 1.04 : 1;

  return (
    <div
      className="pointer-events-none absolute flex items-center justify-center preserve-3d transition-transform duration-200 ease-out"
      style={{
        left: node.x,
        top: node.y,
        opacity: isFaded ? 0.24 : 1,
        zIndex: isActive ? 30 : 20,
        transform: reduceMotion
          ? 'translate(-50%, -50%)'
          : `translate(-50%, -50%) translate3d(calc(var(--mx, 0) * ${(node.parallaxDepth * 0.14).toFixed(2)}px), calc(var(--my, 0) * ${(node.parallaxDepth * 0.14).toFixed(2)}px), ${activeZ}px) scale(${scale})`,
      }}
    >
      <div className="relative flex items-center justify-center preserve-3d">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-45%] rounded-full transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at center, color-mix(in srgb, ${node.hex} 34%, transparent), transparent 72%)`,
            opacity: isActive ? 0.95 : 0.36,
          }}
        />

        <div
          style={{
            borderColor: isActive
              ? `color-mix(in srgb, ${node.hex} 85%, #F2EFE9)`
              : `color-mix(in srgb, ${node.hex} 38%, rgba(242,239,233,0.12))`,
            boxShadow: isActive
              ? `0 18px 42px rgba(0,0,0,0.85), 0 0 26px color-mix(in srgb, ${node.hex} 34%, transparent)`
              : `0 10px 28px rgba(0,0,0,0.55), 0 0 12px color-mix(in srgb, ${node.hex} 10%, transparent)`,
          }}
          className={`
            preserve-3d z-10 flex items-center justify-center border px-8 py-5 transition-colors duration-150
            ${node.shape}
            ${isActive ? 'bg-surface-elevated' : 'bg-surface/95'}
          `}
        >
          <div
            style={reduceMotion ? undefined : { transform: 'translateZ(14px)' }}
            className={`
              text-center transition-colors duration-150
              ${node.id === 'strategy' ? '-rotate-45' : ''}
              ${node.id === 'unusual-skills' ? 'skew-x-[8deg]' : ''}
            `}
          >
            <span
              style={{ color: node.hex }}
              className={`mb-1 flex items-center justify-center gap-1.5 text-[9px] font-mono uppercase tracking-[0.2em] ${
                isActive ? 'opacity-100' : 'opacity-85'
              }`}
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: node.hex }} />
              0{i + 1}
            </span>
            <h4
              className={`
                whitespace-pre-line text-sm font-medium leading-tight tracking-[0.15em]
                ${isActive ? 'text-text-main' : 'text-text-main/90'}
              `}
            >
              {node.label}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

function NodeHitTarget({
  node,
  isPinned,
  onHover,
  onLeave,
  onTogglePin,
  reduceMotion,
}: {
  node: typeof spatialNodes[0];
  isPinned: boolean;
  onHover: () => void;
  onLeave: () => void;
  onTogglePin: () => void;
  reduceMotion: boolean;
}) {
  return (
    <button
      type="button"
      className={`absolute ${node.hitSize} rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background`}
      style={{
        left: node.x,
        top: node.y,
        transform: reduceMotion
          ? 'translate(-50%, -50%)'
          : `translate(-50%, -50%) translate3d(calc(var(--mx, 0) * ${(node.parallaxDepth * 0.14).toFixed(2)}px), calc(var(--my, 0) * ${(node.parallaxDepth * 0.14).toFixed(2)}px), 0px)`,
        background: 'transparent',
        border: 'none',
        pointerEvents: 'auto',
        zIndex: 40,
      }}
      onPointerEnter={onHover}
      onMouseEnter={onHover}
      onPointerLeave={onLeave}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      onClick={(e) => {
        e.stopPropagation();
        onTogglePin();
      }}
      data-cursor-color={node.hex}
      data-topic={node.id}
      aria-pressed={isPinned}
      aria-label={node.label.replace('\n', ' ')}
    />
  );
}

function PopupLayer({
  activeTopicId,
  isPinned,
  getConstellation,
}: {
  activeTopicId: string | null;
  isPinned: boolean;
  getConstellation: () => HTMLDivElement | null;
}) {
  const popupRef = useRef<HTMLDivElement>(null);

  const positionPopup = useCallback(() => {
    const constellation = getConstellation();
    const popupEl = popupRef.current;
    if (!activeTopicId || !popupEl || !constellation) return;

    const targetEl = constellation.querySelector<HTMLButtonElement>(`[data-topic="${activeTopicId}"]`);
    if (!targetEl) return;

    const targetRect = targetEl.getBoundingClientRect();
    const containerRect = constellation.getBoundingClientRect();
    const popupWidth = popupEl.offsetWidth || 320;
    const popupHeight = popupEl.offsetHeight || 190;
    const padding = 16;

    const nodeData =
      activeTopicId === 'curiosity'
        ? { x: '50%', y: '50%' }
        : spatialNodes.find((n) => n.id === activeTopicId);
    if (!nodeData) return;

    const yPct = parseFloat(nodeData.y);
    const xPct = parseFloat(nodeData.x);

    const relCenterX = targetRect.left - containerRect.left + targetRect.width / 2;
    const relTop = targetRect.top - containerRect.top;
    const relBottom = relTop + targetRect.height;

    let rawLeft: number;
    if (xPct > 65) {
      rawLeft = relCenterX - popupWidth * 0.85;
    } else if (xPct < 35) {
      rawLeft = relCenterX - popupWidth * 0.15;
    } else {
      rawLeft = relCenterX - popupWidth / 2;
    }

    const maxLeft = Math.max(padding, containerRect.width - popupWidth - padding);
    const clampedLeft = Math.min(Math.max(padding, rawLeft), maxLeft);

    const preferAbove = yPct >= 50;
    const aboveTop = relTop - popupHeight - 16;
    const belowTop = relBottom + 16;

    let chosenTop: number;
    if (preferAbove) {
      chosenTop = aboveTop >= padding ? aboveTop : belowTop;
    } else {
      chosenTop = belowTop + popupHeight <= containerRect.height - padding ? belowTop : aboveTop;
    }

    const maxTop = Math.max(padding, containerRect.height - popupHeight - padding);
    const clampedTop = Math.min(Math.max(padding, chosenTop), maxTop);

    popupEl.style.left = `${clampedLeft}px`;
    popupEl.style.top = `${clampedTop}px`;
    popupEl.style.opacity = '1';
  }, [activeTopicId, getConstellation]);

  useLayoutEffect(() => {
    positionPopup();
    window.addEventListener('resize', positionPopup, { passive: true });
    return () => window.removeEventListener('resize', positionPopup);
  }, [positionPopup]);

  if (!activeTopicId) return null;

  let label: string;
  let items: string[];
  let desc: string;
  let hex: string;
  let yPct: number;

  if (activeTopicId === 'curiosity') {
    label = 'CURIOSITY';
    items = [];
    desc = 'Questions usually come before projects. One puzzle pulls me toward another until something gets built.';
    hex = '#38BDF8';
    yPct = 50;
  } else {
    const node = spatialNodes.find((n) => n.id === activeTopicId);
    if (!node) return null;
    label = node.label;
    items = node.items;
    desc = node.desc;
    hex = node.hex;
    yPct = parseFloat(node.y);
  }

  const showAbove = yPct >= 50;

  return (
    <div
      ref={popupRef}
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute z-[200] w-80 max-w-[calc(100vw-2rem)]"
      style={{ opacity: 0 }}
    >
      <div
        className="relative overflow-hidden rounded-lg border bg-surface p-6 shadow-[0_24px_60px_rgba(0,0,0,0.78)]"
        style={{ borderColor: `color-mix(in srgb, ${hex} 38%, rgba(242,239,233,0.14))` }}
      >
        <div
          className={`absolute inset-x-0 ${showAbove ? 'bottom-0' : 'top-0'} h-[2px]`}
          style={{ backgroundColor: hex }}
        />
        <div className="pointer-events-none absolute inset-0 bg-grid-small opacity-25" />

        <div className="relative z-10 flex flex-col gap-3.5 text-left">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-base font-bold uppercase leading-tight tracking-[0.14em] text-text-main">
              {label.replace('\n', ' ')}
            </h4>
            {isPinned && (
              <span className="text-[9px] font-mono uppercase tracking-wider text-text-subtle">
                Pinned · Esc
              </span>
            )}
          </div>

          {items.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  style={{
                    borderColor: `color-mix(in srgb, ${hex} 35%, transparent)`,
                    backgroundColor: `color-mix(in srgb, ${hex} 12%, transparent)`,
                  }}
                  className="rounded border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-text-main/95"
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          <p className="text-[13px] font-light leading-relaxed text-text-muted">{desc}</p>
        </div>
      </div>
    </div>
  );
}

export function HowIThink() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>('140px 0px');
  const [hoveredTopicId, setHoveredTopicId] = useState<string | null>(null);
  const [pinnedTopicId, setPinnedTopicId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(true);

  const activeTopicId = pinnedTopicId ?? hoveredTopicId;

  const constellationRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef({ mx: 0, my: 0, rx: 0, ry: 0, sx: 0, sy: 0 });
  const getConstellation = useCallback(() => constellationRef.current, []);

  const disable3D = isMobile || prefersReducedMotion;

  useEffect(() => {
    const checkPointer = () => {
      setIsMobile(window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 768);
    };
    checkPointer();
    window.addEventListener('resize', checkPointer, { passive: true });
    return () => {
      window.removeEventListener('resize', checkPointer);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!pinnedTopicId && !hoveredTopicId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPinnedTopicId(null);
        setHoveredTopicId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pinnedTopicId, hoveredTopicId]);

  const flushConstellation = () => {
    rafRef.current = null;
    const el = constellationRef.current;
    if (!el) return;
    const { mx, my, rx, ry, sx, sy } = pointerRef.current;
    el.style.setProperty('--mx', mx.toFixed(3));
    el.style.setProperty('--my', my.toFixed(3));
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--sx', `${sx.toFixed(1)}px`);
    el.style.setProperty('--sy', `${sy.toFixed(1)}px`);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (disable3D || event.pointerType === 'touch') return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((event.clientX - left) / width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - top) / height) * 2 - 1));

    pointerRef.current = {
      mx: nx,
      my: ny,
      rx: -ny * 4.2,
      ry: nx * 6,
      sx: nx * 14,
      sy: ny * 14,
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushConstellation);
    }
  };

  const handlePointerLeave = () => {
    setHoveredTopicId(null);
    if (disable3D) return;
    pointerRef.current = { mx: 0, my: 0, rx: 0, ry: 0, sx: 0, sy: 0 };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushConstellation);
    }
  };

  const togglePin = (id: string) => {
    setPinnedTopicId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="howithink"
      ref={sectionRef}
      data-section-accent="#C084FC"
      data-in-view={inView ? 'true' : 'false'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-x-clip border-t border-[rgba(242,239,233,0.08)] bg-background py-28 perspective-2000 md:py-40"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(192,132,252,0.07),rgba(56,189,248,0.05)_45%,transparent_75%)]" />
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <div className="bg-grid-small h-full w-full [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-6 md:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
          className="relative z-20 mb-14 flex flex-col items-center text-center md:mb-20"
        >
          <span className="mb-6 flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.28em] text-accent-amethyst">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-accent-cyan/70" />
            02 / MIND
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-accent-coral/70" />
          </span>
          <h3 className="max-w-2xl font-display text-4xl font-semibold tracking-[-0.03em] text-text-main md:text-5xl">
            How my <span className="text-accent-amethyst">curiosity</span> branches out.
          </h3>
        </motion.div>

        {/* DESKTOP CONSTELLATION */}
        <div
          ref={constellationRef}
          onClick={() => setPinnedTopicId(null)}
          className="relative hidden h-[700px] w-full md:block"
        >
          {/* LAYER A: VISUAL (pointer-events: none) */}
          <div
            className="pointer-events-none absolute inset-0 z-10 preserve-3d transition-transform duration-200 ease-out"
            style={
              disable3D
                ? undefined
                : {
                    transform:
                      'translate3d(var(--sx, 0px), var(--sy, 0px), 0) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
                  }
            }
          >
            <div className="preserve-3d absolute inset-0 z-0">
              <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50%" cy="50%" r="18%" stroke="rgba(56,189,248,0.12)" strokeWidth="1" fill="none" />
                <circle cx="50%" cy="50%" r="35%" stroke="rgba(251,113,133,0.09)" strokeWidth="1" fill="none" strokeDasharray="4 8" />

                {spatialNodes.map((node) => {
                  const isNodeActive = activeTopicId === node.id;
                  const anyActive = activeTopicId !== null;
                  const strokeOpacity = anyActive ? (isNodeActive ? 0.9 : 0.1) : 0.34;

                  return (
                    <line
                      key={`line-${node.id}`}
                      x1="50%"
                      y1="50%"
                      x2={node.x}
                      y2={node.y}
                      stroke={node.hex}
                      strokeWidth={isNodeActive ? 1.85 : 1}
                      strokeDasharray={isNodeActive ? 'none' : '2 6'}
                      className="transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ strokeOpacity }}
                    />
                  );
                })}
              </svg>
            </div>

            <VisualCuriosityCore
              isActive={activeTopicId === 'curiosity'}
              isFaded={activeTopicId !== null && activeTopicId !== 'curiosity'}
            />

            {spatialNodes.map((node, i) => (
              <VisualNode
                key={node.id}
                node={node}
                i={i}
                isActive={activeTopicId === node.id}
                isFaded={activeTopicId !== null && activeTopicId !== node.id}
                reduceMotion={prefersReducedMotion}
              />
            ))}
          </div>

          {/* LAYER B: INTERACTION (flat Z=0 layer explicitly above Layer A) */}
          <div
            className="pointer-events-none absolute inset-0 z-40 transition-transform duration-200 ease-out"
            style={
              disable3D
                ? undefined
                : {
                    transform: 'translate3d(var(--sx, 0px), var(--sy, 0px), 0)',
                  }
            }
          >
            <button
              type="button"
              data-topic="curiosity"
              data-cursor-color="#38BDF8"
              className="absolute left-[50%] top-[50%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              style={{
                background: 'transparent',
                border: 'none',
                pointerEvents: 'auto',
                zIndex: 40,
              }}
              onPointerEnter={() => setHoveredTopicId('curiosity')}
              onMouseEnter={() => setHoveredTopicId('curiosity')}
              onPointerLeave={() => setHoveredTopicId((prev) => (prev === 'curiosity' ? null : prev))}
              onMouseLeave={() => setHoveredTopicId((prev) => (prev === 'curiosity' ? null : prev))}
              onFocus={() => setHoveredTopicId('curiosity')}
              onBlur={() => setHoveredTopicId((prev) => (prev === 'curiosity' ? null : prev))}
              onClick={(e) => {
                e.stopPropagation();
                togglePin('curiosity');
              }}
              aria-pressed={pinnedTopicId === 'curiosity'}
              aria-label="Curiosity Core"
            />

            {spatialNodes.map((node) => (
              <NodeHitTarget
                key={node.id}
                node={node}
                isPinned={pinnedTopicId === node.id}
                onHover={() => setHoveredTopicId(node.id)}
                onLeave={() => setHoveredTopicId((prev) => (prev === node.id ? null : prev))}
                onTogglePin={() => togglePin(node.id)}
                reduceMotion={prefersReducedMotion}
              />
            ))}
          </div>

          {/* LAYER C: CLAMPED POPUP */}
          {activeTopicId && (
            <PopupLayer
              activeTopicId={activeTopicId}
              isPinned={pinnedTopicId === activeTopicId}
              getConstellation={getConstellation}
            />
          )}
        </div>

        {/* MOBILE VERTICAL TREE */}
        <div className="relative z-20 mt-8 flex flex-col md:hidden">
          <div className="absolute bottom-0 left-6 top-0 w-[1px] bg-gradient-to-b from-accent-cyan/50 via-accent-amethyst/40 to-accent-tangerine/30" />

          {spatialNodes.map((node, i) => (
            <motion.div
              key={node.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : i * 0.06 }}
              className="group relative mb-10 flex items-start gap-6 last:mb-0"
            >
              <div
                className="relative z-10 mt-2 h-2.5 w-2.5 rounded-full border border-background"
                style={{ backgroundColor: node.hex, boxShadow: `0 0 10px ${node.hex}` }}
              />

              <div className="relative flex flex-1 flex-col gap-3 border-l pl-5" style={{ borderColor: `color-mix(in srgb, ${node.hex} 35%, transparent)` }}>
                <div>
                  <span style={{ color: node.hex }} className="mb-1 block text-[9px] font-mono tracking-[0.2em]">0{i + 1}</span>
                  <h4 className="whitespace-pre-line text-sm font-medium uppercase leading-tight tracking-[0.1em] text-text-main">
                    {node.label.replace('\n', ' ')}
                  </h4>
                </div>

                <p className="text-[13px] font-light leading-relaxed text-text-muted">{node.desc}</p>

                <div className="mt-1 flex flex-wrap gap-2">
                  {node.items.map((item) => (
                    <span
                      key={item}
                      style={{ borderColor: `color-mix(in srgb, ${node.hex} 26%, rgba(242,239,233,0.08))` }}
                      className="border bg-surface px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider text-text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
