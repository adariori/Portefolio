export const PROFILE = {
  firstName: "Adéliyi O. M.",
  lastName: "ARIORI OLOROUNKO",
  title: {
    fr: "Développeur Fullstack Junior",
    en: "Junior Full-Stack Developer",
  },
  about: {
    fr: "Développeur fullstack basé à Cotonou, Bénin.\nJe conçois des applications web complètes : interfaces modernes, back-end solide et bases de données relationnelles, avec API REST sécurisées, tests automatisés et déploiement continu.\n\nProjets : sites vitrines, back-offices, menus numériques, apps de gestion, tous documentés sur GitHub, la plupart en ligne.\n\nObjectif : devenir ingénieur logiciel spécialisé en IA appliquée. Étudiant en licence Architecture logicielle à ESGIS, disponible pour un stage, une alternance, un poste junior ou une mission freelance (à distance ou sur place).",
    en: "Full-stack developer based in Cotonou, Benin.\nI build complete web applications: modern interfaces, solid back-end and relational databases, with secured REST APIs, automated tests and continuous deployment.\n\nProjects: showcase sites, admin back-offices, digital menus, management apps, all documented on GitHub, most of them live.\n\nGoal: become a software engineer specialized in applied AI. Software Architecture student at ESGIS, available for an internship, a work-study program, a junior role or freelance work (remote or on-site).",
  },
  contact: {
    phone: "+229 01 61 87 32 98",
    email: "adariori3@gmail.com",
    github: "adariori",
    linkedin: "adeliyi-ariori",
    footerEmail: "adariori3@gmail.com",
  },
  /** CV files served from /public, one per language — see cv/cv.html and cv/cv.en.html. */
  cvUrl: {
    fr: "/cv-fr.pdf",
    en: "/cv-en.pdf",
  },
  /** Drives the footer status pill: pulsing green "Disponible" vs. static grey "Indisponible". */
  available: true
};

export const values = [
  {
    title: "Qualité du code",
    titleEn: "Code quality",
    description:
      "Je m'efforce d'écrire un code propre, lisible et maintenable, en suivant les bonnes pratiques du développement web.",
    descriptionEn:
      "I strive to write clean, readable and maintainable code, following web development best practices.",
  },
  {
    title: "Apprentissage continu",
    titleEn: "Continuous learning",
    description:
      "Le développement web évolue vite — je reste curieux et je monte régulièrement en compétences sur de nouvelles technos.",
    descriptionEn:
      "Web development moves fast — I stay curious and regularly level up on new technologies.",
  },
  {
    title: "Fiabilité",
    titleEn: "Reliability",
    description:
      "Je tiens mes engagements et je communique clairement sur l'avancement de chaque projet, du cahier des charges à la livraison.",
    descriptionEn:
      "I keep my commitments and communicate clearly about progress on every project, from the brief to delivery.",
  },
];

export type SkillLevel = "beginner" | "intermediate" | "advanced";

// Qualitative levels aligned on dev-portfolio (no invented percentages).
export const skillLevels: Record<SkillLevel, { label: { fr: string; en: string }; width: number; steps: number }> = {
  beginner: { label: { fr: "Débutant", en: "Beginner" }, width: 35, steps: 1 },
  intermediate: { label: { fr: "Intermédiaire", en: "Intermediate" }, width: 65, steps: 2 },
  advanced: { label: { fr: "Confirmé", en: "Advanced" }, width: 90, steps: 3 },
};

export type Skill = { name: string; level: SkillLevel };

