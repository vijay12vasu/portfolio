import { motion, useReducedMotion } from 'framer-motion';
import { FiBookOpen, FiCpu, FiLayers } from 'react-icons/fi';
import { profile } from '../../data/profile';

function CornerCrosshairs() {
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2 select-none font-mono text-[10px] leading-none text-[#D3D7E2]">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2 select-none font-mono text-[10px] leading-none text-[#D3D7E2]">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2.5 select-none font-mono text-[10px] leading-none text-[#D3D7E2]">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2.5 select-none font-mono text-[10px] leading-none text-[#D3D7E2]">+</span>
    </>
  );
}

export function About() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="about"
      data-section-accent="#4F46E5"
      className="portfolio-section relative overflow-hidden border-t border-[#D3D7E2] bg-[#EFF0F4] py-14 sm:py-16 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-12 lg:px-36 xl:px-20 2xl:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-4 md:mb-12"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#4B5263]">
            <span className="text-[#4F46E5]">01</span> / IDENTITY
          </span>
          <span className="h-px w-14 bg-[#D3D7E2]" />
        </motion.div>

        <div className="grid gap-8 md:gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="max-w-2xl font-display text-2xl font-medium leading-[1.3] tracking-[-0.03em] text-[#111318] sm:text-3xl lg:text-[2.45rem]">
              {profile.about.who_i_am}
            </p>

            <article className="relative mt-8 flex items-start gap-4 rounded-xl border border-[#D3D7E2] bg-[#F9FAFC] p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.14)] transition-colors duration-200 hover:border-[#4F46E5] md:mt-10">
              <CornerCrosshairs />
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#D3D7E2] bg-[#E4E7EF]">
                <FiBookOpen aria-hidden="true" className="h-4 w-4 text-[#111318]" />
              </span>
              <div>
                <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#4F46E5]">Education · 2024–2028</p>
                <h4 className="mt-1.5 text-sm font-medium text-[#111318]">B.E. Computer Science and Engineering</h4>
                <p className="mt-1 text-xs text-[#4B5263]">Karpagam College of Engineering</p>
              </div>
            </article>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4"
          >
            <article className="relative rounded-xl border border-[#D3D7E2] bg-[#F9FAFC] p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.14)] transition-colors duration-200 hover:border-[#4F46E5]">
              <CornerCrosshairs />
              <div className="mb-3 flex items-center gap-3">
                <FiLayers aria-hidden="true" className="h-4 w-4 text-[#111318]" />
                <h4 className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#111318]">Current work</h4>
              </div>
              <p className="text-sm leading-7 text-[#4B5263] sm:text-[15px]">{profile.about.what_im_building}</p>
            </article>

            <article className="relative rounded-xl border border-[#D3D7E2] bg-[#F9FAFC] p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.14)] transition-colors duration-200 hover:border-[#4F46E5]">
              <CornerCrosshairs />
              <div className="mb-3 flex items-center gap-3">
                <FiCpu aria-hidden="true" className="h-4 w-4 text-[#111318]" />
                <h4 className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#111318]">Focus</h4>
              </div>
              <p className="text-sm leading-7 text-[#4B5263] sm:text-[15px]">{profile.about.what_im_learning}</p>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
