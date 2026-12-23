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
      className="relative isolate flex min-h-[76svh] items-center bg-[#EFF0F4] pb-12 pt-24 sm:min-h-[80svh] sm:pb-14 sm:pt-28 md:pb-16 md:pt-28 lg:min-h-[82svh] lg:max-h-[780px]"
    >
      <HeroCanvas inView={inView} />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start px-6 text-left sm:px-10 md:px-12 lg:px-36 xl:px-20 2xl:px-12">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#4B5263] md:mb-3.5 md:text-[11px] md:tracking-[0.26em]">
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

        <p className="mt-3.5 max-w-xl text-[15px] font-normal leading-7 text-[#4B5263] md:mt-4 md:text-lg">
          Building backend systems, desktop software, and local AI tools.
        </p>
      </div>
    </section>
  );
}
