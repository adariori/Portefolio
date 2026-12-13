import { type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { PROJECTS } from '../data';
import type { Project } from '../types';
import { useLanguage } from '../i18n';
import { Folder, FolderGit2, ArrowUpRight, Github } from 'lucide-react';

// Award-pattern project index: giant typographic rows, and on desktop the
// hovered project's screenshot floats after the cursor (spring-lagged,
// slightly tilted) while the row's title shifts and its arrow blooms. The
// row itself is one stretched link; the repo shortcut sits above it. On
// touch the follower never mounts (mouseenter only) and each row carries
// its own thumbnail inline, so nothing depends on hover to be understood.
export default function ProjectsGrid() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const fx = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.5 });
  const fy = useSpring(my, { stiffness: 140, damping: 20, mass: 0.5 });

  const onMove = (e: MouseEvent) => {
    mx.set(e.clientX - 170);
    my.set(e.clientY - 105);
  };

  return (
    <section id="projets" className="mt-16 scroll-mt-24 sm:mt-24">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-4 mb-6 sm:mb-10"
      >
        <div aria-hidden className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
          <Folder size={20} />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter text-accent-light/20 font-outline">{t.sections.projects}</h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl text-white/60 text-sm sm:text-base leading-relaxed mb-8 sm:mb-12"
      >
        {t.projectsIntro}
      </motion.p>

      {/* Floating preview that trails the cursor (desktop fine-pointer only;
          hidden below lg where rows carry their own thumbnails). */}
      <motion.div
        aria-hidden
        style={{ x: fx, y: fy }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[16/10] w-[340px] lg:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.82, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative h-full w-full overflow-hidden rounded-xl border border-white/15 bg-card-dark shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
            >
              {PROJECTS.map((proj, i) =>
                proj.image ? (
                  <img
                    key={i}
                    src={proj.image}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                  />
                ) : (
                  <div
                    key={i}
                    className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-card-dark to-bg-dark transition-opacity duration-300 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <FolderGit2 className="text-accent-light/40" size={44} />
                  </div>
                ),
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="border-b border-white/10" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
        {PROJECTS.map((proj: Project, idx) => {
          const primaryUrl = proj.demoUrl ?? proj.repoUrl;
          const showRepoButton = proj.repoUrl && proj.demoUrl;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setActive(idx)}
              onFocus={() => setActive(idx)}
              className="group relative border-t border-white/10 py-6 sm:py-8"
            >
              {/* Stretched primary link — opens the live demo (falls back to the repo) */}
              <a
                href={primaryUrl}
                target={primaryUrl ? '_blank' : undefined}
                rel={primaryUrl ? 'noopener noreferrer' : undefined}
                aria-label={t.projectAria.view(proj.name)}
                className="absolute inset-0 z-0"
              />

              <div className="pointer-events-none relative z-10 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3 sm:gap-5">
                    <span aria-hidden className="font-mono text-xs tracking-widest text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight text-white/85 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white sm:text-4xl lg:text-5xl">
                      {proj.name}
                    </h3>
                    <ArrowUpRight
                      aria-hidden
                      size={26}
                      className="shrink-0 self-center text-accent-light opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </div>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/50">
                    {proj.description[lang]}
                  </p>
                  {proj.tags && proj.tags.length > 0 && (
                    <div className="mt-3 hidden flex-wrap gap-1.5 md:flex">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-light/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {showRepoButton && (
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.projectAria.viewCode(proj.name)}
                    className="pointer-events-auto relative z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-accent-light/40 hover:text-white"
                  >
                    <Github size={16} />
                  </a>
                )}
              </div>

              {/* Inline thumbnail for touch/small screens (follower is desktop-only) */}
              {proj.image && (
                <div className="pointer-events-none relative z-10 mt-4 aspect-video overflow-hidden rounded-lg border border-white/10 lg:hidden">
                  <img src={proj.image} alt={proj.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
              )}
            </motion.div>
          );
        })}

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setActive(null)}
          className="group relative block border-t border-white/10 py-8 sm:py-10"
        >
          <span className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-display text-3xl font-bold uppercase leading-none tracking-tight text-white/85 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white sm:text-5xl">
              {t.projectsCta.title}
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-light">
              {t.projectsCta.button}
              <ArrowUpRight
                aria-hidden
                size={20}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </span>
          </span>
          <span className="mt-3 block max-w-xl text-sm leading-relaxed text-white/50">
            {t.projectsCta.text}
          </span>
        </motion.a>
      </div>
    </section>
  );
}
