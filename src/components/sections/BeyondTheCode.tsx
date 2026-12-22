import { motion, useReducedMotion } from 'framer-motion';

export function BeyondTheCode() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="beyond"
      data-section-accent="#C84B24"
      aria-labelledby="beyond-title"
      className="relative flex min-h-[42svh] items-center justify-center overflow-hidden border-t border-[#E2DFD7] bg-[#F5F3EE] py-14 sm:py-16 md:min-h-[68svh] md:py-32"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center md:px-12 lg:px-36 xl:px-20 2xl:px-12"
      >
        <div className="border-y border-[#E2DFD7] py-10 sm:py-12 md:py-14">
          <p
            id="beyond-title"
            className="mb-5 flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-[0.24em] text-[#57534E] md:mb-7"
          >
            <span aria-hidden="true" className="h-px w-10 bg-[#E2DFD7]" />
            <span>
              <span className="text-[#C84B24]">04</span> / BEYOND
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-[#E2DFD7]" />
          </p>
          <blockquote className="mx-auto max-w-3xl font-editorial italic text-3xl leading-[1.15] tracking-tight text-[#141413] sm:text-4xl md:text-5xl">
            “I learn by building things I don’t completely understand yet.”
          </blockquote>
        </div>
      </motion.div>
    </section>
  );
}
