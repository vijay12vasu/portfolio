import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { handleHeroLinkClick, primaryNavigation, sectionNavigation, stripHeroHash } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showBrandName, setShowBrandName] = useState(false);
  const activeSection = useActiveSection();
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
    stripHeroHash();

    const updateScrolled = () => {
      const y = window.scrollY;
      setScrolled((prev) => (prev === (y > 50) ? prev : y > 50));
      setShowBrandName((prev) => (prev === (y > 260) ? prev : y > 260));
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
            ? 'py-3 md:py-4 bg-[#EFF0F4]/85 backdrop-blur-md border-b border-[#D3D7E2]' 
            : 'py-4 md:py-8 bg-transparent border-b border-transparent'
        }`}
      >
        <a
          href="#hero"
          aria-label="Vijayaragavan R — back to top"
          onClick={(e) => {
            handleHeroLinkClick(e);
            setMobileMenuOpen(false);
            if (e.detail > 0) {
              e.currentTarget.blur();
            }
          }}
          className="group z-50 inline-flex min-h-11 select-none items-center gap-2.5 outline-none [-webkit-tap-highlight-color:transparent] focus:outline-none focus-visible:outline-none md:min-h-0"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6 shrink-0 overflow-visible transition-opacity duration-150 group-focus-visible:opacity-75 motion-reduce:transition-none"
          >
            {/* Bottom plate (03 // DATA) */}
            <path
              d="M12 13.2L21 16.7L12 20.2L3 16.7Z"
              fill="#E4E7EF"
              fillOpacity="0.45"
              stroke="#111318"
              strokeOpacity="0.45"
              strokeWidth="1.35"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-y-[1px] motion-reduce:transform-none motion-reduce:transition-none"
            />
            {/* Middle plate (02 // CORE) */}
            <path
              d="M12 8.5L21 12L12 15.5L3 12Z"
              fill="#F9FAFC"
              fillOpacity="0.95"
              stroke="#111318"
              strokeOpacity="0.85"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {/* Top plate (01 // UI) */}
            <g className="transition-transform duration-200 group-hover:-translate-y-[1.5px] motion-reduce:transform-none motion-reduce:transition-none">
              <path
                d="M12 4L21 7.5L12 11L3 7.5Z"
                fill="rgba(79, 70, 229, 0.14)"
                stroke="#4F46E5"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="7.5" r="1.2" fill="#4F46E5" />
            </g>
          </svg>

          <span
            aria-hidden={!showBrandName}
            className={`font-display text-xs font-semibold tracking-[0.12em] text-[#111318] transition-all duration-300 group-focus-visible:underline group-focus-visible:decoration-[#4F46E5]/60 group-focus-visible:underline-offset-4 motion-reduce:transition-none sm:text-[13px] ${
              showBrandName
                ? 'translate-x-0 opacity-100'
                : 'pointer-events-none -translate-x-1.5 opacity-0'
            }`}
          >
            <span className="block max-w-[140px] truncate sm:hidden">VIJAY R</span>
            <span style={{ wordSpacing: '0.24em' }} className="hidden whitespace-nowrap sm:inline">
              VIJAYARAGAVAN R
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {primaryNavigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded px-1 py-0.5 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/60 ${
                  isActive ? 'font-medium text-[#111318]' : 'text-[#4B5263] hover:text-[#111318]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-2.5 left-0 right-0 h-[1.5px] rounded-full bg-[#4F46E5]"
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
          className="z-50 flex h-11 w-11 items-center justify-center rounded-lg text-[#111318] opacity-85 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/60 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className="space-y-1.5 w-5">
            <motion.div 
              animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 7 : 0 }} 
              className="w-full h-[1px] bg-[#111318]"
            />
            <motion.div 
              animate={{ opacity: mobileMenuOpen ? 0 : 1 }} 
              className="w-full h-[1px] bg-[#111318]"
            />
            <motion.div 
              animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -7 : 0 }} 
              className="w-full h-[1px] bg-[#111318]"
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
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-3 overflow-y-auto bg-[#EFF0F4]/96 px-6 py-20 backdrop-blur-xl sm:gap-4"
          >
            {sectionNavigation.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <motion.a
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    if (item.id === 'hero') handleHeroLinkClick(e);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[44px] w-full max-w-xs items-center justify-center rounded-xl border px-5 py-2.5 font-mono text-sm uppercase tracking-[0.17em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/60 sm:text-base ${
                    isActive
                      ? 'border-[#4F46E5]/50 bg-[#F9FAFC] font-medium text-[#111318] shadow-[0_1px_2px_rgba(17,19,24,0.04),0_12px_30px_-18px_rgba(17,19,24,0.14)]'
                      : 'border-transparent text-[#4B5263] hover:text-[#111318] focus-visible:text-[#111318]'
                  }`}
                >
                  <span className={`mr-3 text-[10px] ${isActive ? 'text-[#4F46E5]' : 'text-[#667085]'}`}>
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
