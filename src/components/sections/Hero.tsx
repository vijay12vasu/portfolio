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
      data-section-accent="#38BDF8"
      data-in-view={inView ? 'true' : 'false'}
      className="relative isolate flex min-h-screen items-center bg-[#06070A] py-24 md:py-28"
    >
      <HeroCanvas inView={inView} />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start px-6 text-left sm:px-10 md:px-12 lg:px-36 xl:px-20 2xl:px-12">
        <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.26em] text-text-muted">
          SOFTWARE · SYSTEMS · AI
        </p>

        <h1
          aria-label="Vijayaragavan R"
          style={{
            wordSpacing: '0.28em',
            backgroundImage: 'linear-gradient(125deg, #FFFFFF 0%, #EFF6FF 52%, #DDD6FE 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 2px 6px rgba(6, 7, 10, 0.96)) drop-shadow(0 8px 26px rgba(6, 7, 10, 0.85))',
          }}
          className="inline-block font-hero text-[clamp(1.6rem,4.4vw,4.55rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-transparent md:whitespace-nowrap"
        >
          {fullName}
        </h1>

        <p className="mt-5 max-w-xl text-base font-normal leading-7 text-text-main/75 md:text-lg">
          Building backend systems, desktop software, and local AI tools.
        </p>
      </div>
    </section>
  );
}
