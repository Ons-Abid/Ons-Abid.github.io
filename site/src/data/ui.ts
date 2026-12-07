import type { Locale } from '../lib/i18n'

/**
 * Toute la copie d'interface, derrière une seule interface.
 * Si une chaîne manque dans une locale, `astro check` échoue : la parité
 * FR/EN est garantie par le compilateur, pas par la relecture.
 */
export interface Copy {
  brand: string
  titleSuffix: string
  metaDescription: string

  nav: {
    home: string
    projects: string
    about: string
    resume: string
    contact: string
    primary: string
    homeAria: string
    openMenu: string
    closeMenu: string
    skip: string
  }

  prefs: {
    group: string
    chooseLanguage: string
    toLight: string
    toDark: string
    backToTop: string
  }

  home: {
    title: string
    description: string
    role: string
    place: string
    h1a: string
    h1b: string
    lede: string
    ctaProjects: string
    ctaContact: string
    focusLabel: string
    focusAi: string
    profileLabel: string
    portraitAlt: string
    portraitRole: string
    sideNote: string
    proofLabel: string
    proofNote: string
    selectedWork: string
    worksA: string
    worksB: string
    allProjects: string
    howIWork: string
    approachA: string
    approachB: string
    approachCopy: string
    aboutMe: string
    step1: string
    step1d: string
    step2: string
    step2d: string
    step3: string
    step3d: string
    openTo: string
    closingA: string
    closingB: string
  }

  projects: {
    title: string
    description: string
    eyebrow: string
    h1a: string
    h1b: string
    lede: string
    note: string
    readCase: string
  }

  about: {
    title: string
    description: string
    eyebrow: string
    h1a: string
    h1b: string
    lede: string
    profileLabel: string
    bioA: string
    bioB: string
    bio1: string
    bio2: string
    place: string
    seeResume: string
    expLabel: string
    expA: string
    expB: string
    skillsLabel: string
    skillsA: string
    skillsB: string
    langLabel: string
    arabic: string
    native: string
    french: string
    english: string
  }

  contact: {
    title: string
    description: string
    eyebrow: string
    h1a: string
    h1b: string
    lede: string
    emailMe: string
    reply: string
    sendEmail: string
    location: string
    place: string
    phone: string
  }

  resume: {
    title: string
    description: string
    eyebrow: string
    h1a: string
    h1b: string
    subtitle: string
    expLabel: string
    eduLabel: string
    certs: string
    languages: string
    contactLink: string
  }

  study: {
    allProjects: string
    tools: string
    discuss: string
    context: string
    challenge: string
    approach: string
    results: string
    outcomes: string
    keepExploring: string
    exploreMore: string
  }
}

