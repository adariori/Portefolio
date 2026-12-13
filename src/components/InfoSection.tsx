import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'motion/react';
import { Phone, Mail, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data';
import { useLanguage } from '../i18n';
import MagneticLink from './MagneticLink';

// mailto: silently fails when the visitor's browser/OS has no default mail
// client configured. Gmail's own compose URL always works in a new tab,
// since PROFILE.contact.email is a Gmail address.
const gmailComposeUrl = (email: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

// One word of the statement. Its opacity is scrubbed by the section's own
// scroll progress — reading *is* the animation. Words are aria-hidden; the
// paragraph carries the full text as its accessible name instead.
function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  key?: string | number;
}) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  return (
    <motion.span aria-hidden style={{ opacity }} className="inline">
      {word}{' '}
    </motion.span>
  );
}

export default function InfoSection() {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.82', 'end 0.42'],
  });

  const paragraphs = PROFILE.about[lang].split('\n\n').filter(Boolean);
  // First paragraph (who/where) + last (studies + availability): the two
  // recruiter-scan sentences. The middle catalogue lives in Projects.
  const statement = [paragraphs[0], paragraphs[paragraphs.length - 1]]
    .filter(Boolean)
    .join(' ');
  const words = statement.split(/\s+/).filter(Boolean);

  return (
    <section id="about" ref={sectionRef} className="mb-16 mt-20 scroll-mt-24 sm:mt-28">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl font-bold uppercase tracking-tighter text-accent-light/20 font-outline sm:text-4xl md:text-5xl">
          {t.sections.about}
        </h2>
        <span aria-hidden className="font-mono text-[10px] uppercase tracking-widest text-white/35">
          $ cat about.txt
        </span>
      </div>

      <p
        aria-label={statement}
        className="max-w-4xl font-display text-2xl font-bold leading-snug text-white sm:text-4xl sm:leading-[1.25] lg:text-[2.6rem]"
      >
        {/* Reduced motion: plain full-opacity text — never leave words dim
            waiting for a scroll-linked animation that may never run. */}
        {reduceMotion ? (
          statement
        ) : (
          words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return <ScrubWord key={i} word={word} progress={scrollYProgress} range={[start, end]} />;
          })
        )}
      </p>

      {/* Contact Row */}
      <div className="mt-12 flex flex-wrap gap-4 px-2 sm:gap-6 md:gap-8">
        <MagneticLink
          href={`tel:${PROFILE.contact.phone}`}
          ariaLabel={t.contactAria.call}
          className="group flex items-center gap-3 text-white/60 transition-colors hover:text-accent"
        >
          <Phone aria-hidden size={16} className="text-accent" />
          <span className="font-mono text-sm tracking-tighter">{PROFILE.contact.phone}</span>
        </MagneticLink>
        <MagneticLink
          href={gmailComposeUrl(PROFILE.contact.email)}
          target="_blank"
          ariaLabel={t.contactAria.email}
          className="group flex items-center gap-3 text-white/60 transition-colors hover:text-accent"
        >
          <Mail aria-hidden size={16} className="shrink-0 text-accent" />
          <span className="break-all font-mono text-sm tracking-tighter">{PROFILE.contact.email}</span>
        </MagneticLink>
        <MagneticLink
          href={`https://github.com/${PROFILE.contact.github}`}
          target="_blank"
          ariaLabel={t.contactAria.githubProfile(PROFILE.firstName)}
          className="group flex items-center gap-3 text-white/60 transition-colors hover:text-accent"
        >
          <Github aria-hidden size={16} className="text-accent" />
          <span className="font-mono text-sm tracking-tighter">github/{PROFILE.contact.github}</span>
        </MagneticLink>
        <MagneticLink
          href={`https://linkedin.com/in/${PROFILE.contact.linkedin}`}
          target="_blank"
          ariaLabel={t.contactAria.linkedinProfile(PROFILE.firstName)}
          className="group flex items-center gap-3 text-white/60 transition-colors hover:text-accent"
        >
          <Linkedin aria-hidden size={16} className="text-accent" />
          <span className="font-mono text-sm tracking-tighter">linkedin/{PROFILE.contact.linkedin}</span>
        </MagneticLink>
      </div>
    </section>
  );
}
