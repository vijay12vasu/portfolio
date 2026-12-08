import { useState, useRef, useEffect, useCallback } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { projects } from '../../data/projects';
import type { ArchitectureLayerNode, Project } from '../../data/projects';
import { useInViewport } from '../../hooks/useInViewport';
import {
  FiArrowUpRight,
  FiX,
  FiGithub,
  FiCpu,
  FiShield,
  FiTag,
  FiCheck,
  FiTerminal,
} from 'react-icons/fi';
import { Magnetic } from '../ui/Magnetic';
import { TechnologyMark } from '../ui/TechnologyMark';

const auraThemes = {
  'amber-indigo': {
    sectionAccent: '#F59E0B',
    indexColor: 'text-accent-amber',
    tickColor: 'bg-accent-amber',
    accentText: 'text-accent-amber',
    primaryBtn:
      'border-accent-amber/45 bg-accent-amber/12 text-text-main hover:border-accent-amber/85 hover:bg-accent-amber/20',
    modalEdge: 'from-accent-violet via-accent-amber to-[#F43F5E]',
    layerTones: {
      top: {
        stepColor: 'text-accent-amethyst',
        dot: 'bg-accent-violet',
        border: 'rgba(168, 85, 247, 0.36)',
        activeBorder: 'rgba(168, 85, 247, 0.85)',
        rim: 'rgba(168, 85, 247, 0.35)',
        bg: '#0C0E14',
      },
      core: {
        stepColor: 'text-accent-amber',
        dot: 'bg-accent-amber',
        border: 'rgba(245, 158, 11, 0.38)',
        activeBorder: 'rgba(245, 158, 11, 0.88)',
        rim: 'rgba(245, 158, 11, 0.36)',
        bg: '#0D0F15',
      },
      base: {
        stepColor: 'text-accent-coral',
        dot: 'bg-[#F43F5E]',
        border: 'rgba(244, 63, 94, 0.34)',
        activeBorder: 'rgba(244, 63, 94, 0.84)',
        rim: 'rgba(244, 63, 94, 0.34)',
        bg: '#0B0D13',
      },
    },
  },
  'cobalt-emerald': {
    sectionAccent: '#10B981',
    indexColor: 'text-accent-cyan',
    tickColor: 'bg-accent-green',
    accentText: 'text-accent-cyan',
    primaryBtn:
      'border-accent-green/45 bg-accent-green/12 text-text-main hover:border-accent-green/85 hover:bg-accent-green/20',
    modalEdge: 'from-[#06B6D4] via-accent-cobalt to-accent-green',
    layerTones: {
      top: {
        stepColor: 'text-accent-cyan',
        dot: 'bg-[#06B6D4]',
        border: 'rgba(6, 182, 212, 0.36)',
        activeBorder: 'rgba(6, 182, 212, 0.85)',
        rim: 'rgba(6, 182, 212, 0.35)',
        bg: '#0B0E14',
      },
      core: {
        stepColor: 'text-accent-cobalt',
        dot: 'bg-accent-cobalt',
        border: 'rgba(59, 130, 246, 0.36)',
        activeBorder: 'rgba(59, 130, 246, 0.85)',
        rim: 'rgba(59, 130, 246, 0.35)',
        bg: '#0C0F16',
      },
      base: {
        stepColor: 'text-accent-green',
        dot: 'bg-accent-green',
        border: 'rgba(16, 185, 129, 0.36)',
        activeBorder: 'rgba(16, 185, 129, 0.85)',
        rim: 'rgba(16, 185, 129, 0.35)',
        bg: '#0A0F13',
      },
    },
  },
} as const;

