import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { usePreferences } from './context/preferences';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Profile } from './components/sections/Profile';
import { Principles } from './components/sections/Principles';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Exploring } from './components/sections/Exploring';
import { Journey } from './components/sections/Journey';
import { Blog } from './components/sections/Blog';
import { Contact } from './components/sections/Contact';
import { TerminalLauncher } from './components/terminal/TerminalLauncher';

// Three.js ships in its own chunk so the page content renders first.
const SceneBackground = lazy(() => import('./components/three/SceneBackground'));

export default function App() {
  const { t, theme } = usePreferences();
  return (
    <MotionConfig reducedMotion="user">
      <div className="backdrop" aria-hidden="true">
        <Suspense fallback={null}>
          <SceneBackground theme={theme} />
        </Suspense>
        <div className="backdrop-veil" />
      </div>
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Profile />
        <Principles />
        <Skills />
        <Projects />
        <Exploring />
        <Journey />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <TerminalLauncher />
    </MotionConfig>
  );
}
