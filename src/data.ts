import { Skill, Experience, Education, Project, Certification, Value, Service } from './types';

export const PROFILE = {
  displayName: "Adéliyi Ariori",
  legalName: "ARIORI OLOROUNKO Adéliyi Odjouola Moshood",
  firstName: "Adéliyi",
  lastName: "Ariori",
  title: {
    fr: "Développeur Fullstack Junior · React / Laravel · API REST",
    en: "Junior Full-Stack Developer · React / Laravel · REST API",
  },
  about: {
    fr: "Développeur fullstack basé à Cotonou, Bénin.\nJe conçois des applications web complètes : front React, back Laravel/PHP, bases MySQL et PostgreSQL, avec API REST sécurisées, tests automatisés et déploiement continu.\n\nProjets : sites vitrines, back-offices, menus numériques, apps de gestion, tous documentés sur GitHub, la plupart en ligne.\n\nÉtudiant en licence Architecture logicielle à ESGIS, disponible pour un stage, une alternance, un poste junior ou une mission freelance (à distance ou sur place).",
    en: "Full-stack developer based in Cotonou, Benin.\nI build complete web applications: React front-end, Laravel/PHP back-end, MySQL and PostgreSQL databases, with secured REST APIs, automated tests and continuous deployment.\n\nProjects: showcase sites, admin back-offices, digital menus, management apps, all documented on GitHub, most of them live.\n\nSoftware Architecture student at ESGIS, available for an internship, a work-study program, a junior role or freelance work (remote or on-site).",
  },
  contact: {
    phone: "+229 01 61 87 32 98",
    email: "adariori3@gmail.com",
    github: "adariori",
    linkedin: "adeliyi-ariori",
    footerEmail: "adariori3@gmail.com"
  },
  /** CV files served from /public, one per language — see cv/cv.html and cv/cv.en.html. */
  cvUrl: {
    fr: "/cv-fr.pdf",
    en: "/cv-en.pdf",
  },
  /** Drives the footer status pill: pulsing green "Disponible" vs. static grey "Indisponible". */
  available: true
};

