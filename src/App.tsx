import { useState, useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import Loader from './components/Loader';
import StickyNav from './components/StickyNav';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import BackgroundLayers from './components/BackgroundLayers';
import Header from './components/Header';
import Marquee from './components/Marquee';
import InfoSection from './components/InfoSection';
import ProjectsGrid from './components/ProjectsGrid';
import ContentGrid from './components/ContentGrid';
import SkillsGrid from './components/SkillsGrid';
import ExpertiseSection from './components/ExpertiseSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { useLanguage } from './i18n';

export default function App() {
  const [loading, setLoading] = useState(true);
  const { lang, t } = useLanguage();

  // Scroll progress for the 2px accent bar at the very top.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    // Loader duration is tied to real completion (min 900ms for the "AA"
    // stroke, capped by a fallback so it can never hang).
    const MIN_DISPLAY = 900;
    const FALLBACK = 5000;
    const start = Date.now();

    const finish = () => {
      const remaining = Math.max(MIN_DISPLAY - (Date.now() - start), 0);
      setTimeout(() => setLoading(false), remaining);
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish);
    const fallback = setTimeout(() => setLoading(false), FALLBACK);

    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BackgroundLayers />

      <div className="relative z-10 min-h-screen w-full overflow-x-hidden font-sans text-text">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-transform focus:translate-y-0"
        >
          {t.skipLink}
        </a>

        {/* Barre de progression 2px accent */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
        />

        <AnimatePresence mode="wait">
          {loading && <Loader />}
        </AnimatePresence>

        {!loading && <StickyNav />}
        {!loading && <BackToTop />}
        {!loading && <CustomCursor />}

        <main
          id="main-content"
          className="mx-auto max-w-6xl px-5 sm:px-6"
        >
          {/* Language transition: content fades out/in on FR↔EN switch. */}
          <motion.div
            key={lang}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            <Header />
            <Marquee />
            <InfoSection />
            <ProjectsGrid />
            <ContentGrid />
            <SkillsGrid />
            <ExpertiseSection />
            <ContactForm />
            <Footer />
          </motion.div>
        </main>

        <Analytics />
      </div>
    </MotionConfig>
  );
}
