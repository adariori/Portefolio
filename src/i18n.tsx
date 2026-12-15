import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'fr' | 'en';

// Static UI chrome (labels, buttons, aria text) that isn't part of the
// content data — section headings, form copy, nav labels, etc.
const UI = {
  fr: {
    skipLink: 'Aller au contenu principal',
    nav: {
      about: 'À propos',
      projects: 'Projets',
      parcours: 'Parcours',
      skills: 'Compétences',
      services: 'Services',
      contact: 'Contact',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      ariaLabel: 'Navigation rapide',
      menuTitle: 'Menu principal',
    },
    hero: {
      availability: 'Disponible · stage · alternance · freelance',
      /* Ancien découpage du titre — conservé, plus utilisé par le hero. */
      line1: 'Je construis des',
      line2a: 'applications',
      line2accent: 'web',
      line3: 'complètes.',
      /* Titre DESIGN.md §5 (césures invisibles pour les mots longs à 320 px). */
      title1: 'Développeur fullstack.',
      title2a: 'Je construis des applications',
      title2accent: 'complètes.',
      title2b: '',
      sub: 'Développeur fullstack junior à Cotonou — React, Laravel et API REST, du site vitrine à l’application complète.',
      viewProjects: 'Voir mes projets',
      downloadCv: 'CV',
      whatsapp: 'WhatsApp',
      scroll: 'Défiler',
      avatarAlt: 'Portrait illustré d’Adéliyi Ariori, style sticker',
      avatarPlaceholder: 'Avatar à venir',
      story: {
        cue: 'Glisse pour voir la suite',
        placeholder: 'Illustration à venir',
        cases: [
          {
            title: 'Un site qui date ?',
            body: 'Erreurs, lenteurs, pop-ups.',
            alt: 'Illustration à venir : un vieux site cassé, couvert d’erreurs et de pop-ups.',
          },
          {
            title: 'Entre Ariori.',
            body: 'L’avatar arrive avec un laptop.',
            alt: 'Illustration à venir : l’avatar entre en courant avec un laptop.',
          },
          {
            title: 'Ça, c’est mieux.',
            body: 'Un site propre et vivant.',
            alt: 'Illustration à venir : un site propre et vivant.',
          },
        ],
      },
    },
    stats: {
      projects: { value: 8, label: 'projets' },
      tests: { value: 79, label: 'tests Pest' },
      clients: { value: 2, label: 'clients réels' },
    },
    projectsRealClient: 'Client réel',
    projectsViewSite: 'Voir le site',
    projectsGithub: 'GitHub',
    projectLevels: {
      clients: 'Clients réels',
      technical: 'Projets techniques',
      other: 'Autres projets',
    },
    projectsCtaTitle: 'Un projet en tête ?',
    projectsCtaButton: 'Écris-moi',
    contact: {
      copy: 'Copier',
      copied: 'Copié ✓',
    },
    loaderAria: (name: string) => `Chargement du portfolio de ${name}`,
    backToTop: 'Retour en haut de la page',
    langToggleAria: 'Passer le site en anglais',
    sections: {
      about: 'À propos',
      parcours: 'Parcours',
      experiences: 'Expériences',
      formation: 'Formation',
      skills: 'Compétences',
      certifications: 'Certifications',
      values: 'Valeurs',
      services: 'Services',
      projects: 'Projets',
      contact: 'Contact',
    },
    skillCategories: {
      frontend: 'Front-End',
      backend: 'Back-End',
      tools: 'Outils',
      languages: 'Langages',
      notions: 'Notions académiques',
    },
    skillLevels: {
      beginner: 'Débutant',
      intermediate: 'Intermédiaire',
      advanced: 'Confirmé',
    },
    contactAria: {
      call: 'Appeler par téléphone',
      email: 'Envoyer un email via Gmail',
      githubProfile: (name: string) => `Profil GitHub de ${name}`,
      linkedinProfile: (name: string) => `Profil LinkedIn de ${name}`,
      downloadCv: 'Télécharger le CV au format PDF',
      profilePhoto: (name: string) => `Photo de profil de ${name}`,
    },
    certificationsIntro: "Les formations et certifications que j'ai suivies pour renforcer mes compétences.",
    valuesIntro: 'Les principes qui guident ma façon de travailler, au quotidien comme sur chaque projet.',
    servicesIntro: 'Ce que je peux construire pour votre prochain projet web.',
    projectsIntro: "Une sélection de projets réalisés en freelance, en formation ou pour mon propre apprentissage — du site vitrine à l'application full-stack.",
    projectAria: {
      view: (name: string) => `Voir le projet ${name}`,
      viewCode: (name: string) => `Voir le code source de ${name} sur GitHub`,
    },
    projectsCta: {
      title: 'Un projet en tête ?',
      text: 'Discutons de ce que vous voulez construire — réponse sous 24h.',
      button: 'Me contacter',
    },
    contactForm: {
      available: 'Disponible pour de nouveaux projets',
      unavailable: 'Actuellement indisponible',
      heading: 'Travaillons ensemble',
      intro: 'Disponible pour un stage, une alternance, un poste junior ou une mission freelance. Je réponds sous 24h.',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Email',
      emailPlaceholder: 'votre@email.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Votre message...',
      sending: 'Envoi...',
      send: 'Envoyer',
      sent: 'Message envoyé, merci !',
      error: (email: string) => `Échec de l'envoi, réessayez ou écrivez à ${email}`,
      mailtoNotice: 'Ouverture de votre messagerie pour finaliser l’envoi.',
    },
    contactAside: {
      title: 'Contact direct',
      location: 'Cotonou, Bénin',
      response: 'Réponse sous 24h',
    },
    footer: {
      cta: 'Discutons de votre prochain projet',
      available: 'Disponible',
      unavailable: 'Indisponible',
    },
  },
  en: {
    skipLink: 'Skip to main content',
    nav: {
      about: 'About',
      projects: 'Projects',
      parcours: 'Journey',
      skills: 'Skills',
      services: 'Services',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      ariaLabel: 'Quick navigation',
      menuTitle: 'Main menu',
    },
    hero: {
      availability: 'Available · internship · work-study · freelance',
      /* Old title split — kept, no longer used by the hero. */
      line1: 'I build',
      line2a: 'complete',
      line2accent: 'web',
      line3: 'applications.',
      /* DESIGN.md §5 title, with invisible hyphenation for long words at 320px. */
      title1: 'Full-stack developer.',
      title2a: 'I build complete',
      title2accent: 'applications.',
      title2b: '',
      sub: 'Junior full-stack developer in Cotonou — React, Laravel and REST APIs, from showcase sites to complete apps.',
      viewProjects: 'View my projects',
      downloadCv: 'CV',
      whatsapp: 'WhatsApp',
      scroll: 'Scroll',
      avatarAlt: 'Illustrated portrait of Adéliyi Ariori, sticker style',
      avatarPlaceholder: 'Avatar coming soon',
      story: {
        cue: 'Swipe to see the rest',
        placeholder: 'Illustration coming soon',
        cases: [
          {
            title: 'An outdated site?',
            body: 'Errors, slowness, pop-ups.',
            alt: 'Illustration coming soon: an outdated site full of errors and pop-ups.',
          },
          {
            title: 'Enter Ariori.',
            body: 'The avatar runs in with a laptop.',
            alt: 'Illustration coming soon: the avatar running in with a laptop.',
          },
          {
            title: 'That’s better.',
            body: 'A clean, living site.',
            alt: 'Illustration coming soon: a clean, living site.',
          },
        ],
      },
    },
    stats: {
      projects: { value: 8, label: 'projects' },
      tests: { value: 79, label: 'Pest tests' },
      clients: { value: 2, label: 'real clients' },
    },
    projectsRealClient: 'Real client',
    projectsViewSite: 'View site',
    projectsGithub: 'GitHub',
    projectLevels: {
      clients: 'Real clients',
      technical: 'Technical flagships',
      other: 'Other projects',
    },
    projectsCtaTitle: 'Got a project in mind?',
    projectsCtaButton: 'Write to me',
    contact: {
      copy: 'Copy',
      copied: 'Copied ✓',
    },
    loaderAria: (name: string) => `Loading ${name}'s portfolio`,
    backToTop: 'Back to top',
    langToggleAria: 'Switch site to French',
    sections: {
      about: 'About',
      parcours: 'Journey',
      experiences: 'Experience',
      formation: 'Education',
      skills: 'Skills',
      certifications: 'Certifications',
      values: 'Values',
      services: 'Services',
      projects: 'Projects',
      contact: 'Contact',
    },
    skillCategories: {
      frontend: 'Front-End',
      backend: 'Back-End',
      tools: 'Tools',
      languages: 'Languages',
      notions: 'Academic Coursework',
    },
    skillLevels: {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
    },
    contactAria: {
      call: 'Call by phone',
      email: 'Send an email via Gmail',
      githubProfile: (name: string) => `${name}'s GitHub profile`,
      linkedinProfile: (name: string) => `${name}'s LinkedIn profile`,
      downloadCv: 'Download CV as PDF',
      profilePhoto: (name: string) => `Profile photo of ${name}`,
    },
    certificationsIntro: "Training and certifications I've completed to strengthen my skills.",
    valuesIntro: 'The principles that guide how I work, day to day and on every project.',
    servicesIntro: 'What I can build for your next web project.',
    projectsIntro: 'A selection of projects built freelance, during training, or for my own learning — from showcase sites to full-stack apps.',
    projectAria: {
      view: (name: string) => `View the ${name} project`,
      viewCode: (name: string) => `View ${name}'s source code on GitHub`,
    },
    projectsCta: {
      title: 'Have a project in mind?',
      text: "Let's talk about what you want to build — I reply within 24h.",
      button: 'Get in touch',
    },
    contactForm: {
      available: 'Available for new projects',
      unavailable: 'Currently unavailable',
      heading: "Let's work together",
      intro: 'Available for an internship, a work-study program, a junior role or freelance work. I reply within 24h.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'your@email.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Your message...',
      sending: 'Sending...',
      send: 'Send',
      sent: 'Message sent, thank you!',
      error: (email: string) => `Failed to send, please retry or write to ${email}`,
      mailtoNotice: 'Opening your mail app to finish sending.',
    },
    contactAside: {
      title: 'Direct contact',
      location: 'Cotonou, Benin',
      response: 'Reply within 24h',
    },
    footer: {
      cta: "Let's discuss your next project",
      available: 'Available',
      unavailable: 'Unavailable',
    },
  },
} as const;

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: typeof UI['fr'];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'fr';
    return localStorage.getItem('lang') === 'en' ? 'en' : 'fr';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === 'fr' ? 'en' : 'fr'));

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t: UI[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
