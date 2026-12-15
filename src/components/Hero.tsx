import type { CSSProperties, ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data';
import { useLanguage } from '../i18n';

function MaskedLine({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <span className="hero-line">
      <span style={{ '--d': `${delay}ms` } as CSSProperties}>{children}</span>
    </span>
  );
}

// Hero « BD hybride » : aplat cobalt, titre surligneur, storyboard 3 cases.
// Les illustrations sont des placeholders en attendant les fichiers définitifs.
export default function Hero() {
  const { lang, t } = useLanguage();
  const whatsapp = `https://wa.me/${PROFILE.contact.phone.replace(/\D/g, '')}`;
  const tilts = ['-1deg', '0.8deg', '-0.8deg'];

  return (
    <header id="accueil" className="on-dark relative overflow-x-clip bg-cobalt text-cream">
      <div className="container-bd pb-14 pt-28 md:pb-16 md:pt-36">
        <div
          className="hero-fade flex items-center gap-2.5"
          style={{ '--d': '0ms' } as CSSProperties}
        >
          <span aria-hidden className="relative flex h-2.5 w-2.5">
            {PROFILE.available && (
              <span className="absolute inset-0 animate-ping rounded-full bg-ok motion-reduce:animate-none" />
            )}
            <span className={`relative h-2.5 w-2.5 rounded-full ${PROFILE.available ? 'bg-ok' : 'bg-cream/50'}`} />
          </span>
          <span className="type-label text-cream">{t.hero.availability}</span>
        </div>

        <div className="mt-6 md:mt-8">
          <h1 className="type-hero text-cream">
            <MaskedLine delay={120}>
              <span className="hero-title-main">{t.hero.title1}</span>
            </MaskedLine>
            <MaskedLine delay={210}>
              <span className="hero-title-sub">
                {t.hero.title2a}{' '}
                <em className="accent-word hero-accent">{t.hero.title2accent}</em>
                {t.hero.title2b ? <> {t.hero.title2b}</> : null}
              </span>
            </MaskedLine>
          </h1>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-8">
            <p
              className="hero-fade max-w-[54ch] text-base leading-relaxed text-cream md:text-lg"
              style={{ '--d': '560ms' } as CSSProperties}
            >
              {t.hero.sub}
            </p>

            <div
              className="hero-fade mt-8 flex flex-wrap items-center gap-3"
              style={{ '--d': '660ms' } as CSSProperties}
            >
              <a href="#projets" className="btn btn--yellow">
                {t.hero.viewProjects}
                <ArrowDown aria-hidden size={17} className="-rotate-90" />
              </a>
              <a
                href={PROFILE.cvUrl[lang]}
                download={`CV-Adeliyi-Ariori-${lang.toUpperCase()}.pdf`}
                className="btn btn--cream"
              >
                <Download aria-hidden size={17} />
                {t.hero.downloadCv}
              </a>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--cream">
                {t.hero.whatsapp}
                <ArrowUpRight aria-hidden size={17} />
              </a>

              <a
                href={`https://github.com/${PROFILE.contact.github}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contactAria.githubProfile(PROFILE.firstName)}
                className="btn btn--outline-cream hero-icon-btn"
              >
                <Github aria-hidden size={19} />
              </a>
              <a
                href={`https://linkedin.com/in/${PROFILE.contact.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contactAria.linkedinProfile(PROFILE.firstName)}
                className="btn btn--outline-cream hero-icon-btn"
              >
                <Linkedin aria-hidden size={19} />
              </a>
            </div>
          </div>

          {/* Avatar sticker — placeholder, image fournie ensuite. */}
          <div data-testid="hero-avatar" className="hero-avatar hidden lg:col-span-4 lg:block lg:justify-self-end">
            <div className="relative w-[280px] rotate-[2deg] lg:-mr-4">
              <div className="rounded-[24px] border-[3px] border-ink bg-paper p-3 shadow-[8px_8px_0_var(--color-ink)]">
                <div
                  role="img"
                  aria-label={t.hero.avatarAlt}
                  className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-[14px] border-[3px] border-dashed border-ink/40 bg-surface-2 px-4 text-center"
                >
                  <span className="font-display text-5xl uppercase text-ink/20">AA</span>
                  <span className="type-label text-ink/70">{t.hero.avatarPlaceholder}</span>
                </div>
              </div>
              <span className="absolute -bottom-3 left-5 rounded-full border-2 border-ink bg-yellow px-3 py-1 font-mono text-sm font-bold uppercase tracking-[0.06em] text-ink">
                {PROFILE.displayName}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Storyboard : défilement horizontal avec snap sur mobile, grille sur desktop. */}
      <div className="container-bd pb-16 md:pb-24">
        <p className="type-label mb-3 flex items-center gap-2 text-cream md:hidden">
          {t.hero.story.cue}
          <ArrowDown aria-hidden size={13} className="-rotate-90" />
        </p>
        <ol className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {t.hero.story.cases.map((storyCase, i) => (
            <li
              key={storyCase.title}
              className="hero-case min-w-[80%] max-w-[80%] snap-center sm:min-w-[58%] md:min-w-0 md:max-w-none"
              style={{ '--tilt': tilts[i], '--d': `${450 + i * 150}ms` } as CSSProperties}
            >
              <article className="card-bd flex h-full flex-col overflow-hidden">
                <div className="flex items-center justify-between border-b-[3px] border-ink bg-cream px-4 py-2.5">
                  <span className="type-label text-ink">0{i + 1}</span>
                  <span className="type-label text-ink/55">AA</span>
                </div>
                <div className="flex flex-1 flex-col p-4 md:p-5">
                  <div
                    role="img"
                    aria-label={storyCase.alt}
                    className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-[12px] border-[3px] border-dashed border-ink/35 bg-surface-2 px-4 text-center"
                  >
                    <span className="font-display text-3xl uppercase text-ink/20">?</span>
                    <span className="type-label text-ink/70">{t.hero.story.placeholder}</span>
                  </div>
                  <h2 className="mt-4 font-display text-lg uppercase leading-[1.05] text-ink md:text-xl">
                    {storyCase.title}
                  </h2>
                  <p className="mt-1.5 text-base leading-snug text-ink/75">{storyCase.body}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
