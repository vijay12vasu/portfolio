import { useEffect, useRef } from 'react';
import type { PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skillCategories, type SkillCategory, type SkillItem } from '../../data/skills';
import { useInViewport } from '../../hooks/useInViewport';
import { TechnologyMark } from '../ui/TechnologyMark';

const categoryLabels: Record<string, string> = {
  CORE: 'Programming Languages',
  WEB: 'Web Development',
  DATA: 'Data & Databases',
  'AI & FRAMEWORKS': 'AI & Frameworks',
  'CURRENTLY LEARNING': 'Currently Learning',
};

function TechnologyTile({ skill, index, reduceMotion }: { skill: SkillItem; index: number; reduceMotion: boolean }) {
  const tileRef = useRef<HTMLLIElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerStateRef = useRef({ rx: 0, ry: 0 });

  const learning = skill.status === 'LEARNING' || skill.status === 'EXPLORING';

  useEffect(() => () => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const flushStyles = () => {
    rafRef.current = null;
    const el = tileRef.current;
    if (!el) return;
    const { rx, ry } = pointerStateRef.current;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  };

  const handlePointerMove = (event: PointerEvent<HTMLLIElement>) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const ny = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;

    pointerStateRef.current = {
      rx: -ny * 5.5,
      ry: nx * 5.5,
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flushStyles);
    }
  };

  const handleLeave = () => {
    if (reduceMotion) return;
    pointerStateRef.current = { rx: 0, ry: 0 };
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
      className="tools-tile-3d group min-w-0 list-none"
    >
      <div
        tabIndex={0}
        aria-label={`${skill.name}, ${skill.status.toLowerCase()}`}
        className="tools-tile preserve-3d relative isolate flex min-h-12 min-w-0 items-center gap-2.5 overflow-hidden rounded-lg border px-2.5 py-2 outline-none transition-[border-color,background-color,transform,box-shadow] duration-250 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 focus-visible:outline-none md:min-h-14 md:gap-3 md:px-3 md:py-2.5 motion-reduce:transform-none motion-reduce:transition-none"
      >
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
          className="min-w-0 flex-1 truncate text-xs font-medium text-[#141413] sm:text-[13px]"
        >
          {skill.name}
        </span>
        <span
          aria-hidden="true"
          style={reduceMotion ? undefined : { transform: 'translateZ(12px)' }}
          className={`tools-status h-1.5 w-1.5 shrink-0 rounded-full ring-2 ring-[#FCFBF8] ${learning ? 'tools-status-learning' : 'tools-status-working'}`}
          title={skill.status}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1.5 h-1 w-1 rounded-[1px] bg-[#C84B24] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
        />
      </div>
    </motion.li>
  );
}

function CategoryRow({ category, index, reduceMotion }: { category: SkillCategory; index: number; reduceMotion: boolean }) {
  const label = categoryLabels[category.domain] ?? category.domain;

  return (
    <motion.section
      aria-labelledby={`skill-category-${index}`}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
      className="tools-category grid gap-3 border-t border-[#E2DFD7] py-4 first:border-t-0 first:pt-0 sm:py-5 md:gap-4 md:py-6 lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-8 lg:py-6"
    >
      <div className="tools-category-heading flex items-center gap-3 lg:block">
        <span className="tools-category-number font-mono text-[9px] tracking-[0.18em] text-[#C84B24] lg:mb-2 lg:block">
          0{index + 1} <i aria-hidden="true" className="text-[#78716C]">/</i>
        </span>
        <h4 id={`skill-category-${index}`} className="relative w-fit text-[10px] font-mono uppercase tracking-[0.19em] text-[#141413] lg:mt-2">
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
      data-section-accent="#C84B24"
      data-in-view={inView ? 'true' : 'false'}
      className="tools-section relative isolate scroll-mt-16 overflow-hidden border-t border-[#E2DFD7] bg-[#F5F3EE] py-14 sm:py-16 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="tools-grid absolute inset-0" />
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
            <span aria-hidden="true" className="h-px w-10 bg-[#E2DFD7]" />
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#57534E]">
              <span className="text-[#C84B24]">02</span> / TOOLS
            </p>
          </div>
          <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#141413] sm:text-4xl md:text-5xl">
            Tools I build with.
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[9px] font-mono uppercase tracking-[0.15em] text-[#57534E]" aria-label="Skill status legend">
            <span className="inline-flex items-center gap-2"><i aria-hidden="true" className="tools-status-working h-1.5 w-1.5 rounded-full" />Working with</span>
            <span className="inline-flex items-center gap-2"><i aria-hidden="true" className="tools-status-learning h-1.5 w-1.5 rounded-full" />Currently learning</span>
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
