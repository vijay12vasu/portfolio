import { motion, useReducedMotion } from 'framer-motion';
import { FiBookOpen, FiCpu, FiLayers } from 'react-icons/fi';
import { profile } from '../../data/profile';

export function About() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="about"
      data-section-accent="#818CF8"
      className="portfolio-section relative overflow-hidden border-t border-[rgba(242,239,233,0.08)] bg-background py-14 sm:py-16 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 42% 36% at 88% 16%, rgba(129, 140, 248, 0.11), transparent 70%), radial-gradient(ellipse 36% 32% at 12% 84%, rgba(56, 189, 248, 0.09), transparent 70%), radial-gradient(ellipse 28% 26% at 62% 82%, rgba(250, 204, 21, 0.055), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12 lg:px-36 xl:px-20 2xl:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-4 md:mb-12"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-accent-indigo">01 / IDENTITY</span>
          <span className="h-px w-14 bg-gradient-to-r from-accent-cyan/70 via-accent-indigo/60 to-accent-gold/50" />
        </motion.div>

        <div className="grid gap-8 md:gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="max-w-2xl font-display text-2xl font-medium leading-[1.3] tracking-[-0.03em] text-text-main sm:text-3xl lg:text-[2.45rem]">
              {profile.about.who_i_am}
            </p>

            <article className="mt-8 flex items-start gap-4 border-t border-[rgba(242,239,233,0.09)] pt-6 md:mt-12 md:pt-8">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-accent-gold/30 bg-accent-gold/10">
                <FiBookOpen aria-hidden="true" className="h-4 w-4 text-accent-gold" />
              </span>
              <div>
                <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-accent-gold/85">Education · 2024–2028</p>
                <h4 className="mt-1.5 text-sm font-medium text-text-main">B.E. Computer Science and Engineering</h4>
                <p className="mt-1 text-xs text-text-muted">Karpagam College of Engineering</p>
              </div>
            </article>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col divide-y divide-[rgba(242,239,233,0.09)] border-y border-[rgba(242,239,233,0.09)]"
          >
            <article className="py-5 md:py-6 sm:py-6">
              <div className="mb-3 flex items-center gap-3">
                <FiLayers aria-hidden="true" className="h-4 w-4 text-accent-cyan" />
                <h4 className="text-[10px] font-mono uppercase tracking-[0.18em] text-accent-cyan">Current work</h4>
              </div>
              <p className="text-sm leading-7 text-text-muted sm:text-[15px]">{profile.about.what_im_building}</p>
            </article>

            <article className="py-5 md:py-6 sm:py-6">
              <div className="mb-3 flex items-center gap-3">
                <FiCpu aria-hidden="true" className="h-4 w-4 text-accent-indigo" />
                <h4 className="text-[10px] font-mono uppercase tracking-[0.18em] text-accent-indigo">Focus</h4>
              </div>
              <p className="text-sm leading-7 text-text-muted sm:text-[15px]">{profile.about.what_im_learning}</p>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
