import { useEffect, useRef } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'motion/react';
import { Phone, Mail, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data';
import { useLanguage } from '../i18n';
import MagneticLink from './MagneticLink';

const gmailComposeUrl = (email: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

// Counts 0 → N on first view (1.4s ease-out, mono). Reduced motion: final value.
function CountUp({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = String(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <div className="flex flex-col gap-1">
      <span ref={ref} className="font-mono text-4xl font-medium text-text sm:text-5xl">0</span>
      <span className="type-label text-dim">{label}</span>
    </div>
  );
}

export default function InfoSection() {
  const { lang, t } = useLanguage();
  const about = PROFILE.about[lang];
  const reduce = useReducedMotion();

  return (
    <section id="about" className="grid scroll-mt-24 gap-12 py-24 md:py-40 lg:grid-cols-[7fr_5fr] lg:gap-16">
      {/* ---- Terminal (pièce centrale) ---- */}
      <div>
        <div className="mb-8 flex items-center justify-between">
          <h2 className="type-h2 text-text">{t.sections.about}</h2>
          <span aria-hidden className="type-label text-dim">$ cat about.txt</span>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { y: 20, opacity: 0 },
            show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500/60" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <span className="h-3 w-3 rounded-full bg-green-500/60" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-dim">bash — about.txt</span>
          </div>
          <div className="p-5 font-mono text-sm leading-relaxed sm:p-6">
            <p className="mb-4 text-accent">
              <span className="text-dim">$</span> cat about.txt
            </p>
            <p className="whitespace-pre-line text-text/90">
              <motion.span
                key={lang}
                variants={{
                  hidden: { clipPath: reduce ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' },
                  show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: Math.min(about.length * 0.018, 2.5), ease: 'linear' } },
                }}
                className="inline-block terminal-cursor"
              >
                {about}
              </motion.span>
            </p>
          </div>
        </motion.div>

        {/* Contact row sous le terminal */}
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <MagneticLink href={`tel:${PROFILE.contact.phone}`} ariaLabel={t.contactAria.call} className="group flex items-center gap-2 text-dim transition-colors hover:text-accent">
            <Phone aria-hidden size={15} className="text-accent" />
            <span className="font-mono text-sm">{PROFILE.contact.phone}</span>
          </MagneticLink>
          <MagneticLink href={gmailComposeUrl(PROFILE.contact.email)} target="_blank" ariaLabel={t.contactAria.email} className="group flex items-center gap-2 text-dim transition-colors hover:text-accent">
            <Mail aria-hidden size={15} className="text-accent" />
            <span className="font-mono text-sm">{PROFILE.contact.email}</span>
          </MagneticLink>
          <MagneticLink href={`https://github.com/${PROFILE.contact.github}`} target="_blank" ariaLabel={t.contactAria.githubProfile(PROFILE.firstName)} className="group flex items-center gap-2 text-dim transition-colors hover:text-accent">
            <Github aria-hidden size={15} className="text-accent" />
            <span className="font-mono text-sm">github/{PROFILE.contact.github}</span>
          </MagneticLink>
          <MagneticLink href={`https://linkedin.com/in/${PROFILE.contact.linkedin}`} target="_blank" ariaLabel={t.contactAria.linkedinProfile(PROFILE.firstName)} className="group flex items-center gap-2 text-dim transition-colors hover:text-accent">
            <Linkedin aria-hidden size={15} className="text-accent" />
            <span className="font-mono text-sm">linkedin/{PROFILE.contact.linkedin}</span>
          </MagneticLink>
        </div>
      </div>

      {/* ---- Compteurs (preuve, pas déco) ---- */}
      <div className="flex flex-row items-start gap-10 border-t border-line pt-8 lg:flex-col lg:border-l lg:border-t-0 lg:pl-12 lg:pt-2">
        <CountUp value={t.stats.projects.value} label={t.stats.projects.label} />
        <CountUp value={t.stats.tests.value} label={t.stats.tests.label} />
        <CountUp value={t.stats.clients.value} label={t.stats.clients.label} />
      </div>
    </section>
  );
}
