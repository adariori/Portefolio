# Portfolio — Adéliyi O. M. ARIORI OLOROUNKO

Portfolio personnel bilingue **FR / EN** d'Adéliyi O. M. ARIORI OLOROUNKO, développeur fullstack basé à Cotonou (Bénin). Une page unique au style éditorial papier/grain présente le profil, la stack, les projets, le parcours, les services et le contact.

## Stack technique

- **React 19** + **TypeScript**
- **Vite 7** (avec `vite-plugin-singlefile` : le build produit un `index.html` autonome)
- **Tailwind CSS 4** (via `@tailwindcss/vite`, thème défini par `@theme` dans `src/index.css`)
- **lucide-react** pour les icônes
- **Formspree** pour l'envoi réel du formulaire de contact, sans backend

Projet 100 % front-end statique, sans serveur.

## Structure

```
index.html            # métadonnées SEO, Open Graph, Twitter, JSON-LD
public/
├── images/           # photos, captures de projets, favicon
├── cv-fr.pdf / cv-en.pdf
├── og-image.png
├── robots.txt
└── sitemap.xml
cv/                   # sources HTML des CV PDF
src/
├── main.tsx          # point d'entrée
├── App.tsx           # layout complet, bilingue FR/EN, modale projet, formulaire
├── data.ts           # profil, stack, projets, parcours, services (FR + EN)
├── index.css         # thème Tailwind, tokens de couleur, styles de base
├── components/helpers.tsx  # composants partagés (Reveal, SectionHead, Counter)
├── utils/cn.ts       # utilitaire de classes
└── vite-env.d.ts     # typage des variables d'environnement Vite
```

Toute la donnée affichée vient de `src/data.ts`. Le site gère le français et l'anglais via un état de langue mémorisé dans `localStorage`.

## Variables d'environnement

Le formulaire de contact envoie les messages via [Formspree](https://formspree.io) (offre gratuite suffisante pour un portfolio). Copier `.env.example` en `.env` (ou définir la variable dans Vercel) :

```bash
VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

Sans cette variable, le formulaire retombe automatiquement sur un lien `mailto:`.

## Lancer en local

**Prérequis :** Node.js 20.19+ ou 22.12+

```bash
npm install
npm run dev      # serveur de développement Vite
npm run build    # build de production (dans dist/)
npm run preview  # prévisualise le build
npm run lint     # vérification TypeScript (tsc --noEmit)
```

## CI

Un workflow GitHub Actions (`.github/workflows/ci.yml`) vérifie automatiquement le type-check et le build à chaque push/PR sur `main`.