export const skills: Record<"frontend" | "backend" | "outils" | "langages", { core: Skill[]; also: Skill[] }> = {
  frontend: {
    core: [
      { name: "React", level: "intermediate" },
      { name: "JavaScript", level: "intermediate" },
      { name: "HTML", level: "advanced" },
      { name: "CSS", level: "advanced" },
      { name: "Tailwind CSS", level: "intermediate" },
    ],
    also: [{ name: "Bootstrap", level: "beginner" }],
  },
  backend: {
    core: [
      { name: "Laravel", level: "intermediate" },
      { name: "PHP", level: "advanced" },
      { name: "API REST", level: "intermediate" },
      { name: "MySQL", level: "intermediate" },
      { name: "PostgreSQL", level: "intermediate" },
    ],
    also: [{ name: "Authentification & autorisations", level: "intermediate" }],
  },
  outils: {
    core: [
      { name: "Git", level: "advanced" },
      { name: "GitHub", level: "advanced" },
      { name: "Tests automatisés (Pest)", level: "intermediate" },
      { name: "Docker", level: "beginner" },
    ],
    also: [
      { name: "CI/CD (GitHub Actions)", level: "beginner" },
      { name: "Linux", level: "advanced" },
      { name: "Déploiement (Render, Vercel)", level: "intermediate" },
      { name: "VS Code", level: "advanced" },
    ],
  },
  langages: {
    core: [
      { name: "SQL", level: "intermediate" },
      { name: "Shell", level: "intermediate" },
      { name: "Python", level: "beginner" },
      { name: "Java", level: "beginner" },
      { name: "C / C++", level: "beginner" },
    ],
    also: [],
  },
};