export const PROJECTS: Project[] = [
  {
    name: "Le Carré Bar & Lounge",
    tier: 1,
    order: 1,
    description: {
      fr: "Le Carré devait réimprimer sa carte papier à chaque changement de prix ou de plat. J'ai créé un menu numérique accessible par QR code, avec commande directe sur WhatsApp — plus de carte à réimprimer, une mise à jour en quelques clics. J'assure encore aujourd'hui le suivi et les mises à jour du site.",
      en: "Le Carré had to reprint its paper menu every time a price or dish changed. I built a QR-code digital menu with direct WhatsApp ordering — no more reprinting, updates take minutes. I still handle ongoing updates and support for the site today.",
    },
    image: "/carré.webp",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion"],
    demoUrl: "https://mlk-229.vercel.app/",
    repoUrl: "https://github.com/adariori/Mlk-229-bar-lounge",
    realClient: true
  },
  {
    name: "Fighting Spirit Karate Club",
    tier: 1,
    order: 2,
    description: {
      fr: "Ce dojo de Karaté Shotokan à Cotonou n'avait aucune présence en ligne pour informer les nouveaux pratiquants. J'ai conçu un site vitrine clair, présentant le sensei, les cours, les tarifs et les valeurs du club, pour lever les questions avant même le premier contact. Je continue d'en assurer le suivi technique.",
      en: "This Shotokan Karate dojo in Cotonou had no online presence to inform prospective members. I designed a clear showcase site presenting the sensei, classes, rates and values, answering common questions before the first contact. I continue to handle its technical upkeep.",
    },
    image: "/fighting-spirit.webp",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://karatesite.vercel.app/",
    repoUrl: "https://github.com/adariori/Fighting-Spirit-Karate-Club",
    realClient: true
  },
  {
    name: "EventHub",
    tier: 2,
    order: 3,
    proof: ["50 tests Pest", "API Sanctum"],
    description: {
      fr: "Plateforme de gestion et de découverte d'événements : comptes utilisateurs, CRUD d'événements avec catégories et image de couverture, inscriptions, commentaires et API JSON sécurisée par token. Autorisations par Policies, validation par Form Requests et 50 tests Pest.",
      en: "An event management and discovery platform: user accounts, event CRUD with categories and cover images, registrations, comments and a token-secured JSON API. Policy-based authorization, Form Request validation and 50 Pest tests.",
    },
    image: "/eventhub.webp",
    tags: ["Laravel", "PHP", "Tailwind CSS", "Sanctum", "Pest"],
    repoUrl: "https://github.com/adariori/EventHub"
  },
  {
    name: "DevBlog",
    tier: 2,
    order: 4,
    proof: ["29 tests Pest", "CI/CD", "Docker"],
    description: {
      fr: "Projet réalisé au fil d'une formation, du CRUD de base jusqu'à la mise en production : articles avec image de couverture, catégories et tags, commentaires modérés, API REST sécurisée par jetons Sanctum, 29 tests Pest et déploiement continu (Docker + GitHub Actions) sur Render.",
      en: "A project built throughout a training course, from basic CRUD to production: articles with cover images, categories and tags, moderated comments, a Sanctum token-secured REST API, 29 Pest tests and continuous deployment (Docker + GitHub Actions) on Render.",
    },
    image: "/devblog.webp",
    tags: ["Laravel", "PHP", "Docker", "GitHub Actions", "Pest"],
    repoUrl: "https://github.com/adariori/DevBlog"
  },
  {
    name: "Braise Marine",
    tier: 3,
    order: 5,
    description: {
      fr: "Le projet qui m'a valu ma certification en développement web (PHP/MySQL/JavaScript) : une application complète avec API backend et interface front-end — menu en ligne, commandes livraison/retrait, réservations de table et back-office de gestion pour un restaurant de grillades.",
      en: "The project behind my PHP/MySQL/JavaScript web development certification: a complete application with a backend API and front-end interface — online menu, delivery/pickup orders, table reservations and an admin back-office for a grill restaurant.",
    },
    image: "/braise.webp",
    tags: ["PHP", "MySQL", "PDO", "Tailwind CSS", "JavaScript"],
    demoUrl: "https://braise-marine-8ic7.vercel.app/frontend/includes/index.php",
    repoUrl: "https://github.com/adariori/braise_marine"
  },
  {
    name: "Portfolio",
    tier: 3,
    order: 6,
    description: {
      fr: "Ce portfolio lui-même : un site bilingue FR/EN avec un système de traduction fait maison, des animations Framer Motion élaborées, et une attention particulière portée à l'accessibilité (contraste, navigation clavier) et au référencement (SEO, données structurées).",
      en: "This very portfolio: a bilingual FR/EN site with a hand-built translation system, elaborate Framer Motion animations, and close attention to accessibility (contrast, keyboard navigation) and SEO (structured data).",
    },
    image: "/portefolio.webp",
    demoUrl: "https://portefolio-nine-iota.vercel.app/",
    tags: ["React", "TypeScript", "Tailwind CSS", "Motion", "Vite"],
    repoUrl: "https://github.com/adariori/Portefolio"
  },
  {
    name: "TechStock",
    tier: 3,
    order: 7,
    description: {
      fr: "Projet réalisé dans le cadre de ma formation pour pratiquer la modélisation de données avec Laravel : CRUD complet, relations entre modèles, et suivi d'un parc informatique (appareils, salles, catégories, historique de maintenance).",
      en: "A training project to practice data modeling with Laravel: full CRUD, model relationships, and IT asset tracking (devices, rooms, categories, maintenance history).",
    },
    image: "/TechStock.webp",
    tags: ["Laravel", "PHP", "Blade", "Tailwind CSS", "Vite"],
    demoUrl: "https://techstock-three.vercel.app/devices",
    repoUrl: "https://github.com/adariori/Techstock"
  },
  {
    name: "Technop",
    tier: 3,
    order: 8,
    description: {
      fr: "Projet réalisé dans le cadre de ma formation pour m'exercer à Laravel 12 : structuration d'un site vitrine complet avec pages de services, présentation d'équipe et formulaire de contact.",
      en: "A training project to practice Laravel 12: building a complete showcase site with service pages, a team presentation and a contact form.",
    },
    image: "/Technop.webp",
    tags: ["Laravel", "PHP", "Tailwind CSS", "Vite", "Pest"],
    demoUrl: "https://technop.onrender.com/accueil",
    repoUrl: "https://github.com/adariori/Technop"
  }
];

