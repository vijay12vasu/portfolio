import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { journey } from '../../data/journey';

const milestoneColors = ['#818CF8', '#38BDF8', '#2DD4BF', '#34D399', '#FBBF24', '#FB7185'];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="journey"
      ref={containerRef}
      data-section-accent="#2DD4BF"
      className="portfolio-section relative overflow-hidden border-t border-[rgba(242,239,233,0.08)] bg-background py-24 md:py-32"
    >
      {/* Focused radial colour pools (zero heavy CSS filter blur) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 40% 32% at 18% 18%, rgba(129, 140, 248, 0.08), transparent 72%), radial-gradient(ellipse 40% 32% at 84% 52%, rgba(45, 212, 191, 0.075), transparent 72%), radial-gradient(ellipse 40% 32% at 24% 86%, rgba(251, 113, 133, 0.075), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="mb-16 max-w-3xl"
        >
          <div className="mb-6 flex flex-col gap-4 md:items-start">
            <span className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.24em] text-accent-teal">
              05 / JOURNEY
              <span className="h-px w-12 bg-gradient-to-r from-accent-indigo via-accent-teal to-accent-coral" />
            </span>
          </div>
          <h3 className="font-display text-4xl font-semibold tracking-[-0.03em] text-text-main md:text-6xl">
            A path still in <span className="text-accent-teal">progress</span>.
          </h3>
        </motion.div>

        <div className="preserve-3d relative mx-auto flex w-full max-w-4xl flex-col gap-12">
          {/* Central Z-Axis Line Base */}
          <div className="absolute bottom-0 left-[27px] top-0 w-[1px] bg-[rgba(242,239,233,0.1)] md:left-1/2 md:-translate-x-1/2" />

          {/* Multi-Color Chromatic Progression Rail */}
          <motion.div
            className="absolute left-[27px] top-0 z-10 w-[2px] origin-top md:left-1/2 md:-translate-x-1/2"
            style={{
              height: reduceMotion ? '100%' : lineHeight,
              background:
                'linear-gradient(180deg, #818CF8 0%, #38BDF8 20%, #2DD4BF 40%, #34D399 60%, #FBBF24 80%, #FB7185 100%)',
            }}
          />

          {journey.map((item, index) => {
            const isLeft = index % 2 === 0;
            const isCurrent = item.status === 'CURRENT';
            const stopColor = milestoneColors[index % milestoneColors.length];
            const depthZ = reduceMotion ? 0 : isCurrent ? 26 : (index - journey.length) * 14;

            return (
              <motion.div
                key={`${item.title}-${item.category}`}
                initial={reduceMotion ? false : { opacity: 0, x: isLeft ? -20 : 20, z: depthZ - 50 }}
                whileInView={{ opacity: 1, x: 0, z: depthZ }}
                viewport={{ once: true, margin: '-18%' }}
                transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
                className={`preserve-3d group relative flex w-full items-center gap-8 md:gap-16 ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'}`}
              >
                {/* Chromatic Milestone Node */}
                <div
                  className="absolute left-[18px] z-20 flex h-5 w-5 items-center justify-center rounded-full border bg-background transition-transform duration-300 group-hover:scale-110 md:left-1/2 md:-translate-x-1/2"
                  style={{
                    borderColor: stopColor,
                    boxShadow: `0 0 14px color-mix(in srgb, ${stopColor} 55%, transparent)`,
                  }}
                >
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: stopColor }} />
                </div>

                <div className="hidden md:block md:w-1/2" />

                {/* Non-clickable Milestone Card (explicitly cursor-default) */}
                <div className="w-full pl-16 md:w-1/2 md:pl-0">
                  <div
                    style={{
                      borderColor: isCurrent
                        ? `color-mix(in srgb, ${stopColor} 40%, rgba(242,239,233,0.12))`
                        : 'rgba(242,239,233,0.09)',
                    }}
                    className={`relative cursor-default rounded-lg border bg-surface/90 p-5 transition-colors duration-300 hover:border-[rgba(242,239,233,0.2)] sm:p-7 ${
                      isLeft ? 'md:mr-10 md:text-right' : 'md:ml-10'
                    }`}
                  >
                    <div className={`mb-4 flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest ${isLeft ? 'md:justify-end' : ''}`}>
                      <span style={{ color: stopColor }} className={isCurrent ? 'font-semibold' : ''}>
                        {item.status}
                      </span>
                      <span className="h-[1px] w-4 bg-[rgba(242,239,233,0.16)]" />
                      <span className="text-text-subtle">{item.category}</span>
                    </div>

                    <h4 className="mb-3 font-display text-2xl font-semibold tracking-tight text-text-main md:text-3xl">
                      {item.title}
                    </h4>
                    <p className="mb-6 text-[15px] font-light leading-relaxed text-text-muted">
                      {item.description}
                    </p>

                    <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : ''}`}>
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          style={
                            isCurrent
                              ? {
                                  borderColor: `color-mix(in srgb, ${stopColor} 35%, transparent)`,
                                  backgroundColor: `color-mix(in srgb, ${stopColor} 10%, transparent)`,
                                }
                              : undefined
                          }
                          className={`rounded-sm border px-2.5 py-1 text-[9px] font-mono uppercase tracking-widest ${
                            isCurrent
                              ? 'text-text-main/90'
                              : 'border-[rgba(242,239,233,0.09)] bg-background/60 text-text-muted'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