export type Project = {
  id: number;
  title: string;
  titleEn?: string;
  tags: string[];
  image: string;
  description: string;
  descriptionEn?: string;
  long: string;
  longEn?: string;
  stack: string[];
  demoUrl?: string;
  repoUrl: string;
  stats: { label: string; labelEn?: string; value: string; valueEn?: string }[];
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Braise Marine",
    tags: ["PHP", "MySQL", "PDO", "Tailwind CSS", "JavaScript"],
    image: "/images/braise.webp",
    description: "Le projet qui m'a valu ma certification en développement web (PHP/MySQL/JavaScript) : une application complète avec API backend et interface front-end — menu en ligne, commandes livraison/retrait, réservations de table et back-office de gestion pour un restaurant de grillades.",
    descriptionEn: "The project that earned me my web development certification (PHP/MySQL/JavaScript): a complete application with a back-end API and front-end interface — online menu, delivery/pickup orders, table reservations and a management back-office for a grill restaurant.",
    long: "Projet de certification en développement web (Centre de Formation King Soft Digital, 2025). J'ai conçu et développé l'application de bout en bout pour un restaurant de grillades : menu en ligne, commandes en livraison ou à retrait, réservations de table et back-office de gestion. Front-end en HTML, Tailwind CSS et JavaScript ; back-end PHP/MySQL avec PDO et API REST. Certification obtenue en septembre 2025.",
    longEn: "Web development certification project (King Soft Digital Training Centre, 2025). I designed and built the application end to end for a grill restaurant: online menu, delivery or pickup orders, table reservations and a management back-office. Front-end in HTML, Tailwind CSS and JavaScript; back-end in PHP/MySQL with PDO and a REST API. Certification obtained in September 2025.",
    stack: ["PHP", "MySQL", "PDO", "Tailwind CSS", "JavaScript"],
    demoUrl: "https://braise-marine-8ic7.vercel.app/frontend/includes/index.php",
    repoUrl: "https://github.com/adariori/braise_marine",
    stats: [
      { label: "Type", value: "Application web", valueEn: "Web application" },
      { label: "Backend", value: "PHP / MySQL" },
      { label: "Certification", value: "2025" },
    ],
  },
  {
    id: 2,
    title: "Portfolio",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: "/images/portefolio.webp",
    description: "Ce portfolio lui-même : un site bilingue FR/EN avec un système de traduction fait maison, des animations d'apparition au scroll, et une attention particulière portée à l'accessibilité (contraste, navigation clavier) et au référencement (SEO, données structurées).",
    descriptionEn: "This portfolio itself: a bilingual FR/EN site with a custom translation system, scroll-reveal animations, and particular attention to accessibility (contrast, keyboard navigation) and SEO (metadata, structured data).",
    long: "Mon portfolio développeur : site bilingue FR/EN avec un système de traduction fait maison, animations d'apparition au scroll et une attention particulière portée à l'accessibilité (contraste, navigation clavier) et au référencement (métadonnées, données structurées). Développé avec React, TypeScript, Vite et Tailwind CSS, puis déployé sur Vercel.",
    longEn: "My developer portfolio: a bilingual FR/EN site with a custom translation system, scroll-reveal animations and particular attention to accessibility (contrast, keyboard navigation) and SEO (metadata, structured data). Built with React, TypeScript, Vite and Tailwind CSS, then deployed on Vercel.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    demoUrl: "https://portefolio-nine-iota.vercel.app/",
    repoUrl: "https://github.com/adariori/Portefolio",
    stats: [
      { label: "Langues", labelEn: "Languages", value: "FR / EN" },
      { label: "Stack", value: "React / TS" },
      { label: "SEO", value: "Structured data" },
    ],
  },
  {
    id: 3,
    title: "Le Carré Bar & Lounge",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion"],
    image: "/images/carre.webp",
    description: "Le Carré devait réimprimer sa carte papier à chaque changement de prix ou de plat. J'ai créé un menu numérique accessible par QR code, avec commande directe sur WhatsApp — plus de carte à réimprimer, une mise à jour en quelques clics. J'assure encore aujourd'hui le suivi et les mises à jour du site.",
    descriptionEn: "Le Carré had to reprint its paper menu every time a price or dish changed. I built a digital menu accessible via QR code, with direct ordering on WhatsApp — no more reprints, updates in a few clicks. I still handle the site's maintenance and updates today.",
    long: "Site vitrine et menu numérique pour un bar-lounge à Cotonou. Le Carré devait réimprimer sa carte papier à chaque changement de prix ou de plat : j'ai créé un menu accessible par QR code avec commande directe sur WhatsApp, mis à jour en quelques clics. J'assure toujours le suivi technique et les mises à jour du site après la livraison.",
    longEn: "Showcase site and digital menu for a bar-lounge in Cotonou. Le Carré had to reprint its paper menu every time a price or dish changed: I created a QR-code menu with direct ordering on WhatsApp, updated in a few clicks. I still handle technical maintenance and site updates after delivery.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion"],
    demoUrl: "https://mlk-229.vercel.app/",
    repoUrl: "https://github.com/adariori/Mlk-229-bar-lounge",
    stats: [
      { label: "Type", value: "Menu QR", valueEn: "QR menu" },
      { label: "Commande", labelEn: "Ordering", value: "WhatsApp" },
      { label: "Suivi", labelEn: "Maintenance", value: "Actif", valueEn: "Active" },
    ],
  },
  {
    id: 4,
    title: "Fighting Spirit Karate Club",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    image: "/images/fighting-spirit.webp",
    description: "Ce dojo de Karaté Shotokan à Cotonou n'avait aucune présence en ligne pour informer les nouveaux pratiquants. J'ai conçu un site vitrine clair, présentant le sensei, les cours, les tarifs et les valeurs du club, pour lever les questions avant même le premier contact. Je continue d'en assurer le suivi technique.",
    descriptionEn: "This Shotokan karate dojo in Cotonou had no online presence to inform new practitioners. I designed a clear showcase site presenting the sensei, classes, prices and the club's values, answering questions before the first contact. I continue to handle its technical maintenance.",
    long: "Site vitrine pour un club de karaté Shotokan à Cotonou qui n'avait aucune présence en ligne. J'ai conçu une présentation claire du sensei, des cours, des tarifs et des valeurs du club pour répondre aux questions des nouveaux pratiquants avant le premier contact. J'assure toujours le suivi technique du site.",
    longEn: "Showcase site for a Shotokan karate club in Cotonou that had no online presence. I designed a clear presentation of the sensei, classes, prices and the club's values to answer new practitioners' questions before the first contact. I still handle the site's technical maintenance.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://karatesite.vercel.app/",
    repoUrl: "https://github.com/adariori/Fighting-Spirit-Karate-Club",
    stats: [
      { label: "Type", value: "Site vitrine", valueEn: "Showcase site" },
      { label: "Club", value: "Karaté Shotokan", valueEn: "Shotokan karate" },
      { label: "Suivi", labelEn: "Maintenance", value: "Actif", valueEn: "Active" },
    ],
  },
  {
    id: 5,
    title: "EventHub",
    tags: ["Laravel", "PHP", "Tailwind CSS", "Sanctum", "Pest"],
    image: "/images/eventhub.webp",
    description: "Plateforme de gestion et de découverte d'événements : comptes utilisateurs, CRUD d'événements avec catégories et image de couverture, inscriptions, commentaires et API JSON sécurisée par token. Autorisations par Policies, validation par Form Requests et 50 tests Pest.",
    descriptionEn: "Event management and discovery platform: user accounts, event CRUD with categories and cover image, registrations, comments and a token-secured JSON API. Authorisation via Policies, validation via Form Requests and 50 Pest tests.",
    long: "Plateforme full-stack de gestion et de découverte d'événements développée avec Laravel : comptes utilisateurs, CRUD d'événements avec catégories et image de couverture, inscriptions, commentaires et API JSON sécurisée par token Sanctum. Les autorisations sont gérées par Policies, la validation par Form Requests et l'ensemble est couvert par 50 tests Pest.",
    longEn: "Full-stack event management and discovery platform built with Laravel: user accounts, event CRUD with categories and cover image, registrations, comments and a JSON API secured with Sanctum tokens. Authorisation is handled by Policies, validation by Form Requests, and the whole project is covered by 50 Pest tests.",
    stack: ["Laravel", "PHP", "Tailwind CSS", "Sanctum", "Pest"],
    repoUrl: "https://github.com/adariori/EventHub",
    stats: [
      { label: "API", value: "REST" },
      { label: "Tests", value: "50 Pest" },
      { label: "Auth", value: "Sanctum" },
    ],
  },
  {
    id: 6,
    title: "DevBlog",
    tags: ["Laravel", "PHP", "Docker", "GitHub Actions", "Pest"],
    image: "/images/devblog.webp",
    description: "Projet réalisé au fil d'une formation, du CRUD de base jusqu'à la mise en production : articles avec image de couverture, catégories et tags, commentaires modérés, API REST sécurisée par jetons Sanctum, 29 tests Pest et déploiement continu (Docker + GitHub Actions) sur Render.",
    descriptionEn: "Project built throughout a training course, from basic CRUD to production: articles with cover images, categories and tags, moderated comments, a REST API secured with Sanctum tokens, 29 Pest tests and continuous deployment (Docker + GitHub Actions) on Render.",
    long: "Projet de formation Laravel mené du CRUD de base jusqu'à la mise en production : articles avec image de couverture, catégories et tags, commentaires modérés et API REST sécurisée par jetons Sanctum. Le projet comporte 29 tests Pest et un déploiement continu avec Docker et GitHub Actions sur Render.",
    longEn: "Laravel training project taken from basic CRUD to production: articles with cover images, categories and tags, moderated comments and a REST API secured with Sanctum tokens. The project includes 29 Pest tests and continuous deployment with Docker and GitHub Actions on Render.",
    stack: ["Laravel", "PHP", "Docker", "GitHub Actions", "Pest"],
    repoUrl: "https://github.com/adariori/DevBlog",
    stats: [
      { label: "API", value: "REST" },
      { label: "Tests", value: "29 Pest" },
      { label: "Déploiement", labelEn: "Deployment", value: "Docker + CI" },
    ],
  },
  {
    id: 7,
    title: "TechStock",
    tags: ["Laravel", "PHP", "Blade", "Tailwind CSS", "Vite"],
    image: "/images/techstock.webp",
    description: "Projet réalisé dans le cadre de ma formation pour pratiquer la modélisation de données avec Laravel : CRUD complet, relations entre modèles, et suivi d'un parc informatique (appareils, salles, catégories, historique de maintenance).",
    descriptionEn: "Training project to practise data modelling with Laravel: full CRUD, model relationships, and tracking of an IT fleet (devices, rooms, categories, maintenance history).",
    long: "Projet de formation Laravel axé sur la modélisation de données : relations entre modèles et CRUD complet pour gérer un parc informatique — appareils, salles, catégories et historique de maintenance. Front-end en Blade et Tailwind CSS, back-end Laravel.",
    longEn: "Laravel training project focused on data modelling: model relationships and full CRUD to manage an IT fleet — devices, rooms, categories and maintenance history. Front-end in Blade and Tailwind CSS, back-end in Laravel.",
    stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "Vite"],
    demoUrl: "https://techstock-three.vercel.app/devices",
    repoUrl: "https://github.com/adariori/Techstock",
    stats: [
      { label: "Type", value: "CRUD" },
      { label: "Framework", value: "Laravel" },
      { label: "Domaine", labelEn: "Domain", value: "Parc IT", valueEn: "IT fleet" },
    ],
  },
  {
    id: 8,
    title: "Technop",
    tags: ["Laravel", "PHP", "Tailwind CSS", "Vite", "Pest"],
    image: "/images/technop.webp",
    description: "Projet réalisé dans le cadre de ma formation pour m'exercer à Laravel 12 : structuration d'un site vitrine complet avec pages de services, présentation d'équipe et formulaire de contact.",
    descriptionEn: "Training project to practise Laravel 12: building a complete showcase site with service pages, team presentation and contact form.",
    long: "Projet de formation Laravel 12 : conception et développement d'un site vitrine complet avec pages de services, présentation de l'équipe et formulaire de contact. Intégration Tailwind CSS et assets compilés avec Vite, avec des tests Pest.",
    longEn: "Laravel 12 training project: design and development of a complete showcase site with service pages, team presentation and contact form. Tailwind CSS integration and assets compiled with Vite, with Pest tests.",
    stack: ["Laravel", "PHP", "Tailwind CSS", "Vite", "Pest"],
    demoUrl: "https://technop.onrender.com/accueil",
    repoUrl: "https://github.com/adariori/Technop",
    stats: [
      { label: "Type", value: "Site vitrine", valueEn: "Showcase site" },
      { label: "Framework", value: "Laravel 12" },
      { label: "Tests", value: "Pest" },
    ],
  },
];

