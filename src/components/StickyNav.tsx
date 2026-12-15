import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight, Languages, Menu, X } from 'lucide-react';
import { PROFILE } from '../data';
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
  const [active, setActive] = useState('');
  const lastY = useRef(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Se cache vers le bas, réapparaît vers le haut.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const goingDown = y > lastY.current;
    if (y < 60) {
      setVisible(true);
    } else if (goingDown) {
      setVisible(false);
    } else {
      setVisible(true);
    }
    lastY.current = y;
  });

  // Section active via IntersectionObserver (aucun calcul par frame).
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  // Menu plein écran : verrou du scroll, Échap, focus sur le bouton fermer.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5">
        <AnimatePresence>
          {visible && (
            <motion.nav
              initial={{ y: -96, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              aria-label={`${PROFILE.displayName} — ${t.nav.ariaLabel}`}
              className="pointer-events-auto flex h-14 w-full max-w-[840px] items-center justify-between gap-2 rounded-full border-[3px] border-ink bg-cream pl-1.5 pr-1.5 shadow-[6px_6px_0_var(--color-ink)] md:h-16 md:pl-2 md:pr-2"
            >
              <a
                href="#accueil"
                aria-label={`${PROFILE.displayName} — ${t.backToTop}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-yellow font-display text-sm uppercase text-ink md:h-12 md:w-12"
              >
                AA
              </a>

              <ul className="hidden items-center gap-0.5 md:flex">
                {LINKS.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        aria-current={isActive ? 'page' : undefined}
                        className={`block rounded-full border-2 px-3 py-2 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'border-ink bg-yellow text-ink'
                            : 'border-transparent text-ink/70 hover:bg-surface-2 hover:text-ink'
                        }`}
                      >
                        {t.nav[link.key]}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleLang}
                  aria-label={t.langToggleAria}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-cream font-mono text-sm font-bold uppercase tracking-wider text-ink transition-colors hover:bg-yellow md:h-12 md:w-12"
                >
                  {lang === 'fr' ? 'EN' : 'FR'}
                </button>
                <a
                  href="#contact"
                  className="hidden h-11 items-center gap-1.5 rounded-full border-[3px] border-ink bg-cobalt px-4 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5 md:inline-flex"
                >
                  {t.nav.contact}
                  <ArrowUpRight aria-hidden size={15} />
                </a>
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  aria-label={t.nav.openMenu}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-ink bg-yellow text-ink md:hidden"
                >
                  <Menu aria-hidden size={19} />
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Menu plein écran mobile, aplati cobalt. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menuTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="on-dark fixed inset-0 z-[80] flex flex-col bg-cobalt text-cream md:hidden"
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-ink bg-yellow font-display text-sm uppercase text-ink">
                AA
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={closeMenu}
                aria-label={t.nav.closeMenu}
                className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-cream bg-cobalt text-cream"
              >
                <X aria-hidden size={20} />
              </button>
            </div>

            <nav className="flex flex-1 items-center px-5" aria-label={t.nav.ariaLabel}>
              <ul className="flex w-full flex-col">
                {LINKS.map((link, index) => (
                  <li key={link.id}>
                    <motion.a
                      href={`#${link.id}`}
                      onClick={closeMenu}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + index * 0.06, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      data-testid="menu-link"
                      className="flex items-center justify-between gap-3 border-b-2 border-cream/30 py-2 font-display uppercase leading-[1.05] text-cream"
                      style={{ fontSize: 'clamp(1.5rem, 7.5vw, 1.875rem)' }}
                    >
                      <span className="min-w-0">{t.nav[link.key]}</span>
                      <span data-testid="menu-index" aria-hidden className="shrink-0 font-mono text-sm tracking-[0.06em] text-cream">
                        0{index + 1}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="px-5 pb-8">
              <a href="#contact" onClick={closeMenu} className="btn btn--yellow w-full">
                {t.nav.contact}
                <ArrowUpRight aria-hidden size={17} />
              </a>
              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-surface-2 font-display text-sm uppercase text-ink/40"
                  >
                    AA
                  </span>
                  <span className="type-label truncate text-cream">{PROFILE.displayName}</span>
                </div>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="flex h-11 shrink-0 items-center gap-2 rounded-full border-2 border-cream px-3 font-mono text-sm uppercase tracking-wider text-cream"
                >
                  <Languages aria-hidden size={14} />
                  <span className="hidden min-[380px]:inline">{lang === 'fr' ? 'English' : 'Français'}</span>
                  <span className="min-[380px]:hidden">{lang === 'fr' ? 'EN' : 'FR'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
