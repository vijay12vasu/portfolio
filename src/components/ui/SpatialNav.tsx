import { sectionNavigation } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';

export function SpatialNav() {
  const active = useActiveSection();

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex xl:left-6"
    >
      {/* Subtle 1px architectural vertical track line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-[3px] top-1.5 w-px bg-[#E2DFD7]"
      />

      {sectionNavigation.map((section) => {
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-3.5 whitespace-nowrap rounded py-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C84B24]"
          >
            {/* Active editorial vermilion pill / graphite resting dot */}
            <span
              aria-hidden="true"
              className={`relative z-10 block shrink-0 rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-4 w-[7px] bg-[#C84B24]'
                  : 'ml-[1px] h-[5px] w-[5px] bg-[#141413]/25 group-hover:scale-125 group-hover:bg-[#141413]/80'
              }`}
            />

            <span
              className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                isActive
                  ? 'font-medium text-[#141413]'
                  : 'text-[#57534E] group-hover:text-[#141413]'
              }`}
            >
              <span className={`mr-2 tabular-nums ${isActive ? 'text-[#C84B24]' : 'opacity-70'}`}>
                {section.number}
              </span>
              {section.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
