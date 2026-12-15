/**
 * Page de test des fondations (Étape 1, DESIGN.md).
 * Servie uniquement en dev via /foundations.html — non incluse dans le build
 * de production (Vite n'a que index.html comme entrée).
 *
 * Elle sert à vérifier : les 3 polices (et leurs accents), les couleurs et
 * contrastes, l'échelle typographique, les boutons (enfoncement), les tags,
 * les numéros, les cartes à contour épais et le focus.
 */
import { useEffect, useState, type ReactNode } from 'react';
import '../index.css';

const ACCENT_PROBE = 'É À Ç Œ é à ç œ Æ Œ';

const PALETTE = [
  { name: 'Crème', token: '--color-cream', hex: '#F6F0E1', ink: 'ink' },
  { name: 'Encre', token: '--color-ink', hex: '#111111', ink: 'cream' },
  { name: 'Cobalt', token: '--color-cobalt', hex: '#1F4FFF', ink: 'cream' },
  { name: 'Cobalt foncé', token: '--color-cobalt-d', hex: '#0E2A9E', ink: 'cream' },
  { name: 'Jaune', token: '--color-yellow', hex: '#FFD23F', ink: 'ink' },
  { name: 'Papier', token: '--color-paper', hex: '#FFFFFF', ink: 'ink' },
  { name: 'OK', token: '--color-ok', hex: '#22C55E', ink: 'ink' },
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section-y border-t-[3px] border-ink">
      <div className="container-bd">
        <h2 className="type-h2 mb-8">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Foundations() {
  const [fontOk, setFontOk] = useState<boolean | null>(null);

  useEffect(() => {
    const probe = ACCENT_PROBE;
    Promise.all([
      document.fonts.load('400 2rem "Dela Gothic One"', probe),
      document.fonts.load('400 1rem "Bricolage Grotesque"', probe),
      document.fonts.load('400 1rem "JetBrains Mono"', probe),
    ])
      .then(() => {
        const ok = document.fonts.check('400 2rem "Dela Gothic One"', probe);
        setFontOk(ok);
      })
      .catch(() => setFontOk(false));
  }, []);

  return (
    <main className="min-h-screen bg-cream pb-24 text-ink">
      {/* En-tête */}
      <div className="container-bd pt-16">
        <p className="type-label mb-4 text-dim">Étape 1 — Fondations · test interne</p>
        <h1 className="type-hero">Fondations</h1>
        <p className="type-body mt-4 text-ink/80">
          Vérification des polices, couleurs, contrastes, échelle typographique et composants de base
          définis dans DESIGN.md. Cette page n'est pas publiée.
        </p>

        {/* État des polices (preuve des accents) */}
        <div className="card-bd mt-8 p-6" data-testid="font-card">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="num-badge">Aa</span>
            <span className="type-label">Test des accents — Dela Gothic One</span>
            <span
              data-testid="font-status"
              className={`tag ${fontOk ? 'bg-ok' : fontOk === false ? 'bg-yellow' : ''}`}
            >
              {fontOk === null ? 'vérification…' : fontOk ? '✓ accents OK' : '✗ à vérifier'}
            </span>
          </div>
          <p
            data-testid="dela-accent"
            className="font-display uppercase leading-[1.05]"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)' }}
          >
            {ACCENT_PROBE}
          </p>
          <p
            className="font-display mt-4 uppercase leading-[1.05]"
            style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)' }}
          >
            DÉVELOPPEUR FULLSTACK — ÇA MARCHE, CŒUR À L'ŒUVRE
          </p>
          <p className="type-label mt-6 text-dim">Bricolage Grotesque</p>
          <p className="type-body mt-1">
            Portez ce vieux whisky au juge blond qui fume — ÉÀÇŒ, à côté, garçon, été, œuvre.
          </p>
          <p className="type-label mt-4 text-dim">JetBrains Mono</p>
          <p className="mt-1 font-mono text-base">$ whoami — ÉÀÇŒ 0123456789</p>
        </div>
      </div>

      {/* Couleurs */}
      <Section title="Couleurs & contrastes">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {PALETTE.map((c) => (
            <div
              key={c.name}
              className="rounded-[var(--radius-sm)] border-[3px] border-ink p-4 shadow-[var(--shadow-sm)]"
              style={{ background: `var(${c.token})`, color: `var(--color-${c.ink})` }}
            >
              <div className="font-display text-lg uppercase">{c.name}</div>
              <div className="mt-6 font-mono text-xs opacity-80">{c.hex}</div>
            </div>
          ))}
        </div>
        <p className="type-body mt-6 text-ink/70">
          Règle : sur cobalt, texte crème uniquement. Sur jaune et crème, texte noir.
        </p>
      </Section>

      {/* Typographie */}
      <Section title="Échelle typographique">
        <div className="space-y-6">
          <div>
            <p className="type-label mb-1 text-dim">Hero — Dela Gothic One</p>
            <p className="type-hero">Développeur fullstack.</p>
          </div>
          <div>
            <p className="type-label mb-1 text-dim">H2</p>
            <p className="type-h2">Je construis des applications complètes.</p>
          </div>
          <div>
            <p className="type-label mb-1 text-dim">H3</p>
            <p className="type-h3">Études de cas & projets</p>
          </div>
          <div>
            <p className="type-label mb-1 text-dim">Corps</p>
            <p className="type-body">
              Développeur fullstack junior à Cotonou. Je conçois des applications web complètes —
              React devant, Laravel derrière, tests Pest et déploiement continu inclus.
            </p>
          </div>
          <div>
            <p className="type-label mb-1 text-dim">Label mono</p>
            <p className="type-label">01 · Client réel · React / Laravel</p>
          </div>
          <div>
            <p className="type-label mb-1 text-dim">Mot surligné</p>
            <p className="type-h2">
              Des applications <span className="accent-word">complètes</span>.
            </p>
          </div>
          <div>
            <p className="type-label mb-1 text-dim">Mot surligné — deux lignes</p>
            <p
              className="type-h2"
              style={{ fontSize: '1.0625rem', maxWidth: '300px' }}
              data-testid="accent-twolines"
            >
              Des applications <span className="accent-word">complètes et soignées</span> livrées.
            </p>
          </div>
        </div>
      </Section>

      {/* Boutons */}
      <Section title="Boutons — enfoncement">
        <div className="flex flex-wrap items-center gap-5">
          <button className="btn btn--yellow">Voir mes projets</button>
          <button className="btn btn--cream">CV</button>
          <button className="btn btn--cobalt">WhatsApp</button>
          <button className="btn btn--ink">Me contacter</button>
        </div>
        <p className="type-body mt-6 text-ink/70">
          Survol : translation (3,3) + ombre 3 px. Clic : translation (6,6) + ombre 0.
        </p>
      </Section>

      {/* Tags + numéros + cartes */}
      <Section title="Tags, numéros, cartes">
        <div className="mb-8 flex flex-wrap gap-2">
          {['React', 'Laravel', 'Pest', 'CI/CD', 'Docker', 'API REST'].map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <div className="mb-8 flex items-center gap-4">
          <span className="num-badge">01</span>
          <span className="num-badge">02</span>
          <span className="num-badge">08</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="card-bd p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="num-badge">01</span>
              <h3 className="type-h3">Le Carré Bar & Lounge</h3>
            </div>
            <span className="tag bg-yellow">Client réel</span>
            <p className="type-body mt-3 text-ink/80">
              Menu numérique par QR code, commande WhatsApp, mise à jour en une minute.
            </p>
          </div>
          <div className="card-bd p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="num-badge">02</span>
              <h3 className="type-h3">EventHub</h3>
            </div>
            <p className="type-body mt-3 text-ink/80">
              CRUD d'événements, API Sanctum, 50 tests Pest.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="tag">Laravel</span>
              <span className="tag">Pest</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Focus */}
      <Section title="Focus clavier">
        <p className="type-body mb-4 text-ink/80">
          Tabule pour voir l'anneau jaune 3 px + contour noir. Cibles ≥ 44 px.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#top" className="btn btn--cream">Lien focusable</a>
          <button className="btn btn--yellow">Bouton focusable</button>
        </div>
      </Section>
    </main>
  );
}