const skillName = (fr: string, en: string) => ({ fr, en });

export const SKILLS: Skill[] = [
  // Ordered front-to-back of the stack, most relevant skills first.
  { name: skillName('React', 'React'), level: 'intermediate', category: 'frontend', icon: 'Atom' },
  { name: skillName('JavaScript', 'JavaScript'), level: 'intermediate', category: 'frontend', icon: 'Braces' },
  { name: skillName('HTML', 'HTML'), level: 'advanced', category: 'frontend', icon: 'Layout' },
  { name: skillName('CSS', 'CSS'), level: 'advanced', category: 'frontend', icon: 'Palette' },
  { name: skillName('Tailwind CSS', 'Tailwind CSS'), level: 'beginner', category: 'frontend', icon: 'Wind' },
  { name: skillName('Bootstrap', 'Bootstrap'), level: 'beginner', category: 'frontend', icon: 'Layers' },
  { name: skillName('API REST', 'REST API'), level: 'intermediate', category: 'backend', icon: 'Webhook' },
  { name: skillName('Laravel', 'Laravel'), level: 'intermediate', category: 'backend', icon: 'Boxes' },
  { name: skillName('PHP', 'PHP'), level: 'advanced', category: 'backend', icon: 'Server' },
  { name: skillName('PostgreSQL', 'PostgreSQL'), level: 'beginner', category: 'backend', icon: 'Database' },
  { name: skillName('MySQL', 'MySQL'), level: 'intermediate', category: 'backend', icon: 'Database' },
  { name: skillName('Authentification & autorisations', 'Authentication & authorization'), level: 'intermediate', category: 'backend', icon: 'KeyRound' },
  { name: skillName('Git', 'Git'), level: 'advanced', category: 'tools', icon: 'GitBranch' },
  { name: skillName('GitHub', 'GitHub'), level: 'advanced', category: 'tools', icon: 'Github' },
  { name: skillName('CI/CD (GitHub Actions)', 'CI/CD (GitHub Actions)'), level: 'beginner', category: 'tools', icon: 'Workflow' },
  { name: skillName('Docker', 'Docker'), level: 'beginner', category: 'tools', icon: 'Container' },
  { name: skillName('Tests automatisés (Pest)', 'Automated tests (Pest)'), level: 'intermediate', category: 'tools', icon: 'FlaskConical' },
  { name: skillName('Linux', 'Linux'), level: 'advanced', category: 'tools', icon: 'Terminal' },
  { name: skillName('Déploiement (Render, Vercel)', 'Deployment (Render, Vercel)'), level: 'intermediate', category: 'tools', icon: 'Rocket' },
  { name: skillName('VS Code', 'VS Code'), level: 'advanced', category: 'tools', icon: 'Code' },
  { name: skillName('Shell', 'Shell'), level: 'intermediate', category: 'languages', icon: 'Terminal' },
  { name: skillName('SQL', 'SQL'), level: 'intermediate', category: 'languages', icon: 'Database' },
  // Coursework only, no shipped project — kept in a clearly separate,
  // lower-confidence bucket rather than mixed in with practiced languages.
  { name: skillName('Python', 'Python'), level: 'beginner', category: 'notions', icon: 'FileCode2' },
  { name: skillName('Java', 'Java'), level: 'beginner', category: 'notions', icon: 'Coffee' },
  { name: skillName('C / C++', 'C / C++'), level: 'beginner', category: 'notions', icon: 'Cpu' },
];

