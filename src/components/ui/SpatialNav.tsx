import { handleHeroLinkClick, sectionNavigation } from '../../data/navigation';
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
        className="pointer-events-none absolute bottom-1.5 left-[3px] top-1.5 w-px bg-[#D3D7E2]"
      />

      {sectionNavigation.map((section) => {
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={section.id === 'hero' ? handleHeroLinkClick : undefined}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-3.5 whitespace-nowrap rounded py-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4F46E5]"
          >
            {/* Active architectural indigo pill / obsidian resting dot */}
            <span
              aria-hidden="true"
              className={`relative z-10 block shrink-0 rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-4 w-[7px] bg-[#4F46E5]'
                  : 'ml-[1px] h-[5px] w-[5px] bg-[#111318]/25 group-hover:scale-125 group-hover:bg-[#111318]'
              }`}
            />

            <span
              className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                isActive
                  ? 'font-medium text-[#111318]'
                  : 'text-[#4B5263] group-hover:text-[#111318]'
              }`}
            >
              <span className={`mr-2 tabular-nums ${isActive ? 'text-[#4F46E5]' : 'opacity-70'}`}>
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