function FloatingArchitectureSculpture({
  project,
  reduceMotion,
}: {
  project: Project;
  reduceMotion: boolean;
}) {
  const theme = auraThemes[project.aura];
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const restY = project.indexLabel === '01' ? -13 : 13;
  const orbitRef = useRef({ srx: 14, sry: restY });
  const [hoveredLayer, setHoveredLayer] = useState<ArchitectureLayerNode['id'] | null>(null);

  useEffect(() => () => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const flushOrbit = () => {
    rafRef.current = null;
    const el = stageRef.current;
    if (!el) return;
    const { srx, sry } = orbitRef.current;
    el.style.setProperty('--srx', `${srx.toFixed(2)}deg`);
    el.style.setProperty('--sry', `${sry.toFixed(2)}deg`);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === 'touch' || window.innerWidth < 768) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));

    orbitRef.current = {
      srx: 14 - ny * 7.5,
      sry: restY + nx * 10,
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushOrbit);
    }
  };

  const handlePointerLeave = () => {
    setHoveredLayer(null);
    if (reduceMotion) return;
    orbitRef.current = { srx: 14, sry: restY };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushOrbit);
    }
  };

  return (
    <div
      ref={stageRef}
      role="img"
      aria-label={`${project.title} ${project.architectureCaption}: ${project.layers
        .map((layer) => `${layer.slabTitle} (${layer.slabSpec})`)
        .join('; ')}.`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ '--srx': '14deg', '--sry': `${restY}deg` } as CSSProperties}
      className="sculpture-3d-viewport relative py-2 sm:py-4 md:py-8"
    >
      {/* Crisp 3-Layer Obsidian 3D Slabs */}
      <div className="sculpture-3d-stack relative mx-auto flex max-w-lg flex-col gap-3 py-2 md:gap-5 md:py-4">
        {project.layers.map((layer) => {
          const tone = theme.layerTones[layer.id];
          const isHighlighted = hoveredLayer === layer.id;
          const isDimmed = hoveredLayer !== null && hoveredLayer !== layer.id;
          const zLift = reduceMotion ? 0 : layer.zDepth + (isHighlighted ? 14 : 0);

          return (
            <div
              key={layer.id}
              data-cursor-interactive
              onMouseEnter={() => setHoveredLayer(layer.id)}
              onMouseLeave={() => setHoveredLayer(null)}
              style={{
                transform: reduceMotion ? undefined : `translateZ(${zLift}px)`,
                opacity: isDimmed ? 0.65 : 1,
                borderColor: isHighlighted ? tone.activeBorder : tone.border,
                backgroundColor: tone.bg,
                boxShadow: isHighlighted
                  ? `inset 0 1px 0 ${tone.rim}, 0 16px 32px rgba(0, 0, 0, 0.6)`
                  : `inset 0 1px 0 ${tone.rim}, 0 10px 24px rgba(0, 0, 0, 0.42)`,
              }}
              className="sculpture-plane relative z-20 overflow-hidden rounded-lg border px-4 py-3.5 sm:px-5 sm:py-4 md:px-7 md:py-5"
            >
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className={`font-mono text-[10px] tracking-[0.2em] ${tone.stepColor}`}>{layer.step}</span>
                  <span className="font-display text-sm font-semibold tracking-tight text-text-main sm:text-base">
                    {layer.slabTitle}
                  </span>
                </div>
                <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${tone.dot}`} />
              </div>

              <p className="relative z-10 mt-1.5 pl-6 font-mono text-[11px] text-text-muted md:pl-7 md:text-xs">
                {layer.slabSpec}
              </p>
            </div>
          );
        })}
      </div>

      <p className="relative z-20 mt-3 text-center text-[9px] font-mono uppercase tracking-[0.16em] text-text-subtle md:mt-4">
        {project.architectureCaption}
      </p>
    </div>
  );
}

function ProjectExhibitionSpread({
  project,
  reversed,
  onClick,
  reduceMotion,
}: {
  project: Project;
  reversed: boolean;
  onClick: () => void;
  reduceMotion: boolean;
}) {
  const theme = auraThemes[project.aura];

  const editorialColumn = (
    <div className="min-w-0">
      <div className="mb-4 flex flex-wrap items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
        <span className={theme.indexColor}>{project.indexLabel}</span>
        <span className="text-text-subtle">·</span>
        <span className="text-text-main/90">{project.version}</span>
        <span className="text-text-subtle">·</span>
        <span>{project.domainLabel}</span>
      </div>

      <h3 className="font-display text-4xl font-semibold tracking-[-0.03em] text-text-main sm:text-5xl md:text-6xl">
        {project.title}
      </h3>

      <p className="mt-4 max-w-xl text-sm font-light leading-7 text-text-muted sm:text-[15px] sm:leading-7">
        {project.summary}
      </p>

      {/* 3 crisp single-line verified highlights */}
      <ul className="mt-6 space-y-2.5 border-l border-[rgba(242,239,233,0.12)] pl-4 text-xs leading-relaxed text-text-main/85 sm:text-[13px]">
        {project.cardHighlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span aria-hidden="true" className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${theme.tickColor}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Compact readable tech pills (icon + short name) */}
      <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Core technologies">
        {project.primaryTech.map((tech) => (
          <span
            key={tech}
            className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(242,239,233,0.1)] bg-surface px-2.5 py-1 text-[10px] font-mono text-text-main/85"
          >
            <TechnologyMark name={tech} className="h-3.5 w-3.5 shrink-0" />
            {tech}
          </span>
        ))}
      </div>

      {/* Clean action row */}
      <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
        <button
          type="button"
          onClick={onClick}
          data-cursor-label="Case study"
          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-[11px] font-mono uppercase tracking-[0.14em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 md:min-h-10 ${theme.primaryBtn}`}
        >
          Case study &amp; architecture <FiArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="GitHub ↗"
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase tracking-[0.14em] text-text-muted transition hover:text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 md:min-h-10 md:px-2"
        >
          <FiGithub aria-hidden="true" className="h-3.5 w-3.5" /> GitHub <FiArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </a>
        {project.releaseUrl && (
          <a
            href={project.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase tracking-[0.14em] text-accent-green/90 transition hover:text-accent-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-green/70 md:min-h-10 md:px-2"
          >
            <FiTag aria-hidden="true" className="h-3.5 w-3.5" /> Release {project.version} <FiArrowUpRight aria-hidden="true" className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );

  const sculptureColumn = (
    <FloatingArchitectureSculpture project={project} reduceMotion={reduceMotion} />
  );

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      data-section-accent={theme.sectionAccent}
      className="border-t border-[rgba(242,239,233,0.09)] py-10 first:border-t-0 first:pt-2 md:py-24 md:first:pt-4"
    >
      <div
        className={`grid items-center gap-8 md:gap-12 lg:gap-16 ${
          reversed ? 'lg:grid-cols-[1.06fr_0.94fr]' : 'lg:grid-cols-[0.94fr_1.06fr]'
        }`}
      >
        {reversed ? (
          <>
            <div className="order-2 lg:order-1">{sculptureColumn}</div>
            <div className="order-1 lg:order-2">{editorialColumn}</div>
          </>
        ) : (
          <>
            {editorialColumn}
            {sculptureColumn}
          </>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>('160px 0px');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeCaseStudy = useCallback(() => setSelectedProject(null), []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      className="portfolio-section relative overflow-hidden border-t border-[rgba(242,239,233,0.08)] bg-background py-14 sm:py-16 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12 lg:px-36 xl:px-20 2xl:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
          className="mb-8 sm:mb-10 md:mb-16"
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[rgba(242,239,233,0.18)]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-accent-cyan">03 / WORK</span>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-text-main sm:text-4xl md:text-5xl">
            Selected <span className="text-accent-amber">work</span>.
          </h2>
        </motion.div>

        <div className="relative z-20 flex flex-col">
          {projects.map((project, index) => (
            <ProjectExhibitionSpread
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
              onClick={() => setSelectedProject(project)}
              reduceMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && <CaseStudyModal project={selectedProject} onClose={closeCaseStudy} />}
      </AnimatePresence>
    </section>
  );
}

type ModalTab = 'overview' | 'architecture' | 'verification';

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const theme = auraThemes[project.aura];

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'overview', label: 'Notes & Highlights' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'verification', label: 'Verification' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="presentation"
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-end justify-center overscroll-none bg-[#07080B]/88 p-0 backdrop-blur-md md:items-center md:p-10"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        tabIndex={-1}
        initial={{ y: 28, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 28, opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-[92svh] max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-[rgba(242,239,233,0.14)] bg-surface shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 md:h-[min(88svh,880px)] md:max-h-none md:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`h-[2px] w-full shrink-0 bg-gradient-to-r ${theme.modalEdge}`} />

        <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between border-b border-[rgba(242,239,233,0.08)] bg-surface/95 px-4 py-2.5 backdrop-blur md:contents">
          <span className="truncate pr-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted md:hidden">
            {project.title}
          </span>
          <button
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close Case Study"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(242,239,233,0.14)] bg-background/80 text-text-muted transition-colors hover:border-[rgba(242,239,233,0.3)] hover:text-text-main focus:outline-none focus:ring-2 focus:ring-accent-cyan/60 md:absolute md:right-6 md:top-6 md:z-20"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <div
          data-lenis-prevent
          tabIndex={0}
          aria-label={`${project.title} case study content`}
          className="custom-scrollbar relative z-10 min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-4 py-6 focus:outline-none sm:px-6 md:px-14 md:py-16"
        >
          <div className="mb-8 max-w-3xl pr-12">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em]">
              <span className={theme.accentText}>Case study · {project.indexLabel}</span>
              <span className="text-text-subtle">/</span>
              <span className="text-text-muted">{project.version}</span>
            </div>
            <h2
              id="case-study-title"
              className="mb-3 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-text-main md:text-6xl"
            >
              {project.title}
            </h2>
            <p className="mb-4 text-sm font-medium text-text-muted">{project.subtitle}</p>
            <p className="text-base font-light leading-relaxed text-text-main/85 md:text-lg">{project.caseStudy.overview}</p>
          </div>

          <div className="mb-8 flex flex-wrap gap-x-4 gap-y-2 border-y border-[rgba(242,239,233,0.09)] py-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-text-muted"
              >
                <TechnologyMark name={t} className="h-3.5 w-3.5" />
                {t}
              </span>
            ))}
          </div>

          {/* Section Tabs */}
          <div
            role="tablist"
            aria-label="Case study sections"
            className="-mx-4 mb-6 flex flex-nowrap gap-5 overflow-x-auto whitespace-nowrap border-b border-[rgba(242,239,233,0.09)] px-4 md:mx-0 md:mb-8 md:flex-wrap md:gap-6 md:overflow-visible md:px-0"
          >
            {tabs.map((tab, tabIdx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`case-study-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`case-study-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                    e.preventDefault();
                    const dir = e.key === 'ArrowRight' ? 1 : -1;
                    const nextTab = tabs[(tabIdx + dir + tabs.length) % tabs.length];
                    setActiveTab(nextTab.id);
                    document.getElementById(`case-study-tab-${nextTab.id}`)?.focus();
                  }}
                  className={`min-h-11 shrink-0 cursor-pointer border-b-2 pb-3 text-[11px] font-mono uppercase tracking-[0.14em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 md:min-h-0 ${
                    selected
                      ? 'border-accent-cyan text-text-main'
                      : 'border-transparent text-text-muted hover:text-text-main'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === 'overview' && (
            <div
              id="case-study-panel-overview"
              role="tabpanel"
              aria-labelledby="case-study-tab-overview"
              className="space-y-8"
            >
              <div>
                <h3 className={`mb-4 text-[10px] font-mono uppercase tracking-widest ${theme.accentText}`}>
                  Verified capabilities
                </h3>
                <ul className="space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-l border-[rgba(242,239,233,0.12)] pl-4 text-sm font-light leading-relaxed text-text-main/85"
                    >
                      <FiCheck aria-hidden="true" className={`mt-1 h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[rgba(242,239,233,0.09)] pt-6">
                <h3 className="mb-2 text-[10px] font-mono uppercase tracking-widest text-text-subtle">Design direction</h3>
                <p className="text-sm font-light leading-relaxed text-text-muted">{project.caseStudy.direction}</p>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div
              id="case-study-panel-architecture"
              role="tabpanel"
              aria-labelledby="case-study-tab-architecture"
              className="space-y-8"
            >
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accent-cyan">
                  <FiCpu aria-hidden="true" className="h-3.5 w-3.5" /> Architecture flow
                </h3>
                <p className="text-sm font-light leading-relaxed text-text-main/85">{project.caseStudy.architecture}</p>
              </div>

              <div className="grid gap-6 border-t border-[rgba(242,239,233,0.09)] pt-6 md:grid-cols-3">
                {project.layers.map((layer) => {
                  const tone = theme.layerTones[layer.id];
                  return (
                    <div key={layer.id} className="border-l border-[rgba(242,239,233,0.12)] pl-4">
                      <span className={`block text-[9px] font-mono uppercase tracking-[0.16em] ${tone.stepColor}`}>
                        {layer.planeLabel}
                      </span>
                      <h4 className="mt-2 text-sm font-semibold text-text-main">{layer.title}</h4>
                      <p className="mt-1 text-xs text-text-muted">{layer.subtitle}</p>
                      <ul className="mt-3 space-y-1">
                        {layer.items.map((item) => (
                          <li key={item} className="text-[11px] font-mono text-text-muted">
                            · {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
              <p className="text-[9px] font-mono uppercase tracking-[0.14em] text-text-subtle">
                {project.architectureCaption}
              </p>
            </div>
          )}

          {activeTab === 'verification' && (
            <div
              id="case-study-panel-verification"
              role="tabpanel"
              aria-labelledby="case-study-tab-verification"
              className="grid gap-8 md:grid-cols-2"
            >
              <div className="border-l border-[rgba(242,239,233,0.12)] pl-5">
                <h3 className="mb-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accent-cyan">
                  <FiTerminal aria-hidden="true" className="h-3.5 w-3.5" /> Release &amp; test state
                </h3>
                <p className="text-sm font-light leading-relaxed text-text-main/85">{project.caseStudy.state}</p>
              </div>
              <div className="border-l border-[rgba(242,239,233,0.12)] pl-5">
                <h3 className="mb-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-accent-amber">
                  <FiShield aria-hidden="true" className="h-3.5 w-3.5" /> What I learned
                </h3>
                <p className="text-sm font-light leading-relaxed text-text-main/85">{project.caseStudy.learning}</p>
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[rgba(242,239,233,0.09)] pt-8">
            {project.github && (
              <Magnetic intensity={0.2}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="GitHub ↗"
                  className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-md bg-text-main px-6 py-3 text-[11px] font-mono uppercase tracking-widest text-background transition-opacity hover:opacity-90"
                >
                  <FiGithub className="h-4 w-4" /> GitHub Repository <FiArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>
            )}
            {project.releaseUrl && (
              <Magnetic intensity={0.2}>
                <a
                  href={project.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-md border border-accent-green/40 bg-accent-green/10 px-6 py-3 text-[11px] font-mono uppercase tracking-widest text-accent-green transition-colors hover:bg-accent-green/20"
                >
                  <FiTag className="h-4 w-4" /> Release {project.version} <FiArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