const en: Copy = {
  brand: 'Ons Abid — Full-Stack & AI Engineer',
  titleSuffix: 'Ons Abid',
  metaDescription:
    'Portfolio of Ons Abid, Full-Stack & AI Engineer in Sfax, Tunisia. Applied AI, data systems, Edge AI and software engineering projects.',

  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    resume: 'Experience',
    contact: 'Contact',
    primary: 'Main navigation',
    homeAria: 'Ons Abid, home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skip: 'Skip to content',
  },

  prefs: {
    group: 'Display preferences',
    chooseLanguage: 'Choose language',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    backToTop: 'Back to top',
  },

  home: {
    title: 'Full-Stack & AI Engineer',
    description:
      'Ons Abid builds intelligent systems for the real world: applied AI, IoT data pipelines, computer vision and full-stack web products, measured with clear metrics.',
    role: 'Full-Stack & AI Engineer',
    place: 'Sfax, Tunisia',
    h1a: 'Intelligent systems,',
    h1b: 'built for the real world.',
    lede: 'I connect data, AI models and web applications to turn real-world problems into measurable software products.',
    ctaProjects: 'Explore my projects',
    ctaContact: 'Get in touch',
    focusLabel: 'FOCUS',
    focusAi: 'Applied AI',
    profileLabel: 'PROFILE',
    portraitAlt: 'Professional portrait of Ons Abid',
    portraitRole: 'Software Engineer · AI',
    sideNote: 'FROM PROTOTYPE TO PRODUCT',
    proofLabel: 'Project results',
    proofNote:
      'Metrics reported in their respective projects; see each case study for details and context.',
    selectedWork: 'SELECTED WORK',
    worksA: 'Projects,',
    worksB: 'with measurable results.',
    allProjects: 'All projects',
    howIWork: 'HOW I WORK',
    approachA: 'Engineering',
    approachB: 'grounded in real use.',
    approachCopy:
      'I start with the user need and real-world constraints, then build the complete system: data collection and quality, models, APIs, interfaces and evaluation.',
    aboutMe: 'About me',
    step1: 'Understand',
    step1d: 'The context, users and data.',
    step2: 'Build',
    step2d: 'An architecture suited to the problem.',
    step3: 'Measure',
    step3d: 'Results that can be checked and explained.',
    openTo: 'OPEN TO OPPORTUNITIES',
    closingA: 'Let’s discuss a',
    closingB: 'problem worth solving.',
  },

  projects: {
    title: 'Projects',
    description:
      'Case studies in applied AI, Edge AI, IoT and full-stack development by Ons Abid, each with its context, approach and measured results.',
    eyebrow: 'SELECTED PROJECTS',
    h1a: 'The work,',
    h1b: 'in its context.',
    lede: 'Research, final-year and internship projects. Each case study explains the problem, approach and measured results.',
    note: 'Repository links are included only when the public code matches the project described.',
    readCase: 'Read case study',
  },

  about: {
    title: 'About',
    description:
      'Background, approach and skills of Ons Abid, Full-Stack & AI Engineer based in Sfax, Tunisia.',
    eyebrow: 'ABOUT',
    h1a: 'Curious about systems,',
    h1b: 'focused on practical outcomes.',
    lede: 'I am a software engineer focused on applied AI and full-stack development. I enjoy connecting technical experimentation with real-world use.',
    profileLabel: 'PROFILE',
    bioA: 'Strong software foundations,',
    bioB: 'with a curiosity for AI.',
    bio1: 'My background combines software engineering, data systems and machine learning. I have worked on web platforms, IoT streams, computer-vision models and diagnostic pipelines.',
    bio2: 'I am interested in building useful solutions, explaining how they work and evaluating their limits with clear metrics.',
    place: 'Sfax, Tunisia',
    seeResume: 'View my experience',
    expLabel: 'EXPERIENCE',
    expA: 'A steadily growing',
    expB: 'career.',
    skillsLabel: 'SKILLS',
    skillsA: 'A versatile',
    skillsB: 'toolkit.',
    langLabel: 'LANGUAGES',
    arabic: 'Arabic',
    native: 'Native',
    french: 'French',
    english: 'English',
  },

  contact: {
    title: 'Contact',
    description:
      'Contact Ons Abid about opportunities in applied AI, data and software engineering. Based in Sfax, Tunisia.',
    eyebrow: 'CONTACT / OPEN TO OPPORTUNITIES',
    h1a: 'Let’s build something',
    h1b: 'useful.',
    lede: 'For opportunities in AI, data or software engineering, get in touch. I would be glad to learn more about your team and what you need.',
    emailMe: 'EMAIL ME',
    reply: 'I usually reply by email or phone.',
    sendEmail: 'Send an email',
    location: 'LOCATION',
    place: 'Sfax, Tunisia',
    phone: 'PHONE',
  },

  resume: {
    title: 'Experience',
    description:
      'Education, professional experience and skills of Ons Abid, Full-Stack & AI Engineer in Sfax, Tunisia.',
    eyebrow: 'PROFESSIONAL EXPERIENCE',
    h1a: 'Experience &',
    h1b: 'education.',
    subtitle: 'Full-Stack & AI Engineer · Sfax, Tunisia',
    expLabel: 'EXPERIENCE',
    eduLabel: 'EDUCATION',
    certs: 'Certifications: Cisco CCNA · Python. Member: IEEE IIT Student Branch.',
    languages: 'Languages: Arabic, French, English.',
    contactLink: 'Get in touch',
  },

  study: {
    allProjects: 'All projects',
    tools: 'TOOLS',
    discuss: 'Discuss this project',
    context: 'CONTEXT',
    challenge: 'CHALLENGE',
    approach: 'APPROACH',
    results: 'REPORTED RESULTS',
    outcomes: 'OUTCOMES & LEARNINGS',
    keepExploring: 'KEEP EXPLORING',
    exploreMore: 'Explore more projects',
  },
}

