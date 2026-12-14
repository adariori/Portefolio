import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES, VALUES } from '../data';
import { useLanguage } from '../i18n';
import {
  Globe, LayoutGrid, Atom, Sparkles, GraduationCap, ShieldCheck, Heart,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Globe, LayoutGrid, Atom, Sparkles, GraduationCap, ShieldCheck, Heart,
};

// Spotlight card: a radial halo follows the cursor inside the card and lights
// the border. Pure CSS vars driven from JS on mouse move — no re-render.
function SpotlightCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface p-8 transition-colors duration-300 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(255,90,31,0.08), transparent 45%)',
        }}
      />
      {children}
    </div>
  );
}

export default function ExpertiseSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="services" className="scroll-mt-24 py-24 md:py-40">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="type-h2 text-text">{t.sections.services}</h2>
      </div>
      <p className="mb-12 max-w-[62ch] text-dim">{t.servicesIntro}</p>

      <div className="grid gap-5 md:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon] || Globe;
          return (
            <motion.div
              key={s.title.en}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard className="h-full min-h-[260px]">
                <span aria-hidden className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-accent">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-text">{s.title[lang]}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-dim">{s.description[lang]}</p>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* ---- Valeurs, éditoriales ---- */}
      <div className="mt-20 border-t border-line">
        {VALUES.map((v, i) => {
          const Icon = ICONS[v.icon] || Sparkles;
          return (
            <motion.div
              key={v.title.en}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-6 border-b border-line py-7"
            >
              <Icon aria-hidden size={18} className="shrink-0 text-accent" />
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-text">{v.title[lang]}</h3>
                <p className="mt-1 max-w-[58ch] text-[15px] leading-relaxed text-dim">{v.description[lang]}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
