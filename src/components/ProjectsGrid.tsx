import { useRef, type MouseEvent } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { PROJECTS } from '../data';
import type { Project } from '../types';
import { useLanguage } from '../i18n';
import { ArrowUpRight, Folder, Github } from 'lucide-react';

function hostname(url?: string) {
  if (!url) return '';
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

type CaptureProps = {
  proj: Project;
  compact?: boolean;
  parallax?: boolean;
};

// Capture toujours visible, dans un cadre navigateur dessiné (pas une image).
function Capture({ proj, compact = false, parallax = false }: CaptureProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const showParallax = parallax && !reduce;

  return (
    <div
      ref={ref}
      className={`overflow-hidden bg-paper ${
        compact
          ? 'rounded-[12px] border-2 border-ink shadow-[3px_3px_0_var(--color-ink)]'
          : 'rounded-[16px] border-[3px] border-ink shadow-[6px_6px_0_var(--color-ink)]'
      }`}
    >
      <div
        className={`flex items-center gap-1.5 border-b-2 border-ink bg-cream ${
          compact ? 'px-2 py-1.5' : 'px-3 py-2'
        }`}
      >
        <span aria-hidden className="h-2 w-2 rounded-full border border-ink bg-[#FF5F57]" />
        <span aria-hidden className="h-2 w-2 rounded-full border border-ink bg-[#FEBC2E]" />
        <span aria-hidden className="h-2 w-2 rounded-full border border-ink bg-[#28C840]" />
        {!compact && (
          <span className="ml-1.5 min-w-0 flex-1 truncate rounded-full border border-ink/30 bg-paper px-2 py-0.5 font-mono text-sm text-ink/70">
            {hostname(proj.demoUrl) || 'github.com'}
          </span>
        )}
      </div>
      <div
        className={`relative overflow-hidden bg-cream ${
          compact ? 'aspect-[4/3]' : 'aspect-[16/10]'
        }`}
      >
        {proj.image ? (
          <motion.img
            src={proj.image}
            alt={`Aperçu du projet ${proj.name}`}
            loading={parallax ? 'eager' : 'lazy'}
            decoding="async"
            style={showParallax ? { y: imgY } : undefined}
            className={`absolute left-0 top-0 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              showParallax ? 'h-[112%]' : 'h-full'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-surface-2 px-3 text-center">
            <Folder aria-hidden className="text-ink/40" size={28} />
            <span className="font-display text-sm uppercase leading-tight text-ink/60">
              {proj.name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectLinks({ proj, compact = false }: { proj: Project; compact?: boolean }) {
  const { t } = useLanguage();
  const size = compact ? 'project-link' : '';

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {proj.demoUrl && (
        <a
          data-link="site"
          href={proj.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.projectAria.view(proj.name)}
          className={`btn btn--yellow ${size}`}
        >
          {t.projectsViewSite}
          <ArrowUpRight aria-hidden size={15} />
        </a>
      )}
      {proj.repoUrl && (
        <a
          data-link="repo"
          href={proj.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.projectAria.viewCode(proj.name)}
          className={`btn btn--cream ${size}`}
        >
          <Github aria-hidden size={15} />
          {t.projectsGithub}
        </a>
      )}
    </div>
  );
}

// Niveau 1 : deux clients réels, grande étude de cas alternée 7/5.
function ClientCase({ proj, idx }: { proj: Project; idx: number; key?: string | number }) {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.2 });
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 });
  const flipped = idx % 2 === 1;

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 7);
    rotateX.set(-(py - 0.5) * 7);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      data-tier="1"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="grid min-w-0 items-center gap-6 border-t-[3px] border-ink py-12 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-10 md:py-16"
    >
      <div
        className={`min-w-0 md:col-span-7 ${flipped ? 'md:order-2' : ''}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ perspective: 1100 }}
      >
        <motion.div
          style={{
            rotateX: springX,
            rotateY: springY,
            clipPath: reduce || inView ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
            transition: 'clip-path 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <Capture proj={proj} parallax />
        </motion.div>
      </div>

      <div className={`min-w-0 md:col-span-5 ${flipped ? 'md:order-1' : ''}`}>
        <div className="mb-4 flex items-center gap-3">
          <span aria-hidden className="num-badge">
            {String(idx + 1).padStart(2, '0')}
          </span>
          {proj.realClient && (
            <span className="tag bg-yellow">{t.projectsRealClient}</span>
          )}
        </div>
        <h3 className="type-h3 text-ink">{proj.name}</h3>
        <p
          data-project-description
          className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/75 md:text-lg"
        >
          {proj.description[lang]}
        </p>
        {proj.tags && (
          <ul data-project-tags className="mt-5 flex flex-wrap gap-2">
            {proj.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <ProjectLinks proj={proj} />
      </div>
    </motion.article>
  );
}

// Niveau 2 : deux projets techniques, cartes à badges de rigueur.
function TechnicalCard({ proj, idx }: { proj: Project; idx: number; key?: string | number }) {
  const { lang, t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <motion.article
      data-tier="2"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: 4 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="card-bd group flex min-w-0 flex-col overflow-hidden transition-[box-shadow] duration-200 hover:shadow-[3px_3px_0_var(--color-ink)]"
    >
      <div className="p-4 pb-0 md:p-5 md:pb-0">
        <Capture proj={proj} compact />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
        {proj.proof && (
          <ul data-project-proof className="mb-4 flex flex-wrap gap-2">
            {proj.proof.map((badge) => (
            <li
              key={badge}
              className="rounded-full border-2 border-ink bg-cobalt px-2.5 py-1 font-mono text-sm font-bold uppercase tracking-wide text-cream"
            >
                {badge}
              </li>
            ))}
          </ul>
        )}
        <h3 className="type-h3 text-xl text-ink md:text-2xl">{proj.name}</h3>
        <p
          data-project-description
          className="mt-3 line-clamp-2 text-base leading-relaxed text-ink/75"
        >
          {proj.description[lang]}
        </p>
        {proj.tags && (
          <ul data-project-tags className="mt-4 flex flex-wrap gap-1.5">
            {proj.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto">
          <ProjectLinks proj={proj} compact />
        </div>
      </div>
    </motion.article>
  );
}

// Niveau 3 : quatre projets compacts, miniature à gauche.
function CompactCard({ proj }: { proj: Project; key?: string | number }) {
  const { lang } = useLanguage();

  return (
    <article data-tier="3" className="card-bd min-w-0 p-4 md:p-5">
      <div className="flex items-start gap-3 md:gap-4">
        <div className="w-[88px] shrink-0 md:w-[120px]">
          <Capture proj={proj} compact />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg uppercase leading-tight tracking-wide text-ink">
            {proj.name}
          </h3>
          <p
            data-project-description
            className="mt-1.5 line-clamp-1 text-base leading-snug text-ink/75"
          >
            {proj.description[lang]}
          </p>
          {proj.tags && (
            <ul data-project-tags className="mt-2.5 flex flex-wrap gap-1.5">
              {proj.tags.slice(0, 3).map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <ProjectLinks proj={proj} compact />
        </div>
      </div>
    </article>
  );
}

function LevelCaption({ index, label }: { index: string; label: string }) {
  return (
    <div className="mb-6 mt-14 flex items-center gap-3 first:mt-0">
      <span aria-hidden className="num-badge">
        {index}
      </span>
      <span className="type-label text-ink/70">{label}</span>
    </div>
  );
}

export default function ProjectsGrid() {
  const { t } = useLanguage();
  const ordered = [...PROJECTS].sort((a, b) => a.order - b.order);
  const clients = ordered.filter((project) => project.tier === 1);
  const technical = ordered.filter((project) => project.tier === 2);
  const others = ordered.filter((project) => project.tier === 3);

  return (
    <section id="projets" className="section-y scroll-mt-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b-[3px] border-ink pb-6">
        <div className="min-w-0">
          <h2 className="type-h2 text-ink">{t.sections.projects}</h2>
          <p className="mt-3 max-w-[62ch] text-base text-ink/75 md:text-lg">
            {t.projectsIntro}
          </p>
        </div>
        <span className="tag shrink-0 bg-yellow">
          {String(ordered.length).padStart(2, '0')} {t.stats.projects.label}
        </span>
      </div>

      <LevelCaption index="01" label={t.projectLevels.clients} />
      <div className="flex flex-col">
        {clients.map((proj, idx) => (
          <ClientCase key={proj.name} proj={proj} idx={idx} />
        ))}
      </div>

      <LevelCaption index="02" label={t.projectLevels.technical} />
      <div className="grid min-w-0 gap-6 md:grid-cols-2 md:gap-8">
        {technical.map((proj, idx) => (
          <TechnicalCard key={proj.name} proj={proj} idx={idx} />
        ))}
      </div>

      <LevelCaption index="03" label={t.projectLevels.other} />
      <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-6">
        {others.map((proj) => (
          <CompactCard key={proj.name} proj={proj} />
        ))}
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-[20px] border-[3px] border-ink bg-yellow p-6 shadow-[6px_6px_0_var(--color-ink)] md:flex-row md:items-center md:p-8">
        <h3 className="type-h2 max-w-[18ch] text-3xl text-ink md:text-4xl">
          {t.projectsCtaTitle}
        </h3>
        <a href="#contact" className="btn btn--ink shrink-0">
          {t.projectsCtaButton}
          <ArrowUpRight aria-hidden size={17} />
        </a>
      </div>
    </section>
  );
}