const fr: Copy = {
  brand: 'Ons Abid — Ingénieure Full Stack & IA',
  titleSuffix: 'Ons Abid',
  metaDescription:
    'Portfolio d’Ons Abid, ingénieure Full Stack & IA à Sfax, en Tunisie. IA appliquée, systèmes de données, Edge AI et génie logiciel.',

  nav: {
    home: 'Accueil',
    projects: 'Projets',
    about: 'À propos',
    resume: 'Parcours',
    contact: 'Contact',
    primary: 'Navigation principale',
    homeAria: 'Ons Abid, accueil',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    skip: 'Aller au contenu',
  },

  prefs: {
    group: 'Préférences d’affichage',
    chooseLanguage: 'Choisir la langue',
    toLight: 'Activer le mode clair',
    toDark: 'Activer le mode sombre',
    backToTop: 'Retour en haut',
  },

  home: {
    title: 'Ingénieure Full Stack & IA',
    description:
      'Ons Abid construit des systèmes intelligents pour le monde réel : IA appliquée, flux de données IoT, vision par ordinateur et applications web, évalués par des indicateurs clairs.',
    role: 'Ingénieure Full Stack & IA',
    place: 'Sfax, Tunisie',
    h1a: 'Des systèmes intelligents,',
    h1b: 'construits pour le réel.',
    lede: 'Je relie données, modèles d’IA et applications web pour transformer des problèmes concrets en produits logiciels mesurables.',
    ctaProjects: 'Découvrir mes projets',
    ctaContact: 'Me contacter',
    focusLabel: 'DOMAINES',
    focusAi: 'IA appliquée',
    profileLabel: 'PROFIL',
    portraitAlt: 'Portrait professionnel d’Ons Abid',
    portraitRole: 'Ingénieure logiciel · IA',
    sideNote: 'DU PROTOTYPE AU PRODUIT',
    proofLabel: 'Résultats de projets',
    proofNote:
      'Mesures rapportées dans les projets correspondants ; détails et contexte sur chaque étude de cas.',
    selectedWork: 'TRAVAUX SÉLECTIONNÉS',
    worksA: 'Des projets,',
    worksB: 'des résultats.',
    allProjects: 'Tous les projets',
    howIWork: 'MA FAÇON DE TRAVAILLER',
    approachA: 'Une ingénierie',
    approachB: 'orientée usage.',
    approachCopy:
      'Je pars du besoin et des contraintes de terrain, puis je construis le système complet : collecte et qualité des données, modèles, API, interface et évaluation.',
    aboutMe: 'En savoir plus',
    step1: 'Comprendre',
    step1d: 'Le contexte, les utilisateurs, les données.',
    step2: 'Construire',
    step2d: 'Une architecture adaptée au problème.',
    step3: 'Mesurer',
    step3d: 'Des résultats vérifiables et expliqués.',
    openTo: 'DISPONIBLE POUR ÉCHANGER',
    closingA: 'Parlons d’un',
    closingB: 'problème à résoudre.',
  },

  projects: {
    title: 'Projets',
    description:
      'Études de cas en IA appliquée, Edge AI, IoT et développement Full Stack par Ons Abid, chacune avec son contexte, sa démarche et ses résultats mesurés.',
    eyebrow: 'SÉLECTION DE PROJETS',
    h1a: 'Le travail,',
    h1b: 'avec son contexte.',
    lede: 'Des projets de recherche, de fin d’études et de stage. Chaque étude de cas présente le problème, la démarche et les résultats mesurés.',
    note: 'Les liens de dépôt ne sont ajoutés qu’aux projets dont le code public correspond exactement à l’étude présentée.',
    readCase: 'Lire l’étude de cas',
  },

  about: {
    title: 'À propos',
    description:
      'Parcours, approche et compétences d’Ons Abid, ingénieure Full Stack & IA à Sfax, en Tunisie.',
    eyebrow: 'À PROPOS',
    h1a: 'Curieuse des systèmes,',
    h1b: 'attachée au concret.',
    lede: 'Je suis ingénieure en informatique, spécialisée en IA appliquée et développement Full Stack. J’aime faire le lien entre l’expérimentation technique et les usages réels.',
    profileLabel: 'PROFIL',
    bioA: 'Des bases solides en logiciel,',
    bioB: 'une curiosité pour l’IA.',
    bio1: 'Mon parcours combine génie logiciel, systèmes de données et apprentissage automatique. J’ai travaillé sur des plateformes web, des flux IoT, des modèles de vision et des pipelines de diagnostic.',
    bio2: 'Ce qui m’intéresse : construire des solutions utiles, expliquer comment elles fonctionnent et évaluer leurs limites avec des indicateurs compréhensibles.',
    place: 'Sfax, Tunisie',
    seeResume: 'Voir mon parcours',
    expLabel: 'EXPÉRIENCE',
    expA: 'Une expérience',
    expB: 'progressive.',
    skillsLabel: 'COMPÉTENCES',
    skillsA: 'Une boîte à outils',
    skillsB: 'transversale.',
    langLabel: 'LANGUES',
    arabic: 'Arabe',
    native: 'Langue maternelle',
    french: 'Français',
    english: 'Anglais',
  },

  contact: {
    title: 'Contact',
    description:
      'Contacter Ons Abid pour des opportunités en IA appliquée, data et génie logiciel. Basée à Sfax, en Tunisie.',
    eyebrow: 'CONTACT / OUVERTURE',
    h1a: 'Construisons quelque chose',
    h1b: 'd’utile.',
    lede: 'Pour une opportunité en IA, data ou développement logiciel, écrivez-moi. Je serai heureuse d’en apprendre davantage sur votre équipe et vos besoins.',
    emailMe: 'ÉCRIVEZ-MOI',
    reply: 'Je réponds généralement par e-mail ou téléphone.',
    sendEmail: 'Envoyer un e-mail',
    location: 'LOCALISATION',
    place: 'Sfax, Tunisie',
    phone: 'TÉLÉPHONE',
  },

  resume: {
    title: 'Parcours professionnel',
    description:
      'Formation, expériences professionnelles et compétences d’Ons Abid, ingénieure Full Stack & IA à Sfax, en Tunisie.',
    eyebrow: 'PARCOURS PROFESSIONNEL',
    h1a: 'Expérience &',
    h1b: 'formation.',
    subtitle: 'Ingénieure Full Stack & IA · Sfax, Tunisie',
    expLabel: 'EXPÉRIENCE',
    eduLabel: 'FORMATION',
    certs: 'Certifications : Cisco CCNA · Python. Engagement : IEEE IIT Student Branch.',
    languages: 'Langues : arabe, français, anglais.',
    contactLink: 'Me contacter',
  },

  study: {
    allProjects: 'Tous les projets',
    tools: 'OUTILS',
    discuss: 'Parler de ce projet',
    context: 'CONTEXTE',
    challenge: 'PROBLÈME À RÉSOUDRE',
    approach: 'DÉMARCHE',
    results: 'RÉSULTATS RAPPORTÉS',
    outcomes: 'LIVRABLES & APPRENTISSAGES',
    keepExploring: 'CONTINUER',
    exploreMore: 'Explorer les autres projets',
  },
}

export const copy: Record<Locale, Copy> = { en, fr }
