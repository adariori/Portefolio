import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Download, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data';
import { useLanguage } from '../i18n';

// One title line, revealed from behind a mask (overflow-hidden + translateY).
function MaskedLine({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ delay, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Header() {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Subtle parallax: the portrait sinks as the title lifts away on scroll.
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 600], [0, 60]);

  // Gentle magnetic tilt on the portrait.
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 15 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(-py * 14);
  };
  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const whatsapp = `https://wa.me/${PROFILE.contact.phone.replace(/\D/g, '')}`;

  return (
    <header className="relative grid min-h-[100dvh] items-center gap-12 pb-16 pt-28 lg:grid-cols-[7fr_5fr] lg:gap-16">
      {/* ---- Colonne texte ---- */}
      <div>
        {/* Badge disponibilité */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-2.5"
        >
          <span aria-hidden className="relative flex h-2 w-2">
            {PROFILE.available && (
              <motion.span
                animate={{ scale: [1, 2.2], opacity: [1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-ok"
              />
            )}
            <span className={`relative h-2 w-2 rounded-full ${PROFILE.available ? 'bg-ok' : 'bg-dim'}`} />
          </span>
          <span className="type-label text-dim">{t.hero.availability}</span>
        </motion.div>

        {/* Titre — 3 lignes masquées, un mot serif accent */}
        <h1 className="type-hero font-display font-bold text-text">
          <MaskedLine delay={0.35}>{t.hero.line1}</MaskedLine>
          <MaskedLine delay={0.44}>
            {t.hero.line2a} <em className="accent-word">{t.hero.line2accent}</em>
          </MaskedLine>
          <MaskedLine delay={0.53}>{t.hero.line3}</MaskedLine>
        </h1>

        {/* Sous-titre */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-[52ch] text-[1.125rem] leading-relaxed text-dim"
        >
          {t.hero.sub}
        </motion.p>

        {/* CTA — une seule intention par action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projets"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-transform duration-[180ms] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            {t.hero.viewProjects}
            <ArrowDown aria-hidden size={16} className="-rotate-90" />
          </a>
          <a
            href={PROFILE.cvUrl[lang]}
            download={`CV-Ariori-Olorounko-${lang.toUpperCase()}.pdf`}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-semibold text-text transition-colors duration-[180ms] hover:border-accent hover:text-accent"
          >
            <Download aria-hidden size={16} />
            {t.hero.downloadCv}
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full border border-line px-6 text-sm font-semibold text-text transition-colors duration-[180ms] hover:border-accent hover:text-accent"
          >
            {t.hero.whatsapp}
          </a>
          <span aria-hidden className="mx-1 hidden h-6 w-px bg-line sm:block" />
          <a
            href={`https://github.com/${PROFILE.contact.github}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.contactAria.githubProfile(PROFILE.firstName)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-dim transition-colors duration-[180ms] hover:border-accent hover:text-accent"
          >
            <Github aria-hidden size={18} />
          </a>
          <a
            href={`https://linkedin.com/in/${PROFILE.contact.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.contactAria.linkedinProfile(PROFILE.firstName)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-dim transition-colors duration-[180ms] hover:border-accent hover:text-accent"
          >
            <Linkedin aria-hidden size={18} />
          </a>
        </motion.div>
      </div>

      {/* ---- Colonne visuelle : portrait ---- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ y: photoY }}
        className="relative hidden justify-self-end lg:block"
      >
        <div style={{ perspective: 1000 }}>
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX: springX, rotateY: springY }}
            className="relative h-[420px] w-[340px] overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <img
              src="/profil.webp"
              alt={t.contactAria.profilePhoto(`${PROFILE.firstName} ${PROFILE.lastName}`)}
              className="h-full w-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />
          </motion.div>
        </div>
        {/* Légende sous le portrait */}
        <p className="type-label mt-4 text-right text-dim">
          {PROFILE.title[lang]}
        </p>
      </motion.div>

      {/* Indicateur de scroll — trait vertical qui se remplit */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-6 left-0 hidden flex-col items-start gap-2 lg:flex"
      >
        <span className="type-label text-dim">{t.hero.scroll}</span>
        <div className="relative h-12 w-px overflow-hidden bg-line">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-full bg-accent"
          />
        </div>
      </motion.div>
    </header>
  );
}