export const certification = {
  name: "Développement Web",
  nameEn: "Web Development",
  issuer: "Centre de Formation King Soft Digital",
  period: "Juin - Sept. 2025",
  periodEn: "June - Sept. 2025",
  mention: "Très bien",
  mentionEn: "High honours",
  skills: ["HTML5", "CSS", "JavaScript", "PHP", "MySQL"],
};

export const languages = [
  { name: "Français", nameEn: "French", level: "Langue maternelle", levelEn: "Native language" },
  {
    name: "Anglais",
    nameEn: "English",
    level: "Niveau avancé — licence d'anglais en cours (FLLAC)",
    levelEn: "Advanced level — English degree in progress (FLLAC)",
  },
];

export const journey = [
  {
    period: "2024 - Présent",
    kind: "Expérience",
    kindEn: "Experience",
    role: "Développeur web, projets personnels et de formation",
    roleEn: "Web developer, personal and training projects",
    company: "Cotonou, Bénin",
    companyEn: "Cotonou, Benin",
    desc: "Conception de sites et d'applications web (React, Laravel, PHP/MySQL, PostgreSQL), du développement au déploiement (Render, Vercel).\nPratiques professionnelles : API REST sécurisées, tests automatisés (Pest), CI/CD avec GitHub Actions, Docker.",
    descEn: "Design and development of websites and web applications (React, Laravel, PHP/MySQL, PostgreSQL), from development to deployment (Render, Vercel).\nProfessional practices: secured REST APIs, automated tests (Pest), CI/CD with GitHub Actions, Docker.",
    tags: ["React", "Laravel", "PHP/MySQL", "PostgreSQL", "Docker"],
    current: true,
  },
  {
    period: "2025 - 2026",
    kind: "Formation",
    kindEn: "Education",
    role: "Licence en informatique, option Architecture logicielle (AL)",
    roleEn: "Bachelor's degree in Computer Science, Software Architecture track (AL)",
    company: "ESGIS — en cours",
    companyEn: "ESGIS — in progress",
    desc: "Licence en informatique, option Architecture logicielle (AL) — en cours à ESGIS. Projets de modélisation de données, développement full-stack et déploiement continu.",
    descEn: "Bachelor's in Computer Science, Software Architecture track (AL) — in progress at ESGIS. Data modelling projects, full-stack development and continuous deployment.",
    tags: ["Architecture logicielle", "Développement full-stack", "Déploiement continu"],
    tagsEn: ["Software architecture", "Full-stack development", "Continuous deployment"],
    current: false,
  },
  {
    period: "2025 - 2026",
    kind: "Formation",
    kindEn: "Education",
    role: "Licence en anglais",
    roleEn: "Bachelor's degree in English",
    company: "FLLAC — en cours, 3e année",
    companyEn: "FLLAC — in progress, 3rd year",
    desc: "Licence en anglais — 3e année en cours à FLLAC. Approfondissement des compétences linguistiques et communicationnelles.",
    descEn: "Bachelor's in English — 3rd year in progress at FLLAC. Deepening language and communication skills.",
    tags: ["Anglais", "Communication"],
    tagsEn: ["English", "Communication"],
    current: false,
  },
];

