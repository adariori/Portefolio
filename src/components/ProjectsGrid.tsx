import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { PROJECTS } from '../data';
import type { Project } from '../types';
import { useLanguage } from '../i18n';
import { Folder, ArrowUpRight, Github } from 'lucide-react';

function hostname(url?: string) {
  if (!url) return '';
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

// One case study. Alternates image side on desktop; on mobile the capture is
// always visible and there is no tilt. The image sits inside a minimalist
// browser frame (3 dots + URL bar) and parallaxes internally on scroll.
function ProjectCase({ proj, idx }: { proj: Project; idx: number; key?: string | number }) {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  // Internal parallax: image is 115% tall, shifts ±7% across the card scroll.
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  // Tilt ±6° + moving reflection (inverse of cursor).
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 18 });
  const rx = useMotionValue(50);
  const ry = useMotionValue(50);
  const sheenX = useSpring(rx, { stiffness: 120, damping: 20 });
  const sheenY = useSpring(ry, { stiffness: 120, damping: 20 });
  const sheen = useTransform(
    [sheenX, sheenY],
    ([x, y]: number[]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.12), transparent 55%)`,
  );

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 12);
    rotateX.set(-(py - 0.5) * 12);
    rx.set((1 - px) * 100);
    ry.set((1 - py) * 100);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const primaryUrl = proj.demoUrl ?? proj.repoUrl;
  const flipped = idx % 2 === 1;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
    <motion.article
      ref={cardRef}
      variants={{
        hidden: { clipPath: 'inset(0 0 100% 0)' },
        show: { clipPath: 'inset(0 0 0% 0)' },
      }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="group relative grid gap-8 py-16 md:grid-cols-12 md:items-center md:gap-12 md:py-20"
    >
      {/* ---- Capture dans un cadre navigateur ---- */}
      <div data-cursor="view" className={`md:col-span-7 ${flipped ? 'md:order-2' : ''}`}>
        <div style={{ perspective: 1200 }}>
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX: springX, rotateY: springY }}
            className="overflow-hidden rounded-2xl border border-line bg-surface"
          >
            {/* Barre navigateur */}
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-3 flex-1 truncate rounded-md bg-surface-2 px-3 py-1 font-mono text-[11px] text-dim">
                {hostname(proj.demoUrl) || 'github.com'}
              </span>
            </div>
            {/* Image avec parallaxe interne + reflet */}
            <div className="relative aspect-[16/10] overflow-hidden">
              {proj.image ? (
                <motion.img
                  src={proj.image}
                  alt={proj.name}
                  loading="lazy"
                  style={reduce ? undefined : { y: imgY }}
                  className="absolute left-0 top-0 h-[115%] w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Folder aria-hidden className="text-dim" size={44} />
                </div>
              )}
              <motion.div aria-hidden style={{ background: sheen }} className="pointer-events-none absolute inset-0" />
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ---- Infos ---- */}
      <div className={`md:col-span-5 ${flipped ? 'md:order-1' : ''}`}>
        <div className="mb-4 flex items-center gap-3">
          <span aria-hidden className="font-mono text-sm text-accent">
            {String(idx + 1).padStart(2, '0')}
          </span>
          {proj.realClient && (
            <span className="rounded-full border border-accent/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
              {t.projectsRealClient}
            </span>
          )}
        </div>
        <h3 className="type-h3 text-text">
          {proj.name}
        </h3>
        <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-dim">
          {proj.description[lang]}
        </p>
        {proj.tags && proj.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {proj.tags.map((tag) => (
              <li key={tag} className="rounded-md bg-surface px-2.5 py-1 font-mono text-[11px] text-dim">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex items-center gap-5">
          {primaryUrl && (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projectAria.view(proj.name)}
              className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-text underline decoration-accent/50 decoration-2 underline-offset-8 transition-colors hover:text-accent"
            >
              Voir le site
              <ArrowUpRight aria-hidden size={15} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </a>
          )}
          {proj.repoUrl && proj.demoUrl && (
            <a
              href={proj.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.projectAria.viewCode(proj.name)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-dim transition-colors hover:text-text"
            >
              <Github aria-hidden size={15} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
    </motion.div>
  );
}

export default function ProjectsGrid() {
  const { t } = useLanguage();

  return (
    <section id="projets" className="scroll-mt-24 py-24 md:py-40">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="type-h2 text-text">{t.sections.projects}</h2>
        <span aria-hidden className="type-label hidden text-dim sm:block">01 — 08</span>
      </div>
      <p className="mb-4 max-w-[62ch] text-dim">{t.projectsIntro}</p>
      <div>
        {PROJECTS.map((proj, idx) => (
          <ProjectCase key={proj.name} proj={proj} idx={idx} />
        ))}
      </div>
    </section>
  );
}
