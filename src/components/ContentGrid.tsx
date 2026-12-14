import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView, useReducedMotion } from 'motion/react';
import { EXPERIENCES, EDUCATIONS, CERTIFICATIONS } from '../data';
import { useLanguage } from '../i18n';

// A single merged timeline (experience + education + certification). The line
// draws itself with scroll (scaleY) and each dot lights up accent as it
// reaches the center of the viewport.

type Entry = {
  type: 'experience' | 'education' | 'certification';
  period: string;
  title: { fr: string; en: string };
  subtitle: { fr: string; en: string };
  body?: { fr: string; en: string };
  skills?: string[];
};

function Dot() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  return (
    <span
      ref={ref}
      aria-hidden
      className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-bg transition-colors duration-300 ${
        inView ? 'bg-accent' : 'bg-line'
      }`}
    />
  );
}

export default function ContentGrid() {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 0.8', 'end 0.6'] });
  const fillHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const typeLabel: Record<Entry['type'], string> = {
    experience: t.sections.experiences,
    education: t.sections.formation,
    certification: t.sections.certifications,
  };

  const entries: Entry[] = [
    ...EXPERIENCES.map((e) => ({
      type: 'experience' as const,
      period: e.period[lang],
      title: e.role,
      subtitle: e.company,
      body: e.description,
    })),
    ...EDUCATIONS.map((d) => ({
      type: 'education' as const,
      period: d.period,
      title: d.degree,
      subtitle: { fr: '', en: '' },
    })),
    ...CERTIFICATIONS.map((c) => ({
      type: 'certification' as const,
      period: c.period,
      title: c.name,
      subtitle: c.issuer ? { fr: c.issuer, en: c.issuer } : { fr: '', en: '' },
      skills: c.skills,
    })),
  ];

  return (
    <section id="parcours" className="scroll-mt-24 py-24 md:py-40">
      <div className="mb-10 flex items-center justify-between">
        <h2 className="type-h2 text-text">{t.sections.parcours}</h2>
      </div>

      <div ref={trackRef} className="relative ml-1 border-l border-line pl-8 sm:pl-12">
        {/* Ligne qui se dessine au scroll */}
        <motion.div
          aria-hidden
          style={{ height: reduce ? '100%' : fillHeight }}
          className="absolute -left-px top-0 w-px origin-top bg-accent"
        />
        <div className="space-y-12 sm:space-y-16">
          {entries.map((entry, i) => (
            <div key={i} className="relative">
              <Dot />
              <p className="font-mono text-xs text-accent">{entry.period}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-text sm:text-xl">{entry.title[lang]}</h3>
                {entry.subtitle[lang] && (
                  <span className="font-mono text-[11px] uppercase tracking-wide text-dim">
                    · {entry.subtitle[lang]}
                  </span>
                )}
              </div>
              <p className="type-label mt-2 text-dim">{typeLabel[entry.type]}</p>
              {entry.body && (
                <p className="mt-3 max-w-[58ch] whitespace-pre-line text-[15px] leading-relaxed text-dim">
                  {entry.body[lang]}
                </p>
              )}
              {entry.skills && entry.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.skills.map((s) => (
                    <span key={s} className="rounded-md bg-surface px-2.5 py-1 font-mono text-[11px] text-dim">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
