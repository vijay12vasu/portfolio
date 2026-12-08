import { sectionNavigation } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';

const sectionColors: Record<string, string> = {
  hero: '#38BDF8',
  about: '#818CF8',
  stack: '#2DD4BF',
  projects: '#F59E0B',
  beyond: '#C084FC',
  contact: '#FB7185',
};

export function SpatialNav() {
  const active = useActiveSection();

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex xl:left-6"
    >
      {/* Subtle 1px vertical track line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-[3px] top-1.5 w-px bg-[rgba(242,239,233,0.12)]"
      />

      {sectionNavigation.map((section) => {
        const isActive = active === section.id;
        const accent = sectionColors[section.id] ?? '#38BDF8';
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-3.5 whitespace-nowrap rounded py-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-cyan/70"
          >
            {/* Glowing active indicator dot/bar on the vertical track */}
            <span
              aria-hidden="true"
              style={
                isActive
                  ? {
                      backgroundColor: accent,
                      boxShadow: `0 0 10px ${accent}`,
                    }
                  : undefined
              }
              className={`relative z-10 block shrink-0 rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-4 w-[7px]'
                  : 'ml-[1px] h-[5px] w-[5px] bg-[rgba(242,239,233,0.28)] group-hover:scale-125 group-hover:bg-text-main/80'
              }`}
            />

            <span
              style={isActive ? { color: accent } : undefined}
              className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                isActive
                  ? 'font-medium'
                  : 'text-text-muted/75 group-hover:text-text-main'
              }`}
            >
              <span className="mr-2 tabular-nums opacity-75">{section.number}</span>
              {section.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
