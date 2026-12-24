import { motion, useReducedMotion } from 'framer-motion';
import { FiBookOpen, FiBriefcase, FiCpu } from 'react-icons/fi';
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
        <h2 className="sr-only">Identity</h2>
        <div className="mb-8 flex items-center gap-4 md:mb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#4B5263]">
            <span className="text-[#4F46E5]">01</span> / IDENTITY
          </span>
          <span className="h-px w-14 bg-[#D3D7E2]" />
        </div>

        <div className="grid gap-8 md:gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="max-w-2xl font-display text-2xl font-medium leading-[1.3] tracking-[-0.03em] text-[#111318] sm:text-3xl lg:text-[2.25rem]">
              {profile.about.who_i_am}
            </p>

            <article className="relative mt-8 flex items-start gap-4 rounded-xl border border-[#D3D7E2] bg-[#F9FAFC] p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.14)] transition-colors duration-200 hover:border-[#4F46E5] md:mt-10">
              <CornerCrosshairs />
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#D3D7E2] bg-[#E4E7EF]">
                <FiBookOpen aria-hidden="true" className="h-4 w-4 text-[#111318]" />
              </span>
              <div className="min-w-0">
                <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#4F46E5]">
                  Education · {profile.education.period} · {profile.education.cgpa}
                </p>
                <h3 className="mt-1.5 font-sans text-sm font-medium tracking-normal text-[#111318]">
                  {profile.education.degree}
                </h3>
                <p className="mt-1 text-xs text-[#4B5263]">{profile.education.institution}</p>
                <p className="mt-3 border-t border-[#D3D7E2] pt-2.5 text-[11px] font-mono leading-relaxed text-[#596275]">
                  {profile.education.coursework}
                </p>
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
            <article className="relative flex items-start gap-4 rounded-xl border border-[#D3D7E2] bg-[#F9FAFC] p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.14)] transition-colors duration-200 hover:border-[#4F46E5]">
              <CornerCrosshairs />
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#D3D7E2] bg-[#E4E7EF]">
                <FiBriefcase aria-hidden="true" className="h-4 w-4 text-[#111318]" />
              </span>
              <div className="min-w-0">
                <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#4F46E5]">
                  Experience · {profile.experience.period}
                </p>
                <h3 className="mt-1.5 font-sans text-sm font-medium tracking-normal text-[#111318]">
                  {profile.experience.role}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#596275]">{profile.experience.company}</p>
                <p className="mt-2.5 text-sm leading-6 text-[#4B5263]">{profile.experience.summary}</p>
              </div>
            </article>

            <article className="relative rounded-xl border border-[#D3D7E2] bg-[#F9FAFC] p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.14)] transition-colors duration-200 hover:border-[#4F46E5]">
              <CornerCrosshairs />
              <div className="mb-2.5 flex items-center gap-3">
                <FiCpu aria-hidden="true" className="h-4 w-4 text-[#111318]" />
                <h3 className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#111318]">Current Focus</h3>
              </div>
              <p className="text-sm leading-7 text-[#4B5263] sm:text-[15px]">
                {profile.about.what_im_building} {profile.about.what_im_learning}
              </p>
            </article>
          </motion.div>
        </div>

        {/* Compact Credentials & Recognition Strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 border-t border-[#D3D7E2] pt-8 md:mt-12"
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#596275]">
              Certifications &amp; Credentials
            </h3>
          </div>

          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {profile.certifications.map((cert) => (
              <li key={cert.title} className="border-l border-[#D3D7E2] pl-3.5">
                <p className="text-xs font-medium leading-snug text-[#111318] sm:text-[13px]">{cert.title}</p>
                <p className="mt-0.5 text-[11px] font-mono text-[#596275]">
                  {cert.issuer} · {cert.date}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#D3D7E2] pt-5">
            <h3 className="mr-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#596275]">
              Activities &amp; Membership
            </h3>
            {profile.activities.map((item) => (
              <span
                key={item}
                className="rounded-md border border-[#D3D7E2] bg-[#F9FAFC] px-2.5 py-1 text-[11px] font-mono text-[#4B5263]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
