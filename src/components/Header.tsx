import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react';
import { Github, Linkedin, Download, Languages } from 'lucide-react';
import { PROFILE } from '../data';
import { useLanguage } from '../i18n';
import MagneticLink from './MagneticLink';

// Explicit escape (not a literal space typed in source) so there is no
// ambiguity about which character this is: U+00A0 non-breaking space.
const NBSP = ' ';

// Reusable per-letter split so both name blocks share the same kinetic reveal.
// Letters are grouped by word in a nested inline-block so the browser can
// only wrap between words, never mid-word, no matter the viewport width.
function KineticWord({ text, delayOffset = 0, className = '' }: { text: string; delayOffset?: number; className?: string }) {
  const words = text.split(' ');
  let charIndex = 0;

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {words.map((word, wordIdx) => {
        const letters = word.split('').map((char) => {
          const i = charIndex++;
          return (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, rotate: 8, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              transition={{
                delay: delayOffset + i * 0.035,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          );
        });

        if (wordIdx < words.length - 1) charIndex++; // account for the space between words

        return (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {letters}
            {wordIdx < words.length - 1 ? NBSP : ''}
          </span>
        );
      })}
    </span>
  );
}

export default function Header() {
  const cardRef = useRef<HTMLDivElement>(null);
  const { lang, toggleLang, t } = useLanguage();

  // Scroll parallax: the photo sinks slower than the title rises away,
  // so the two layers shear apart as the hero leaves the viewport.
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 700], [0, 110]);
  const titleY = useTransform(scrollY, [0, 700], [0, -36]);

  // Magnetic tilt: photo reacts to cursor position like it's floating on a hinge.
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 15 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 15 });
  const glowX = useTransform(springY, [-15, 15], [0, 100]);
  const glowY = useTransform(springX, [15, -15], [0, 100]);
  const sheen = useTransform([glowX, glowY], ([gx, gy]: number[]) => `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.35), transparent 60%)`);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 30);
    rotateX.set(-py * 30);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <header className="relative flex min-h-[100dvh] flex-col justify-end pb-24 pt-28 text-left">
      {/* Portrait, floating over the world shader on the right — parallaxed
          against the title so the hero layers shear as you leave it. */}
      <motion.div
        style={{ y: photoY }}
        className="pointer-events-none absolute right-[4vw] top-[13%] z-0 sm:top-[16%]"
      >
        <motion.div
          ref={cardRef}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100, delay: 0.5 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: 600 }}
          className="group relative cursor-pointer pointer-events-auto"
        >
          <motion.div
            style={{ rotateX: springX, rotateY: springY }}
            className="h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br from-accent to-bg-dark shadow-[0_0_50px_rgba(37,99,235,0.4)] transition-shadow group-hover:shadow-[0_0_70px_rgba(37,99,235,0.6)] sm:h-44 sm:w-44 lg:h-56 lg:w-56"
          >
            <img
              src="/profil.webp"
              alt={t.contactAria.profilePhoto(`${PROFILE.firstName} ${PROFILE.lastName}`)}
              className="h-full w-full select-none object-cover"
            />
            <motion.div
              aria-hidden
              style={{ background: sheen }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 rounded-full border-4 border-white/20" />
        </motion.div>
      </motion.div>

      <motion.div style={{ y: titleY }} className="relative z-10">
        <div className="space-y-0">
          <h1 className="mb-2 flex flex-col font-bold uppercase leading-[0.85] tracking-tight">
            <KineticWord
              text={PROFILE.firstName}
              delayOffset={0.1}
              className="text-[clamp(2.75rem,min(11vw,17vh),8rem)] text-white"
            />
            <KineticWord
              text={PROFILE.lastName}
              delayOffset={0.1 + PROFILE.firstName.length * 0.035}
              className="text-[clamp(2.75rem,min(11vw,17vh),8rem)] text-accent-light md:ml-[16vw]"
            />
          </h1>
        </div>

        <span className="mt-4 block overflow-hidden">
          <motion.span
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 1.0, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="block text-xl font-bold uppercase tracking-wide text-accent-light sm:text-2xl md:text-3xl"
          >
            {PROFILE.title[lang]}
          </motion.span>
        </span>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3 pt-6"
        >
          <MagneticLink
            href={PROFILE.cvUrl[lang]}
            download={`CV-Ariori-Olorounko-${lang.toUpperCase()}.pdf`}
            ariaLabel={t.contactAria.downloadCv}
            className="flex h-11 items-center gap-2 rounded-full bg-accent pl-4 pr-5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-accent-light"
          >
            <Download aria-hidden size={16} />
            CV
          </MagneticLink>
          <MagneticLink
            href="#contact"
            ariaLabel={t.nav.contact}
            className="flex h-11 items-center text-xs font-bold uppercase tracking-widest text-white/80 underline decoration-accent-light/60 decoration-2 underline-offset-8 transition-colors hover:text-white"
          >
            {t.nav.contact}
          </MagneticLink>
          <span aria-hidden className="mx-1 hidden h-6 w-px bg-white/15 sm:block" />
          <MagneticLink
            href={`https://github.com/${PROFILE.contact.github}`}
            target="_blank"
            ariaLabel={t.contactAria.githubProfile(PROFILE.firstName)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-accent-light/40 hover:text-accent-light"
          >
            <Github aria-hidden size={18} />
          </MagneticLink>
          <MagneticLink
            href={`https://linkedin.com/in/${PROFILE.contact.linkedin}`}
            target="_blank"
            ariaLabel={t.contactAria.linkedinProfile(PROFILE.firstName)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-accent-light/40 hover:text-accent-light"
          >
            <Linkedin aria-hidden size={18} />
          </MagneticLink>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.langToggleAria}
            className="flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-bold uppercase tracking-wider text-white/60 transition-colors hover:border-accent-light/40 hover:text-accent-light"
          >
            <Languages aria-hidden size={16} />
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll cue — decorative only; the world shader reacts to the
          scroll itself, so this just affords it. */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <div className="flex h-9 w-5.5 justify-center rounded-full border border-white/25 pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-accent-light"
          />
        </div>
      </motion.div>
    </header>
  );
}
