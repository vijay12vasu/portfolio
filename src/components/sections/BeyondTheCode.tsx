import { motion, useReducedMotion } from 'framer-motion';

export function BeyondTheCode() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="beyond"
      data-section-accent="#4F46E5"
      aria-labelledby="beyond-title"
      className="relative flex min-h-[42svh] items-center justify-center overflow-hidden border-t border-[#D3D7E2] bg-[#EFF0F4] py-14 sm:py-16 md:min-h-[68svh] md:py-32"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center md:px-12 lg:px-36 xl:px-20 2xl:px-12"
      >
        <div className="border-y border-[#D3D7E2] py-10 sm:py-12 md:py-14">
          <p
            id="beyond-title"
            className="mb-5 flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-[0.24em] text-[#4B5263] md:mb-7"
          >
            <span aria-hidden="true" className="h-px w-10 bg-[#D3D7E2]" />
            <span>
              <span className="text-[#4F46E5]">04</span> / BEYOND
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-[#D3D7E2]" />
          </p>
          <blockquote className="mx-auto max-w-3xl font-editorial italic text-3xl leading-[1.15] tracking-tight text-[#111318] sm:text-4xl md:text-5xl">
            “I learn by building things I don’t completely understand yet.”
          </blockquote>
        </div>
      </motion.div>
    </section>
  );
}
