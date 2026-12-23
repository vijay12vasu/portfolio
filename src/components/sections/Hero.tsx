import { profile } from '../../data/profile';
import { useInViewport } from '../../hooks/useInViewport';
import { HeroCanvas } from '../ui/HeroCanvas';

export function Hero() {
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>('140px 0px');
  const fullName = profile.name.toUpperCase();

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-section-accent="#4F46E5"
      data-in-view={inView ? 'true' : 'false'}
      className="relative isolate flex min-h-[100svh] items-center bg-[#EFF0F4] py-16 md:min-h-screen md:py-28"
    >
      <HeroCanvas inView={inView} />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start px-6 text-left sm:px-10 md:px-12 lg:px-36 xl:px-20 2xl:px-12">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#4B5263] md:mb-5 md:text-[11px] md:tracking-[0.26em]">
          SOFTWARE · SYSTEMS · AI
        </p>

        <h1
          aria-label="Vijayaragavan R"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            wordSpacing: '0.28em',
          }}
          className="inline-block font-hero text-[clamp(1.85rem,7.2vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#111318] md:whitespace-nowrap md:text-[clamp(1.6rem,4.4vw,4.55rem)] md:leading-[1.04]"
        >
          {fullName}
        </h1>

        <p className="mt-4 max-w-xl text-[15px] font-normal leading-7 text-[#4B5263] md:mt-5 md:text-lg">
          Building backend systems, desktop software, and local AI tools.
        </p>
      </div>
    </section>
  );
}
