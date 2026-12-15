# DESIGN.md — Refonte du portfolio d'Adéliyi Ariori

> Ce fichier est la source de vérité. En cas de conflit avec tes skills ou tes habitudes, **ce fichier gagne**.
> Utilise tes skills de design pour la composition, l'espacement et le motion, mais jamais pour changer la direction ci-dessous.

---

## Instructions pour OpenCode (à lire en premier)

1. Lis ce fichier en entier avant d'écrire du code. Il est prioritaire sur tes skills et tes habitudes.
2. Travaille **une étape à la fois** (section 11). À la fin de chaque étape : stop, captures, auto-critique, attente de validation.
3. **Ne supprime jamais de contenu existant.** Les projets, textes et traductions déjà présents dans le code (`src/data`, fichiers i18n, etc.) doivent être **migrés** vers les nouveaux composants, pas réécrits ni oubliés. Au début, fais l'inventaire de ces données et dis-moi où elles sont.
4. **Le contenu passe avant l'animation.** Tout texte, projet et image doit être dans le DOM et visible même si le JavaScript d'animation échoue. Une animation est une amélioration, jamais une condition d'affichage (voir section 10).
5. Avant de dire qu'une étape est terminée, passe la **checklist de non-régression** (section 12).
6. **Site de référence** : https://www.peppals.site/ (section 13). Consulte-le avec un navigateur headless au début des étapes 2, 3 et 6 pour t'inspirer de sa *manière de faire* (contours, ombres, rythme, transitions, interactions). Ne copie jamais ses couleurs, ses illustrations, ses textes ni son identité.
7. Si une décision n'est pas dans ce fichier, choisis l'option la plus sobre et dis-le-moi. N'ajoute pas d'effets non demandés.

---

## 0. Contexte

- Développeur fullstack junior à Cotonou (Bénin). Cherche stage, alternance, poste junior ou freelance.
- Stack du site : React, TypeScript, Vite, Tailwind, Framer Motion. Site bilingue FR/EN.
- Public : recruteurs et clients qui regardent 30 secondes. Ils doivent comprendre : **qui, quoi, preuve, contact**.

## 1. Concept : « BD hybride »

Un site **pro dans le fond, vivant dans la forme**. Le style bande dessinée (contours épais, ombres dures, doodles dessinés à la main, mini-histoire en cases) fait l'**emballage**. Le travail (captures, texte des projets, compétences) reste **net, lisible et sérieux**.

**Règle d'or : le style BD entoure ton travail, il ne le remplace jamais.**

| Style BD (personnalité) | Sobre et net (preuve) |
|---|---|
| Hero en 3 cases | Captures de projets |
| Contours épais + ombres dures sur boutons et cartes | Texte des études de cas |
| Doodles (zigzags, étincelles, soulignements) | Compétences, parcours |
| Bords de section irréguliers | Formulaire de contact |
| Menu plein écran, ton d'écriture | |

## 2. Tokens

### Couleurs
```css
:root {
  --cream:   #F6F0E1;  /* fond principal clair */
  --ink:     #111111;  /* contours, texte sur clair */
  --cobalt:  #1F4FFF;  /* couleur dominante */
  --cobalt-d:#0E2A9E;  /* variante sombre, fond de pied de page */
  --yellow:  #FFD23F;  /* accent unique */
  --paper:   #FFFFFF;  /* cartes sur fond crème */
  --ok:      #22C55E;  /* point « disponible » */
}
```

**Règles de contraste (obligatoires)**
- Sur `--cobalt` : texte **crème** uniquement (jamais noir : 3.3:1, insuffisant).
- Sur `--yellow` et `--cream` : texte **noir**.
- Texte courant ≥ 4.5:1, gros titres ≥ 3:1.

**Répartition** : crème 45 %, cobalt 30 %, jaune 10 %, noir 15 % (contours et texte). Les sections alternent : crème → cobalt → crème → jaune → cobalt (footer sombre).

