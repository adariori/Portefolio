import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu, X, Languages, MessageSquare } from 'lucide-react';
import { useLanguage } from '../i18n';

const LINKS = [
  { id: 'about', key: 'about' as const },
  { id: 'projets', key: 'projects' as const },
  { id: 'parcours', key: 'parcours' as const },
  { id: 'competences', key: 'skills' as const },
  { id: 'services', key: 'services' as const },
];

export default function StickyNav() {
  const { lang, toggleLang, t } = useLanguage();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const lastY = useRef(0);

  // Hide on scroll down, reveal on scroll up (native, batched via Motion).
  useMotionValueEvent(scrollY, 'change', (y) => {
    const goingDown = y > lastY.current;
    if (y < 60) {
      setVisible(true);
    } else if (goingDown) {
      setVisible(false);
      setMenuOpen(false);
    } else {
      setVisible(true);
    }
    lastY.current = y;
  });

  // Active section via IntersectionObserver (no per-frame work).
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -64, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-[12px]"
          aria-label={t.nav.ariaLabel}
        >
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <a href="#main-content" className="font-display text-sm font-bold text-text">
              AA
            </a>

            {/* Liens desktop */}
            <ul className="hidden items-center gap-1 md:flex">
              {LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id} className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-surface-2"
                      />
                    )}
                    <a
                      href={`#${link.id}`}
                      className={`relative z-10 block rounded-full px-3 py-1.5 text-sm transition-colors ${
                        isActive ? 'text-text' : 'text-dim hover:text-text'
                      }`}
                    >
                      {t.nav[link.key]}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.langToggleAria}
                className="hidden h-9 items-center rounded-full border border-line px-3 font-mono text-xs text-dim transition-colors hover:border-accent hover:text-accent md:flex"
              >
                <Languages aria-hidden size={14} className="mr-1.5" />
                {lang === 'fr' ? 'EN' : 'FR'}
              </button>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
              >
                <MessageSquare aria-hidden size={13} />
                {t.nav.contact}
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-panel"
                aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-dim md:hidden"
              >
                {menuOpen ? <X aria-hidden size={16} /> : <Menu aria-hidden size={16} />}
              </button>
            </div>
          </div>

          {/* Panneau mobile */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="mobile-nav-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden border-t border-line bg-bg/95 md:hidden"
              >
                <ul className="flex flex-col px-4 py-2">
                  {LINKS.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => setMenuOpen(false)}
                        className="block py-3 text-sm text-dim transition-colors hover:text-accent"
                      >
                        {t.nav[link.key]}
                      </a>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => { toggleLang(); setMenuOpen(false); }}
                      className="flex items-center gap-2 py-3 text-sm text-dim"
                    >
                      <Languages aria-hidden size={14} />
                      {lang === 'fr' ? 'English' : 'Français'}
                    </button>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
