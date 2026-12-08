import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { TechStack } from './components/sections/TechStack';
import { Projects } from './components/sections/Projects';
import { BeyondTheCode } from './components/sections/BeyondTheCode';
import { Contact } from './components/sections/Contact';
import { CustomCursor } from './components/ui/CustomCursor';
import { SpatialNav } from './components/ui/SpatialNav';

import { SmoothScroll } from './components/ui/SmoothScroll';
import { LiquidBackground } from './components/ui/LiquidBackground';
import { MotionConfig, motion, useScroll } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
    <SmoothScroll>
      <div className="noise-overlay" aria-hidden="true"></div>
      <LiquidBackground />
      <CustomCursor />
      <SpatialNav />
      
      {/* Global Scroll Progress */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 top-0 z-[9999] hidden h-full w-[5px] origin-top bg-gradient-to-b from-accent-cyan via-accent-cobalt to-accent-amber md:block"
        style={{ scaleY: scrollYProgress }}
      />
      
      <div className="bg-background min-h-screen text-text-main relative z-10 overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-grid" />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <About />
          <TechStack />
          <Projects />
          <BeyondTheCode />
          <Contact />
        </main>
      </div>
    </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
