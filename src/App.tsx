import { useState, useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import Loader from './components/Loader';
import StickyNav from './components/StickyNav';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import ShaderWorld from './components/ShaderWorld';
import Header from './components/Header';
import Marquee from './components/Marquee';
import InfoSection from './components/InfoSection';
import ContentGrid from './components/ContentGrid';
import ProjectsGrid from './components/ProjectsGrid';
import SkillsGrid from './components/SkillsGrid';
import CertificationsGrid from './components/CertificationsGrid';
import ExpertiseSection from './components/ExpertiseSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { PROFILE } from './data';
import { useLanguage } from './i18n';

export default function App() {
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    // Ties the loader to real page-load completion instead of a blind fixed
    // delay: MIN_DISPLAY lets the boot animation finish even on a fast
    // connection, while waiting for `load` avoids hiding the loader before
    // images/assets are actually ready on a slow one. FALLBACK caps the
    // wait so the loader can never hang indefinitely if `load` never fires.
    const MIN_DISPLAY = 1700;
    const FALLBACK = 5000;
    const start = Date.now();

    const finish = () => {
      const remaining = Math.max(MIN_DISPLAY - (Date.now() - start), 0);
      setTimeout(() => setLoading(false), remaining);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish);
    }
    const fallback = setTimeout(() => setLoading(false), FALLBACK);

    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* The persistent world: fixed behind every section, driven by scroll
          progress + velocity. Content stays real HTML above it. */}
      <ShaderWorld />

      <div className="relative z-10 min-h-screen w-full overflow-x-hidden text-white selection:bg-accent selection:text-white font-sans">
        {/* Skip-link: invisible until keyboard-focused, lets keyboard/screen-reader
            users jump straight past the loader/header to the content. */}
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-lg bg-accent px-4 py-2 text-sm font-bold uppercase tracking-wider text-white transition-transform focus:translate-y-0"
        >
          {t.skipLink}
        </a>

        {/* Film grain: fixed compositing layer, never touches layout. */}
        <div aria-hidden className="grain-overlay pointer-events-none fixed inset-0 z-[60]" />

        <AnimatePresence mode="wait">
          {loading && <Loader name={`${PROFILE.firstName} ${PROFILE.lastName}`} />}
        </AnimatePresence>

        {!loading && <StickyNav />}
        {!loading && <BackToTop />}
        {!loading && <CustomCursor />}

        <motion.main
          id="main-content"
          initial={{ opacity: 0 }}
          // The loader curtain wipes away (clip-path) while the world behind
          // it is already alive — content fades in under the wipe.
          animate={{ opacity: loading ? 0 : 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 md:pt-16"
        >
          <Header />
          <Marquee />
          <InfoSection />
          <ContentGrid />
          <SkillsGrid />
          <CertificationsGrid />
          <ExpertiseSection />
          <ProjectsGrid />
          <ContactForm />
          <Footer />
        </motion.main>

        <Analytics />
      </div>
    </MotionConfig>
  );
}