export const EXPERIENCES: Experience[] = [
  {
    period: { fr: "2024 - Présent", en: "2024 - Present" },
    role: { fr: "Développeur web, projets personnels et de formation", en: "Web Developer, personal and training projects" },
    company: { fr: "Cotonou, Bénin", en: "Cotonou, Benin" },
    description: {
      fr: "Conception de sites et d'applications web (React, Laravel, PHP/MySQL, PostgreSQL), du développement au déploiement (Render, Vercel).\nPratiques professionnelles : API REST sécurisées, tests automatisés (Pest), CI/CD avec GitHub Actions, Docker.",
      en: "Design of websites and web applications (React, Laravel, PHP/MySQL, PostgreSQL), from development to deployment (Render, Vercel).\nProfessional practices: secured REST APIs, automated tests (Pest), CI/CD with GitHub Actions, Docker.",
    },
  }
];

export const EDUCATIONS: Education[] = [
  {
    period: '2025 - 2026',
    degree: {
      fr: 'Licence en informatique, option Architecture logicielle (AL) — ESGIS (en cours)',
      en: 'Computer Science Degree, Software Architecture (AL) track — ESGIS (in progress)',
    },
  },
  {
    period: '2025 - 2026',
    degree: {
      fr: 'Licence en anglais — FLLAC (en cours, 3e année)',
      en: 'English Degree — FLLAC (in progress, 3rd year)',
    },
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: { fr: 'Développement Web', en: 'Web Development' },
    skills: ['HTML5', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    period: 'Juin - Sept. 2025',
    issuer: 'Centre de Formation King Soft Digital',
    mention: { fr: 'Très bien', en: 'Excellent' },
  },
];

export const VALUES: Value[] = [
  {
    title: { fr: 'Qualité du code', en: 'Code Quality' },
    description: {
      fr: "Je m'efforce d'écrire un code propre, lisible et maintenable, en suivant les bonnes pratiques du développement web.",
      en: "I strive to write clean, readable and maintainable code, following web development best practices.",
    },
    icon: 'Sparkles',
  },
  {
    title: { fr: 'Apprentissage continu', en: 'Continuous Learning' },
    description: {
      fr: "Le développement web évolue vite — je reste curieux et je monte régulièrement en compétences sur de nouvelles technos.",
      en: "Web development moves fast — I stay curious and keep leveling up on new technologies.",
    },
    icon: 'GraduationCap',
  },
  {
    title: { fr: 'Fiabilité', en: 'Reliability' },
    description: {
      fr: "Je tiens mes engagements et je communique clairement sur l'avancement de chaque projet, du cahier des charges à la livraison.",
      en: "I follow through on commitments and communicate clearly on project progress, from spec to delivery.",
    },
    icon: 'ShieldCheck',
  },
];

export const SERVICES: Service[] = [
  {
    title: { fr: 'Sites vitrines', en: 'Showcase Websites' },
    description: {
      fr: "Création de sites vitrines modernes et responsives avec Laravel ou React, pour présenter une activité ou un projet en ligne.",
      en: "Modern, responsive showcase websites built with Laravel or React, to present a business or project online.",
    },
    icon: 'Globe',
  },
  {
    title: { fr: 'Applications web full-stack', en: 'Full-Stack Web Apps' },
    description: {
      fr: "Développement d'applications complètes en PHP/Laravel : back-office admin, base de données, gestion CRUD, API REST sécurisée et tests automatisés, jusqu'à la mise en ligne.",
      en: "Complete PHP/Laravel applications: admin back-office, database, CRUD management, secured REST API and automated tests, all the way to going live.",
    },
    icon: 'LayoutGrid',
  },
  {
    title: { fr: 'Intégration front-end', en: 'Front-End Integration' },
    description: {
      fr: "Intégration d'interfaces React et Tailwind CSS fidèles aux maquettes, propres, responsives et performantes.",
      en: "React and Tailwind CSS interfaces matching designs precisely — clean, responsive and performant.",
    },
    icon: 'Atom',
  },
];
