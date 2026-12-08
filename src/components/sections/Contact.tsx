import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { profile } from '../../data/profile';
import { Magnetic } from '../ui/Magnetic';

export function Contact() {
  const reduceMotion = useReducedMotion() ?? false;
  const [copyState, setCopyState] = useState<'idle' | 'success' | 'error'>('idle');
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (copyTimeoutRef.current !== null) window.clearTimeout(copyTimeoutRef.current);
  }, []);

  const handleCopy = async () => {
    if (copyTimeoutRef.current !== null) window.clearTimeout(copyTimeoutRef.current);

    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(profile.contact.email);
      setCopyState('success');
    } catch {
      setCopyState('error');
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopyState('idle');
      copyTimeoutRef.current = null;
    }, 2400);
  };

  return (
    <section
      id="contact"
      data-section-accent="#FB7185"
      className="portfolio-section relative z-10 flex min-h-[68svh] items-center overflow-hidden border-t border-[rgba(242,239,233,0.08)] bg-background pb-20 pt-14 sm:pb-24 sm:pt-16 md:min-h-[82svh] md:py-40"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 44% 38% at 22% 84%, rgba(56, 189, 248, 0.09), transparent 70%), radial-gradient(ellipse 42% 38% at 78% 20%, rgba(251, 113, 133, 0.09), transparent 70%), radial-gradient(ellipse 36% 32% at 54% 70%, rgba(245, 158, 11, 0.065), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 text-center sm:px-6 md:px-12 lg:px-28 xl:px-16 2xl:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <div className="mb-8 flex items-center gap-4 md:mb-14">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-accent-cyan/70 sm:w-14" />
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent-coral">
              05 / CONTACT
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-accent-amber/70 sm:w-14" />
          </div>

          <h3 className="mb-8 max-w-3xl font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-text-main sm:text-5xl md:mb-14 md:text-6xl">
            If you’re building something <span className="text-accent-coral">interesting</span>, reach out.
          </h3>

          {/* Email Display + Copy Button */}
          <div className="relative z-20 mb-8 flex max-w-full flex-wrap items-center justify-center gap-2.5 sm:gap-4 md:mb-14">
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Send email"
              className="inline-flex min-h-11 items-center break-all rounded px-2 py-1 font-display text-[15px] font-bold tracking-tight text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 sm:text-lg md:min-h-0"
            >
              {profile.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              data-cursor-color={copyState === 'success' ? '#10B981' : '#F59E0B'}
              data-cursor-label={copyState === 'success' ? 'Copied' : 'Copy'}
              aria-label={copyState === 'success' ? 'Email copied' : copyState === 'error' ? 'Copy failed' : 'Copy email address'}
              aria-live="polite"
              className={`flex min-h-11 items-center gap-2 rounded-xl border px-4 py-1.5 transition-all focus:outline-none focus:ring-2 focus:ring-accent-cyan/40 md:min-h-0 md:px-3.5 ${
                copyState === 'success'
                  ? 'border-accent-green/70 bg-accent-green/18 text-accent-green shadow-[0_0_18px_rgba(16,185,129,0.28)]'
                  : copyState === 'error'
                    ? 'border-accent-amber/55 bg-accent-amber/15 text-accent-amber'
                    : 'border-white/10 bg-[#0D1017] text-text-muted hover:border-accent-amber/50 hover:text-text-main'
              }`}
            >
              <span className="text-[10px] font-mono font-medium uppercase tracking-widest">
                {copyState === 'success' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy'}
              </span>
            </button>
          </div>

          {/* Contact Links */}
          <div className="relative z-20 mt-2 flex w-full max-w-2xl flex-wrap justify-center gap-3 sm:gap-4">
            <Magnetic intensity={0.35}>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="GitHub ↗"
                aria-label="GitHub Profile"
                className="group flex min-h-11 min-w-[8.5rem] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#0D1017] px-5 py-3 text-white/60 transition duration-300 hover:border-white/25 hover:bg-white/[0.04] hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30 sm:min-w-44 md:min-h-0 md:px-6 md:py-3.5"
              >
                <FiGithub aria-hidden="true" size={17} />
                <span className="text-[10px] font-mono uppercase tracking-widest sm:text-[11px]">GitHub</span>
              </a>
            </Magnetic>

            <Magnetic intensity={0.35}>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="group flex min-h-11 min-w-[8.5rem] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#0D1017] px-5 py-3 text-white/60 transition duration-300 hover:border-white/25 hover:bg-white/[0.04] hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30 sm:min-w-44 md:min-h-0 md:px-6 md:py-3.5"
              >
                <FiLinkedin aria-hidden="true" size={17} />
                <span className="text-[10px] font-mono uppercase tracking-widest sm:text-[11px]">LinkedIn</span>
              </a>
            </Magnetic>

            <Magnetic intensity={0.35}>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Send Email"
                className="group flex min-h-11 min-w-[8.5rem] items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#0D1017] px-5 py-3 text-white/60 transition duration-300 hover:border-white/25 hover:bg-white/[0.04] hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30 sm:min-w-44 md:min-h-0 md:px-6 md:py-3.5"
              >
                <FiMail aria-hidden="true" size={17} />
                <span className="text-[10px] font-mono uppercase tracking-widest sm:text-[11px]">Email</span>
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
