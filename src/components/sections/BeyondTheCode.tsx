import { motion, useReducedMotion } from 'framer-motion';

export function BeyondTheCode() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="beyond"
      data-section-accent="#C084FC"
      aria-labelledby="beyond-title"
      className="relative flex min-h-[42svh] items-center justify-center overflow-hidden border-t border-[rgba(242,239,233,0.08)] bg-background py-14 sm:py-16 md:min-h-[68svh] md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 52% at 50% 52%, rgba(192, 132, 252, 0.085), rgba(56, 189, 248, 0.045) 50%, transparent 74%)',
        }}
      />
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center md:px-12 lg:px-36 xl:px-20 2xl:px-12"
      >
        <p
          id="beyond-title"
          className="mb-5 flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-[0.24em] text-accent-amethyst md:mb-8"
        >
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-accent-cyan/60" />
          04 / BEYOND
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-accent-amber/60" />
        </p>
        <blockquote className="mx-auto max-w-3xl font-display text-2xl font-medium leading-[1.28] tracking-[-0.03em] text-text-main sm:text-3xl md:text-4xl lg:text-[2.75rem]">
          “I learn by building things I don’t completely understand yet.”
        </blockquote>
      </motion.div>
    </section>
  );
}