### Contours et ombres (la signature)
```css
--stroke: 3px solid var(--ink);
--radius: 20px;                 /* cartes */
--radius-sm: 12px;              /* boutons, tags */
--shadow: 6px 6px 0 var(--ink); /* ombre dure, JAMAIS de flou */
--shadow-sm: 3px 3px 0 var(--ink);
```
- Aucune ombre floutée, aucun dégradé, aucun glassmorphism.
- **Hover** : l'élément se déplace de (3px, 3px) et l'ombre passe à `3px 3px` (il « s'enfonce »).
- **Active** : déplacement de (6px, 6px), ombre à 0.

### Typographie (3 polices, Google Fonts)
| Rôle | Police | Usage |
|---|---|---|
| Titres | **Dela Gothic One** | H1/H2, majuscules, interlignage .95 |
| Texte | **Bricolage Grotesque** (400–700) | paragraphes, boutons, nav |
| Labels | **JetBrains Mono** | tags, numéros, légendes (≥ 12 px) |

```css
--fs-hero: clamp(2.75rem, 9vw + 1rem, 8rem);
--fs-h2:   clamp(2rem, 5vw + 1rem, 4.5rem);
--fs-h3:   clamp(1.4rem, 2vw + 1rem, 2rem);
--fs-body: clamp(1rem, .4vw + .92rem, 1.15rem);  /* lh 1.6 */
--fs-label: .75rem; /* mono, uppercase, ls .06em */
```
Texte courant limité à `62ch`. Les petits commentaires manuscrits sont faits en **SVG** (doodles), pas en police.

### Espacement (base 8)
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`

| Usage | Desktop | Mobile |
|---|---|---|
| Padding vertical de section | 128 px | 80 px |
| Titre → contenu | 56 px | 32 px |
| Entre deux projets | 96 px | 64 px |
| Gap de grille | 24 px | 16 px |
| Padding de carte | 32 px | 20 px |
| Marges latérales | 48 px | 20 px |

Conteneur max 1240 px, grille 12 colonnes.

### Mouvement
```ts
export const ease = [0.16, 1, 0.3, 1];            // sortie douce, courbe principale
export const spring = { type: "spring", stiffness: 380, damping: 22 }; // « boing » BD
// durées : fast 160ms · base 500ms · slow 900ms
```
Animer uniquement `transform` et `opacity`. Tout est réduit ou coupé sous `prefers-reduced-motion`.

## 3. Éléments récurrents

- **Bords de section irréguliers** : `clip-path` ou SVG en dents de scie douces / papier déchiré entre deux sections. Jamais une ligne droite.
- **Autocollants** : les illustrations ont un contour blanc de 4–6 px et une ombre dure, comme des stickers.
- **Doodles SVG** (à dessiner une fois, réutiliser) : zigzag-éclair, étincelle 4 branches, tirets d'énergie autour d'un label, spirale, soulignement ondulé, flèche dessinée, petites croix. Ils s'animent par `stroke-dashoffset` (se dessinent à l'apparition).
- **Numéros** : `01`, `02`… en mono dans un cercle à contour épais.
- **Tags** : mono, bordure 2 px noire, fond crème, rayon 8 px.

## 4. Structure du site

1. **Hero** : mini-histoire en 3 cases
2. **Marquee unique** (une seule bande défilante, 40 s)
3. **Projets** : études de cas en grand
4. **À propos** : terminal interactif (signature du site) + 3 chiffres
5. **Compétences** : 4 groupes
6. **Parcours** : frise (formation, certification, projets)
7. **Services** : 3 cartes
8. **Contact** : gros email cliquable + WhatsApp + formulaire
9. Footer

Navigation : barre flottante en **pilule** (contour épais, ombre dure) qui apparaît au scroll. Sur mobile : menu **plein écran cobalt** avec d'énormes liens (Dela Gothic One) et l'avatar en bas.

## 5. Sections en détail

### Hero
- Badge : `● Disponible · stage · alternance · freelance` (point vert qui pulse).
- Titre : « Développeur fullstack. » ligne 1, « Je construis des applications *complètes*. » ligne 2 (un mot sur fond jaune, façon surligneur).
- **Storyboard de 3 cases** (contours noirs épais, légèrement inclinées de ±1°) :
  1. « Un site qui date ? » : vieux site cassé, erreurs, pop-ups.
  2. « Entre Ariori. » : l'avatar entre en courant avec un laptop (même idée que la porte qui s'ouvre sur PEP PALS).
  3. « Ça, c'est mieux. » : un site propre et vivant.
- Boutons : **Voir mes projets** (jaune), **CV**, **WhatsApp**, icônes GitHub et LinkedIn.
- Animation d'entrée (1.4 s) : badge → titre (lignes qui montent depuis un masque, décalage 90 ms) → cases (chacune « claque » avec le spring, décalage 150 ms) → boutons.
- Avatar : illustration style sticker, **un seul personnage** partout sur le site.

### Plan de disposition global (desktop 1440 px → mobile 390 px)

| # | Section | Fond | Disposition desktop | Disposition mobile |
|---|---|---|---|---|
| 1 | Hero | Cobalt, texte crème | Titre sur 7 colonnes à gauche, storyboard de 3 cases en dessous sur 12 colonnes, avatar sticker qui déborde à droite | Tout empilé : badge, titre, 3 cases en défilement horizontal avec accroche (snap), boutons pleine largeur |
| 2 | Marquee | Jaune, texte noir | Bande de 72 px inclinée de -1.5°, contours haut et bas | Idem, 56 px |
| 3 | Projets | Crème | Voir détail ci-dessous | Une colonne, image d'abord |
| 4 | À propos | Crème, terminal noir | Terminal sur 8 colonnes à gauche, avatar sticker + 3 chiffres sur 4 colonnes à droite, boutons `./commandes` sous le terminal | Terminal pleine largeur, chiffres en 3 colonnes serrées dessous, boutons empilés |
| 5 | Compétences | Cobalt, texte crème | Grille 2×2 de 4 cartes de groupes (Front-end, Back-end, Outils, Notions), chaque carte avec numéro en cercle et tags | Une colonne, groupes repliés par défaut sauf le premier, ou tous ouverts si ≤ 4 tags |
| 6 | Parcours | Crème | Titre collant à gauche (4 col), frise verticale à droite (8 col), points qui s'allument en jaune au scroll | Titre en haut, frise à gauche (ligne à 16 px du bord) |
| 7 | Services | Jaune | 3 cartes de tailles différentes (grande 6 col + deux de 3 col, ou décalées de 32 px en vertical), fonds crème, cobalt, noir | Une colonne, cartes empilées avec léger chevauchement |
| 8 | Contact | Cobalt, texte crème | Email géant sur toute la largeur, puis formulaire (7 col) et carte « Écris-moi » avec WhatsApp, GitHub, LinkedIn (5 col) | Email sur 2 lignes, bouton WhatsApp en premier, formulaire dessous |
| 9 | Footer | Cobalt foncé `--cobalt-d` | Une ligne : nom, liens, copyright. Avatar sticker qui dit au revoir | Empilé et centré |

Rythme : les sections alternent crème / cobalt pour que l'œil se repose. Un bord irrégulier (papier déchiré) sépare toujours deux sections de couleurs différentes. Les paddings verticaux suivent la section 2 (128 px desktop, 80 px mobile).

### Projets (cœur du site) : disposition en 3 niveaux

Huit projets de poids égal en grand format feraient une page interminable et monotone. On les hiérarchise **selon leur valeur de preuve** :

**Niveau 1 — Clients réels (grand format), 2 projets : Le Carré Bar & Lounge, Fighting Spirit Karate Club**
- Pleine largeur, un projet par « écran ». Capture dans un cadre de navigateur sur 7 colonnes, texte sur 5, alternance gauche/droite.
- Contenu : numéro, titre H3, badge **« Client réel »** (jaune), phrase problème → solution → résultat, tags mono, boutons `Voir le site ↗` et `GitHub`.
- Animations : révélation de la capture en `clip-path`, tilt 3D léger au survol (desktop), parallaxe interne au scroll, curseur « Voir ↗ ».

**Niveau 2 — Projets techniques majeurs (format moyen), 2 projets : EventHub, DevBlog**
- Grille de 2 colonnes (6/6). Carte : capture en haut (ratio 16:10), puis titre, 2 lignes de description, tags.
- Mettre en valeur les **chiffres de rigueur** en badges : « 50 tests Pest », « 29 tests Pest », « CI/CD », « Docker », « API Sanctum ».
- Au survol desktop, la carte « s'enfonce » (effet bouton) et la capture zoome légèrement.

**Niveau 3 — Autres projets (format compact), 4 projets : Braise Marine, Portfolio, TechStock, Technop**
- Grille de 2×2 sur desktop (une colonne sur mobile). Carte horizontale compacte : miniature à gauche (120 px), titre, une ligne de description, 3 tags, icônes de liens à droite.
- Même contour épais et ombre dure que le reste, mais plus petites : on voit tout de suite la hiérarchie.

**Règles communes**
- En tête de section : titre « Projets » et une phrase d'accroche avec de la voix, plus un compteur « 08 projets ».
- Les captures sont **toujours visibles** (aucune information cachée au survol, pas de pop-up qui masque le texte).
- Tous les liens suivent le même style : `Voir le site ↗` (bouton jaune) et `GitHub` (bouton crème). Si un lien n'existe pas, le bouton est simplement absent, jamais grisé ni vide.
- Si une capture manque, utiliser un cadre de navigateur avec le nom du projet, pas un rectangle vide.
- Ordre fixe : Le Carré, Fighting Spirit, EventHub, DevBlog, Braise Marine, Portfolio, TechStock, Technop.
- Fin de section : le CTA « Un projet en tête ? » en bande jaune à contour épais, avec bouton `Écris-moi ↗`.

### À propos : le terminal (signature du site)

Idée à **conserver** de l'ancien site : l'À propos se présente dans une fenêtre de terminal. On la garde, mais on la refait au style du site et on la rend robuste.

**Rôle** : c'est l'îlot sombre de la page, posé sur une section crème. Il dit « je suis dev » sans le dire, avec ma voix.

**Anatomie**
- Fenêtre : fond `--term-bg`, contour 3 px noir, rayon 20 px, ombre dure `8px 8px 0 var(--ink)`.
- Barre de titre : fond jaune, texte noir en mono `adeliyi@portfolio: ~`, trois pastilles (rouge `#FF5F57`, jaune `#FEBC2E`, vert `#28C840`) avec contour noir 2 px, à gauche.
- Corps : padding 32 px (20 px mobile), `font-family` mono, 15–16 px (jamais moins de 14 px), interlignage 1.7, `white-space: pre-wrap`, retour à la ligne automatique.
- **Hauteur automatique** (`height: auto`). Aucune `height` ni `min-height` fixe en dehors d'un petit minimum de 240 px.

**Couleurs du terminal (adaptées au site)**
```css
--term-bg:     #111111;
--term-bar:    var(--yellow);
--term-prompt: var(--yellow);      /* le « $ » */
--term-cmd:    var(--cream);       /* commandes, en gras */
--term-out:    rgba(246,240,225,.88); /* résultats */
--term-hl-bg:  var(--yellow);      /* mot clé surligné */
--term-hl-fg:  var(--ink);
--term-cursor: var(--yellow);
```
Interdit dans le terminal : texte cobalt sur fond noir (contraste ≈ 3.3:1, illisible), dégradés, lueur néon, effet scanlines.

**Contenu (fichier `src/content/terminal.ts`, FR et EN)**
Chaque entrée est `{ type: "cmd" | "out", text }`. Les mots à surligner sont marqués par `<mark>` dans le texte (React, Laravel, Pest, etc.).
```
$ whoami
adeliyi-ariori · développeur fullstack junior · Cotonou, Bénin

$ cat about.txt
Je conçois des applications web complètes : <mark>React</mark>
devant, <mark>Laravel</mark> derrière, tests <mark>Pest</mark> et
déploiement continu inclus. Étudiant en licence
Architecture logicielle à ESGIS.

$ ls projets/
le-carre/  fighting-spirit/  eventhub/  devblog/  braise-marine/ ...

$ cat dispo.txt
Disponible : stage · alternance · poste junior · freelance
Réponse sous 24 h.
$ █
```
Le texte est rédigé avec la voix décrite en section 7. Pas de « passionné » ni de « motivé ».

**Animation : robuste par construction**
- **Tout le texte est dans le DOM dès le premier rendu**, en vrai texte (pas ajouté caractère par caractère en JavaScript). Lecteurs d'écran et SEO voient tout immédiatement.
- L'effet de frappe est **purement visuel**, en CSS : chaque ligne a une animation `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` avec `steps(N)` (N = nombre de caractères, police mono), et un `animation-delay` calculé via une variable `--i`.
- Déclenchement : un `IntersectionObserver` ajoute la classe `term--play` **une seule fois** quand le terminal est à 40 % visible. Sans cette classe, tout est visible par défaut.
- **Filet de sécurité** : si au bout de 4 s la classe `term--done` n'est pas posée, on force l'affichage complet.
- Durée totale ≤ 3 s. Un clic ou une touche n'importe où dans le terminal, ou un petit bouton « Passer », affiche tout instantanément.
- Le curseur final est un bloc jaune qui clignote (`steps(1)`, 1 s).
- `prefers-reduced-motion` : aucune frappe, aucun clignotement, tout affiché d'un coup.
- Changement de langue : le contenu est remplacé **sans rejouer** l'animation.

**Accessibilité**
- Conteneur : `<section aria-labelledby="about-title">` avec un vrai `<h2>` « À propos » en dehors de la fenêtre.
- Le terminal est un `<div role="group" aria-label="Présentation sous forme de terminal">`. Le curseur et les pastilles sont `aria-hidden="true"`.
- Le texte reste sélectionnable et copiable.

**Navigation par commandes (sous le terminal)**
Trois boutons au style standard (contour épais, ombre dure) : `./projets` (scroll vers Projets), `./cv` (téléchargement du CV), `./contact` (scroll vers Contact). Les coordonnées complètes restent aussi disponibles dans la section Contact.

**Chiffres sous le terminal**
3 compteurs qui montent de 0 à N à l'apparition : `8` projets · `79` tests Pest · `2` clients réels. (**À vérifier avant publication.**)

### Compétences
4 groupes : Front-end, Back-end, Outils, Notions académiques. Pas de points de niveau. Tags en pastilles à contour épais, qui remontent de 3 px au survol.

### Parcours
Frise verticale : la ligne se dessine au scroll, chaque point devient jaune quand il atteint le centre de l'écran. Fusionner formation (ESGIS, FLLAC), certification (King Soft Digital) et projets.

### Services
3 cartes seulement : Sites vitrines, Applications web full-stack, Intégration front-end. Pas de section « valeurs ». Les cartes ont des couleurs de fond différentes (crème, jaune, cobalt) pour ne pas faire « 3 cartes identiques ».

### Contact
- Titre : « Parlons de ton projet. »
- Email géant cliquable avec bouton « Copier ». Bouton WhatsApp en premier.
- Formulaire à champs épais (contour 3 px, focus jaune), bouton d'envoi avec micro-animation (avion qui part, puis ✓).
- Coordonnées complètes affichées **une seule fois**.

## 6. Animations globales

| Élément | Effet |
|---|---|
| Scroll | Lenis (inertie douce) |
| Progression | Barre de 4 px jaune avec contour noir en haut |
| Boutons | Enfoncement au hover/active (voir tokens) |
| Pilule de nav | Apparaît au scroll vers le haut, se cache vers le bas |
| Doodles | Se dessinent à l'apparition (`stroke-dashoffset`) |
| Stickers | Léger balancement continu (±2°, 4 s) |
| Changement de langue | Fondu 150 ms, remplacement, réapparition en stagger |
| Chargement | Porte qui s'ouvre sur l'avatar (800 ms max) puis le site |
| Fond | Grain très léger (4 %). **Pas de grille déformée.** |

## 7. Ton d'écriture

Phrases courtes, voix humaine, un peu d'humour, jamais de jargon creux.
- Hero : « Développeur fullstack. Je construis des applications complètes. »
- À éviter : « passionné », « motivé », « curieux de nature », « code propre et maintenable » seul. Remplace par des faits : « 50 tests Pest », « mis en ligne sur Render avec CI/CD ».
- Chaque projet : le problème, ce que j'ai fait, le résultat (ex. « Le Carré imprimait sa carte papier à chaque changement de prix. Menu numérique par QR code, mis à jour en 1 minute »).

## 8. INTERDITS

- Dégradés (surtout violet/bleu), glassmorphism, ombres floutées, effets néon.
- Police Inter, Roboto, Arial.
- Emojis comme icônes (utiliser Lucide ou des SVG dessinés).
- Trois cartes identiques en grille, hero centré « titre + sous-titre + 2 boutons ».
- Fond animé qui passe derrière le texte.
- Titres en contour (texte creux).
- Informations visibles seulement au survol.
- Plusieurs mascottes ou illustrations IA de styles différents.
- Texte sur cobalt autre que crème.
- Contenu en lorem ipsum : utiliser le vrai contenu.
- Contenu (texte, projet, image) qui dépend d'une animation ou d'un `opacity: 0` initial pour exister.
- Terminal avec hauteur fixe, texte ajouté caractère par caractère en JavaScript, ou animation qui rejoue à chaque scroll.
- Supprimer ou « oublier » des données existantes pendant une refonte.

## 9. Accessibilité et performance

- Contrastes de la section 2 respectés partout.
- Focus visible : anneau jaune 3 px avec contour noir 2 px.
- Cibles tactiles ≥ 44 px.
- `prefers-reduced-motion` : plus de tilt, de doodles animés ni de balancement.
- Images AVIF/WebP, `loading="lazy"` hors hero, LCP < 2.5 s.
- Structure sémantique (`header`, `main`, `section` avec `aria-labelledby`), navigation au clavier complète.

## 10. Robustesse du contenu (leçon de la dernière refonte)

La dernière refonte a fait disparaître les projets et le texte de l'À propos. Règles pour que ça ne se reproduise pas :

- **Le contenu est le défaut, l'animation est l'option.** Aucun élément ne démarre à `opacity: 0` ou `height: 0` dans le CSS de base. Les états cachés ne sont appliqués que par une classe ajoutée en JavaScript (`.js-armed`), et retirée par un filet de sécurité (timeout de 4 s) si l'animation ne s'est pas déclenchée.
- **Les données restent séparées de l'affichage** : `src/content/projects.ts`, `terminal.ts`, `skills.ts`, `i18n/fr.json` et `en.json`. Les composants ne contiennent pas de texte en dur.
- **Une clé de traduction manquante ne doit jamais afficher du vide** : afficher le texte FR par défaut et logger un avertissement en développement.
- **Les listes vides sont une erreur visible en dev** : si `projects.length === 0`, afficher un message d'erreur en développement et faire échouer le test.
- Test automatisé minimal (Playwright) : la page se charge, 8 projets sont présents dans le DOM, le texte du terminal est présent, en FR et en EN, **avec les animations désactivées** (`prefers-reduced-motion: reduce` et JavaScript d'animation coupé).

## 11. Étapes de réalisation (un prompt par étape)

**Règle de travail** : une seule étape à la fois. À la fin de chaque étape : lancer le site, prendre des captures mobile (390 px) et desktop (1440 px), les comparer à ce fichier, passer la checklist de non-régression (section 12), lister ce qui fait « générique » ou « template », corriger, puis **s'arrêter et attendre validation**.

### Étape 1 — Fondations
```
Lis DESIGN.md en entier. Étape 1 uniquement : tokens CSS (couleurs, contours, ombres, espacements), import des 3 polices, styles de base (boutons avec effet d'enfoncement, tags, cartes à contour épais), grain léger en fond. Ne touche à aucune section. Crée une page de test avec tous les composants. Fais des captures, compare au DESIGN.md, liste ce qui paraît générique, corrige, puis arrête-toi.
```

### Étape 2 — Hero + loader + navigation
```
Étape 2 uniquement : hero avec storyboard de 3 cases, badge disponibilité, titre avec mot surligné en jaune, boutons, séquence d'animation d'entrée du DESIGN.md. Ajoute la nav en pilule flottante et le menu plein écran mobile. Utilise des cases placeholder (rectangles avec texte) pour les illustrations, je fournirai les images. Avant de coder, consulte https://www.peppals.site/ avec Playwright (section 13) pour observer la bannière, les cases, la nav en pilule et le menu plein écran, et adapte-les à notre palette. Captures mobile et desktop, auto-critique, correction, stop.
```

### Étape 3 — Projets
```
Étape 3 uniquement. Fais d'abord l'inventaire des 8 projets existants dans le code (titres, descriptions FR/EN, tags, liens, captures) et migre-les, sans rien réécrire ni oublier.

Puis construis la section Projets selon DESIGN.md section 5 (« Projets : disposition en 3 niveaux ») : 2 clients réels en grand format, EventHub et DevBlog en format moyen, 4 autres projets en format compact. Cadre de navigateur, badge « Client réel », tilt 3D desktop uniquement, révélation clip-path, parallaxe interne, liens au style unifié. Les captures doivent être visibles sans survol, y compris sur mobile.

Consulte https://www.peppals.site/ avec Playwright (voir section 13) pour t'inspirer du style des cartes, boutons et ombres, sans copier ses couleurs ni ses illustrations. Captures mobile et desktop, checklist de non-régression, auto-critique, correction, stop.
```

### Étape 4 — À propos (terminal), compétences, parcours
```
Étape 4 uniquement. Avant d'écrire du code : fais l'inventaire des données existantes (textes de l'À propos, compétences, parcours, traductions FR/EN) et dis-moi où elles sont. Ne les réécris pas, migre-les.

Puis : section À propos avec le terminal décrit dans DESIGN.md section 5 (« À propos : le terminal »), fichier de contenu src/content/terminal.ts en FR et EN, frappe en CSS pure avec clip-path et steps(), tout le texte présent dans le DOM dès le départ, filet de sécurité de 4 s, bouton « Passer », support de prefers-reduced-motion, hauteur automatique, boutons ./projets ./cv ./contact, 3 compteurs animés. Ensuite compétences en 4 groupes sans niveaux, frise de parcours qui se dessine au scroll, bords de section irréguliers et marquee unique.

Preuve exigée : captures de la section À propos avec les animations DÉSACTIVÉES (le texte doit être visible), puis avec animations, en FR et EN, à 390 px et 1440 px. Auto-critique, correction, stop.
```

### Étape 5 — Services et contact
```
Étape 5 uniquement : 3 cartes de services de couleurs différentes, section contact avec email géant + bouton copier, bouton WhatsApp, formulaire stylé avec micro-animation d'envoi, footer. Coordonnées complètes affichées une seule fois. Captures, auto-critique, correction, stop.
```

### Étape 6 — Doodles et personnalité
```
Étape 6 uniquement : consulte les doodles de https://www.peppals.site/ (section 13) pour leur trait et leur placement, puis dessine notre propre bibliothèque de doodles SVG (zigzag, étincelle, tirets d'énergie, spirale, soulignement ondulé, flèche) et place-les avec parcimonie : un ou deux par section. Anime-les avec stroke-dashoffset. Ajoute les stickers qui se balancent et le loader « porte qui s'ouvre ». Captures, auto-critique, correction, stop.
```

### Étape 7 — Polish final
```
Étape 7 uniquement : Lenis, barre de progression, transition de langue, prefers-reduced-motion, audit accessibilité (contrastes, focus, clavier), test Playwright de non-régression (projets, terminal, FR/EN, animations coupées), performance (Lighthouse mobile), tests à 360, 390, 768, 1024, 1440 px. Liste tout ce qui reste générique ou cassé, corrige, produis un rapport.
```

---

## 12. Checklist de non-régression (à passer à la fin de chaque étape)

À fournir en réponse, case par case, avec preuve (capture ou sortie de test) :

- [ ] Les 8 projets s'affichent, avec capture, description, tags et liens (site / GitHub quand ils existent).
- [ ] Le texte complet du terminal s'affiche, y compris avec les animations désactivées.
- [ ] Toutes les sections de la structure (section 4) sont présentes.
- [ ] FR et EN : aucun texte vide, aucune clé de traduction affichée telle quelle.
- [ ] Aucune erreur dans la console du navigateur.
- [ ] Mobile 390 px : pas de scroll horizontal, texte ≥ 16 px (≥ 14 px pour le mono), cibles tactiles ≥ 44 px.
- [ ] Contrastes conformes à la section 2 (texte crème sur cobalt, noir sur jaune et crème).
- [ ] `prefers-reduced-motion` respecté.
- [ ] Aucun élément des INTERDITS (section 8).
- [ ] Liste honnête de ce qui fait encore « générique » ou « template » et de ce qui n'a pas été fait.

---

## 13. Site de référence : PEP PALS

**URL : https://www.peppals.site/**

C'est la référence de **manière de faire** (style BD, contours épais, ombres dures, personnalité), pas de contenu. Le site est une marque de sauces piquantes, pas un portfolio : on en retire des principes, pas une copie.

### Comment le consulter
Le site est rendu en JavaScript : une simple requête HTTP ne renvoie presque rien. Utilise un navigateur headless (Playwright) :
```
1. Ouvre https://www.peppals.site/ en 390×844 (mobile) puis 1440×900 (desktop).
2. Attends le chargement complet (networkidle).
3. Fais défiler la page lentement par pas de 400 px pour déclencher les animations d'apparition.
4. Capture chaque écran, puis la page entière.
5. Teste aussi : ouverture du menu (plein écran), survol des boutons, retour en haut.
6. Note les polices, tailles, contours, ombres et espacements via les styles calculés.
```

### Ce qu'on retient
- **Hero narratif** : une bannière de titre massif puis 3 cases de BD qui racontent une mini-histoire (« Same old dinner? » → « Enter the pals. » → « That's more like it. »). → Notre storyboard en 3 cases.
- **Cartes à contour noir épais et ombre dure décalée**, bouton noir pleine largeur avec flèche. → Nos composants de base.
- **Nav flottante en pilule** à contour épais, qui apparaît au scroll ; **menu plein écran** coloré avec d'énormes liens et le personnage en bas.
- **Stickers** : personnages détourés avec contour blanc et ombre portée.
- **Doodles dessinés à la main** autour des labels et titres : zigzag, étincelles, spirale, tirets d'énergie, soulignement ondulé.
- **Transitions de section en papier déchiré** et alternance de grands aplats de couleur.
- **Rythme typographique** : titres massifs en majuscules, petits labels, texte court avec de la voix.
- **Entrée en scène** : un personnage ouvre une porte au chargement. → Notre loader.

### Ce qu'on ne reprend pas
- Orange, rouge et vert : notre base est cobalt + crème + noir + jaune.
- Piments, bouteilles et toute illustration : nous avons notre propre avatar.
- Polices, textes et slogans.
- Le ton « marque grand public » : le nôtre reste celui d'un dev qui prouve son travail.

### Quand s'y référer
- Étape 2 (hero, nav, menu) : proportions de la bannière, cases, pilule de nav, menu plein écran.
- Étape 3 (projets) : style des cartes, boutons, ombres.
- Étape 6 (doodles) : forme, épaisseur de trait et placement des doodles.
- Si une décision de style est ambiguë : regarder comment PEP PALS la résout, puis l'adapter à notre palette.

*(Tu peux ajouter ici d'autres références, idéalement 1 ou 2 portfolios de dev que tu admires, avec une phrase sur ce que tu aimes dedans.)*

---

## Contenu réel à utiliser

- Nom affiché partout : **Adéliyi Ariori** (nom complet seulement dans le footer légal).
- Titre : Développeur fullstack junior, React / Laravel / API REST. Basé à Cotonou, Bénin.
- Études : Licence Architecture logicielle (ESGIS, en cours) ; Licence Anglais (FLLAC, 3e année).
- Certification : Développement Web, King Soft Digital, juin–sept. 2025, mention Très bien.
- Contact : adariori3@gmail.com · +229 01 61 87 32 98 · github.com/adariori · linkedin.com/in/adeliyi-ariori (**vérifier les liens**).
