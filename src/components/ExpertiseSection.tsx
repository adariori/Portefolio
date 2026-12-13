import { motion } from 'motion/react';
import { SERVICES, VALUES } from '../data';
import { useLanguage } from '../i18n';
import {
  Globe, LayoutGrid, Atom, Sparkles, GraduationCap, ShieldCheck, Heart, Briefcase,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Globe, LayoutGrid, Atom, Sparkles, GraduationCap, ShieldCheck, Heart,
};

// Services + Values merged into one sticky-stack chapter: each card pins at
// the top of the viewport and the next card scrolls over it, so the section
// reads as one continuous pile rather than two card grids. Cards are opaque
// (bg-card-dark) precisely so the covered ones stay hidden underneath.
export default function ExpertiseSection() {
  const { lang, t } = useLanguage();
  const cards = [
    ...SERVICES.map((s) => ({ kind: 'service' as const, icon: s.icon, title: s.title, description: s.description })),
    ...VALUES.map((v) => ({ kind: 'value' as const, icon: v.icon, title: v.title, description: v.description })),
  ];

  return (
    <section id="services" className="scroll-mt-24 mt-16 sm:mt-24">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-4 mb-4"
      >
        <div aria-hidden className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
          <Briefcase size={20} />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter text-accent-light/20 font-outline">
          {t.sections.services}
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl text-white/60 text-sm sm:text-base leading-relaxed mb-10 sm:mb-14"
      >
        {t.servicesIntro} {t.valuesIntro}
      </motion.p>

      <div className="space-y-6">
        {cards.map((card, idx) => {
          const Icon = ICONS[card.icon] || Sparkles;
          return (
            <article
              key={`${card.kind}-${card.title.en}`}
              className="sticky top-24 flex min-h-[46vh] flex-col justify-center rounded-2xl border border-white/10 bg-card-dark p-6 shadow-[0_-18px_50px_rgba(4,8,20,0.55)] sm:p-10"
              style={{ zIndex: idx + 1 }}
            >
              <div className="flex items-start justify-between gap-4">
                <span aria-hidden className="font-mono text-xs tracking-widest text-accent">
                  {String(idx + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                  {card.kind === 'service' ? t.sections.services : t.sections.values}
                </span>
              </div>
              <div aria-hidden className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-2xl font-bold uppercase leading-tight sm:text-4xl">
                {card.title[lang]}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                {card.description[lang]}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
