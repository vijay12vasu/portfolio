import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { primaryNavigation, sectionNavigation } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';

const navSectionColors: Record<string, string> = {
  hero: '#38BDF8',
  about: '#818CF8',
  stack: '#2DD4BF',
  projects: '#F59E0B',
  beyond: '#C084FC',
  contact: '#FB7185',
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection();
  const activeColor = navSectionColors[activeSection] ?? '#38BDF8';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const focusFrame = window.requestAnimationFrame(() => {
      mobileNavRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
    });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !mobileNavRef.current) return;
      const links = Array.from(mobileNavRef.current.querySelectorAll<HTMLElement>('a[href]'));
      if (links.length === 0) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const updateScrolled = () => {
      setScrolled(window.scrollY > 50);
    };

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  return (
    <>
      <motion.nav 
        aria-label="Primary navigation"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-6 lg:px-12 transition-all duration-500 ease-out ${
          scrolled 
            ? 'py-3 md:py-4 bg-[#07080B]/90 backdrop-blur-md border-b border-[rgba(242,239,233,0.08)]' 
            : 'py-4 md:py-8 bg-transparent border-b border-transparent'
        }`}
      >
        <a 
          href="#hero" 
          aria-label="Home"
          className="text-lg font-medium tracking-wide text-text-main hover:text-accent-cyan transition-colors z-50 focus:outline-none focus:ring-2 focus:ring-accent-cyan/60 rounded"
        >
          VR
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {primaryNavigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded px-1 py-0.5 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 ${
                  isActive ? 'text-text-main' : 'text-text-muted/85 hover:text-text-main'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    style={{
                      backgroundColor: activeColor,
                      boxShadow: `0 0 10px ${activeColor}`,
                    }}
                    className="absolute -bottom-2.5 left-0 right-0 h-[1.5px] rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Toggle (44x44px hit target) */}
        <button 
          ref={menuButtonRef}
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          className="z-50 flex h-11 w-11 items-center justify-center rounded-lg text-white opacity-75 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className="space-y-1.5 w-5">
            <motion.div 
              animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 7 : 0 }} 
              className="w-full h-[1px] bg-white"
            />
            <motion.div 
              animate={{ opacity: mobileMenuOpen ? 0 : 1 }} 
              className="w-full h-[1px] bg-white"
            />
            <motion.div 
              animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -7 : 0 }} 
              className="w-full h-[1px] bg-white"
            />
          </div>
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileNavRef}
            id="mobile-navigation"
            role="navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(16px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-3 overflow-y-auto bg-[#06070A]/96 px-6 py-20 backdrop-blur-xl sm:gap-4"
          >
            {sectionNavigation.map((item, idx) => {
              const isActive = activeSection === item.id;
              const accent = navSectionColors[item.id] ?? '#38BDF8';
              return (
                <motion.a
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  style={
                    isActive
                      ? {
                          borderColor: `${accent}55`,
                          backgroundColor: `${accent}14`,
                          color: '#F2EFE9',
                        }
                      : undefined
                  }
                  className={`flex min-h-[44px] w-full max-w-xs items-center justify-center rounded-xl border px-5 py-2.5 font-mono text-sm uppercase tracking-[0.17em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 sm:text-base ${
                    isActive
                      ? 'font-medium'
                      : 'border-transparent text-white/65 hover:text-white focus-visible:text-white'
                  }`}
                >
                  <span style={{ color: isActive ? accent : undefined }} className="mr-3 text-[10px] text-accent-cyan/70">
                    {item.number}
                  </span>
                  {item.label}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
