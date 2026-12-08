import { useEffect, useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skillCategories, type SkillCategory, type SkillItem } from '../../data/skills';
import { getTechnologyColor } from '../../data/technologyColors';
import { useInViewport } from '../../hooks/useInViewport';
import { TechnologyMark } from '../ui/TechnologyMark';

const categoryLabels: Record<string, string> = {
  CORE: 'Programming Languages',
  WEB: 'Web Development',
  DATA: 'Data & Databases',
  'AI & FRAMEWORKS': 'AI & Frameworks',
  'CURRENTLY LEARNING': 'Currently Learning',
};

const categoryAccents = ['#38BDF8', '#C084FC', '#34D399', '#FBBF24', '#FB7185'];

function TechnologyTile({ skill, index, reduceMotion }: { skill: SkillItem; index: number; reduceMotion: boolean }) {
  const tileRef = useRef<HTMLLIElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerStateRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const learning = skill.status === 'LEARNING' || skill.status === 'EXPLORING';
  const color = getTechnologyColor(skill.name);

  useEffect(() => () => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const flushStyles = () => {
    rafRef.current = null;
    const el = tileRef.current;
    if (!el) return;
    const { rx, ry, gx, gy } = pointerStateRef.current;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--gx', `${gx.toFixed(1)}%`);
    el.style.setProperty('--gy', `${gy.toFixed(1)}%`);
  };

  const handlePointerMove = (event: PointerEvent<HTMLLIElement>) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const ny = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;

    pointerStateRef.current = {
      rx: -ny * 6.5,
      ry: nx * 6.5,
      gx: ((nx + 1) / 2) * 100,
      gy: ((ny + 1) / 2) * 100,
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushStyles);
    }
  };

  const handleLeave = () => {
    if (reduceMotion) return;
    pointerStateRef.current = { rx: 0, ry: 0, gx: 50, gy: 50 };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushStyles);
    }
  };

  return (
    <motion.li
      ref={tileRef}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-28px' }}
      transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : Math.min(index * 0.03, 0.16) }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleLeave}
      onBlur={handleLeave}
      style={{ '--skill-color': color } as CSSProperties}
      className="tools-tile-3d group min-w-0 list-none"
    >
      <div
        tabIndex={0}
        data-cursor-color={color}
        aria-label={`${skill.name}, ${skill.status.toLowerCase()}`}
        className="tools-tile preserve-3d relative isolate flex min-h-12 min-w-0 items-center gap-2.5 overflow-hidden rounded-lg border px-2.5 py-2 outline-none transition-[border-color,background-color,transform,box-shadow] duration-250 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 focus-visible:outline-none md:min-h-14 md:gap-3 md:px-3 md:py-2.5 motion-reduce:transform-none motion-reduce:transition-none"
      >
        <span
          aria-hidden="true"
          className="tools-tile-pointer pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
        />
        <span
          style={reduceMotion ? undefined : { transform: 'translateZ(14px)' }}
          className="tools-tile-icon relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
        >
          <TechnologyMark
            name={skill.name}
            className="h-[1.125rem] w-[1.125rem] transition-transform duration-250 group-hover:scale-110 group-focus-within:scale-110 motion-reduce:transform-none motion-reduce:transition-none"
          />
        </span>
        <span
          style={reduceMotion ? undefined : { transform: 'translateZ(10px)' }}
          className="min-w-0 flex-1 truncate text-xs font-medium text-text-main/80 transition-colors duration-200 group-hover:text-text-main group-focus-within:text-text-main sm:text-[13px]"
        >
          {skill.name}
        </span>
        <span
          aria-hidden="true"
          style={reduceMotion ? undefined : { transform: 'translateZ(12px)' }}
          className={`tools-status h-1.5 w-1.5 shrink-0 rounded-full ring-2 ring-background ${learning ? 'tools-status-learning' : 'tools-status-working'}`}
          title={skill.status}
        />
        <span className="tools-tile-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3" aria-hidden="true" />
      </div>
    </motion.li>
  );
}

function CategoryRow({ category, index, reduceMotion }: { category: SkillCategory; index: number; reduceMotion: boolean }) {
  const label = categoryLabels[category.domain] ?? category.domain;
  const accent = categoryAccents[index % categoryAccents.length];

  return (
    <motion.section
      aria-labelledby={`skill-category-${index}`}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
      style={{ '--category-accent': accent } as CSSProperties}
      className="tools-category grid gap-3 border-t border-[rgba(242,239,233,0.08)] py-4 first:border-t-0 first:pt-0 sm:py-5 md:gap-4 md:py-6 lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-8 lg:py-6"
    >
      <div className="tools-category-heading flex items-center gap-3 lg:block">
        <span className="tools-category-number font-mono text-[9px] tracking-[0.18em] text-text-subtle lg:mb-2 lg:block">
          0{index + 1} <i aria-hidden="true">/</i>
        </span>
        <h4 id={`skill-category-${index}`} className="relative w-fit text-[10px] font-mono uppercase tracking-[0.19em] text-text-main/80 lg:mt-2">
          <span className="tools-category-marker mr-2 inline-block h-1.5 w-1.5 rounded-full" aria-hidden="true" />
          {label}
          <span className="tools-category-underline absolute -bottom-2 left-0 h-px w-12" aria-hidden="true" />
        </h4>
      </div>
      <ul aria-label={label} className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-2.5 lg:grid-cols-4">
        {category.skills.map((skill, skillIndex) => (
          <TechnologyTile key={skill.name} skill={skill} index={skillIndex} reduceMotion={reduceMotion} />
        ))}
      </ul>
    </motion.section>
  );
}

export function TechStack() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>('140px 0px');

  return (
    <section
      id="stack"
      ref={sectionRef}
      data-section-accent="#2DD4BF"
      data-in-view={inView ? 'true' : 'false'}
      className="tools-section relative isolate scroll-mt-16 overflow-hidden border-t border-[rgba(242,239,233,0.08)] bg-background py-14 sm:py-16 md:py-24"
    >
      <div className="tools-atmosphere pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="tools-ambient tools-ambient-cyan absolute -left-40 top-16 h-[30rem] w-[30rem] rounded-full" />
        <div className="tools-ambient tools-ambient-amber absolute -right-40 top-[38%] h-[28rem] w-[28rem] rounded-full" />
        <div className="tools-grid absolute inset-0" />
        <div className="tools-vignette absolute inset-0" />
      </div>

      <div className="tools-inner relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-36 xl:px-20 2xl:px-12">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-32px' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="mb-8 max-w-3xl md:mb-12"
        >
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-[rgba(242,239,233,0.18)]" />
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-accent-cyan">02 / TOOLS</p>
          </div>
          <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-text-main sm:text-4xl md:text-5xl">
            Tools I <span className="text-accent-cyan">build</span> with.
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[9px] font-mono uppercase tracking-[0.15em] text-text-muted" aria-label="Skill status legend">
            <span className="inline-flex items-center gap-2"><i aria-hidden="true" className="tools-legend-dot tools-status-working h-1.5 w-1.5 rounded-full" />Working with</span>
            <span className="inline-flex items-center gap-2"><i aria-hidden="true" className="tools-legend-dot tools-status-learning h-1.5 w-1.5 rounded-full" />Currently learning</span>
          </div>
        </motion.header>

        <div className="w-full">
          {skillCategories.map((category, index) => (
            <CategoryRow key={category.domain} category={category} index={index} reduceMotion={prefersReducedMotion} />
          ))}
        </div>
      </div>
    </section>
  );
}