export const services = [
  {
    n: "01",
    title: "Sites vitrines",
    titleEn: "Showcase websites",
    kind: "Site vitrine",
    kindEn: "Showcase site",
    desc: "Création de sites vitrines modernes et responsives pour présenter une activité ou un projet en ligne.",
    descEn: "Modern, responsive showcase websites to present a business or a project online.",
    features: ["Présentation claire de l'activité", "Interface responsive", "Déploiement et mise en ligne", "Code documenté sur GitHub"],
    featuresEn: ["Clear presentation of the business", "Responsive interface", "Deployment and go-live", "Code documented on GitHub"],
  },
  {
    n: "02",
    title: "Applications web full-stack",
    titleEn: "Full-stack web applications",
    kind: "Full-stack",
    kindEn: "Full-stack",
    desc: "Développement d'applications web complètes : back-office d'administration, base de données, gestion CRUD, API REST sécurisée et tests automatisés, jusqu'à la mise en ligne.",
    descEn: "Complete web applications: admin back-office, database, CRUD management, secured REST API and automated tests, all the way to deployment.",
    features: ["Back-office & CRUD", "API REST sécurisée", "Authentification & rôles", "Tests automatisés"],
    featuresEn: ["Back-office & CRUD", "Secured REST API", "Authentication & roles", "Automated tests"],
  },
  {
    n: "03",
    title: "Intégration front-end",
    titleEn: "Front-end integration",
    kind: "Front-end",
    kindEn: "Front-end",
    desc: "Intégration d'interfaces fidèles aux maquettes, propres, responsives et performantes.",
    descEn: "Integration of interfaces faithful to the designs — clean, responsive and fast.",
    features: ["Intégration fidèle aux maquettes", "Interface responsive", "Mobile-first", "Intégration d'API"],
    featuresEn: ["Faithful to the designs", "Responsive interface", "Mobile-first", "API integration"],
  },
];
