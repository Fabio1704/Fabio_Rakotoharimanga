export const CONTACT_INFO = {
  name: 'Tahiantsoa Fabio',
  fullName: 'Fabio Rakotoharimanga',
  role: 'Développeur Full-Stack Web & Mobile',
  location: 'Antananarivo, Madagascar',
  address: '247AA Ankadikely Ilafy, Antananarivo',
  email: 'tahiantsoaFabio17@gmail.com',
  phone: '034 16 678 69',
  cvUrl: '/assets/CV_Fabio_Rakotoharimanga.pdf?v=4',
  cvFilename: 'CV_Fabio_Rakotoharimanga.pdf',
};

export const CHAPTERS = [
  {
    id: 'eveil',
    index: '01',
    shortTitle: 'Éveil',
    range: [0, 0.18],
    accent: '#38bdf8',
    kicker: 'TAHIANTSOA FABIO // FULL-STACK WEB & MOBILE',
    title: 'SCULPTER DES SYSTÈMES CLAIRS.',
    subtitle:
      'Transformer des besoins complexes en architectures web, mobile et edge rapides, lisibles et durables.',
    meta: 'Antananarivo · Disponible pour missions & projets',
  },
  {
    id: 'architecture',
    index: '02',
    shortTitle: 'Architecture',
    range: [0.18, 0.38],
    accent: '#818cf8',
    kicker: '02 // ANATOMIE TECHNIQUE',
    title: "COUCHES D'INGÉNIERIE.",
    subtitle:
      'Chaque produit est assemblé par strates découplées : interface fluide, logique edge/backend stricte et données isolées.',
    layers: [
      {
        label: 'Interfaces',
        stack: 'React 19 · TypeScript · Tailwind · Motion · Flutter',
        color: '#38bdf8',
      },
      {
        label: 'Edge & APIs',
        stack: 'Hono (Cloudflare Workers) · Django & DRF · Celery / Redis',
        color: '#818cf8',
      },
      {
        label: 'Données & Sécurité',
        stack: 'Cloudflare D1 · PostgreSQL · Docker · Sessions & JWT',
        color: '#10b981',
      },
    ],
  },
  {
    id: 'cap-budget',
    index: '03',
    shortTitle: 'Cap Budget',
    range: [0.38, 0.62],
    accent: '#10b981',
    kicker: '03 // PROJET PHARE • SOLO (CONCEPTION, DESIGN & DEV)',
    title: 'CAP BUDGET MADAGASCAR',
    subtitle:
      "Application de budget et d'épargne en français avec montants en ariary (Ar), pensée pour un pilotage financier quotidien rapide et sécurisé.",
    url: 'https://cap-budget-madagascar-zn275j.freebuff.site',
    specs: [
      {
        title: 'Fonctions',
        text: 'Tableau de bord, transactions, budgets, objectifs, réglages, recherche clavier, thème clair/sombre.',
      },
      {
        title: 'Comptes',
        text: 'Essai sans inscription, inscription e-mail, connexion Google, mot de passe oublié par e-mail.',
      },
      {
        title: 'Technique',
        text: 'React 19, TypeScript, Vite, TanStack Query, Motion · API Hono sur Cloudflare Workers · base D1.',
      },
      {
        title: 'Sécurité',
        text: 'Une session par utilisateur, chaque route filtre par propriétaire, mutations limitées à la même origine.',
      },
    ],
  },
  {
    id: 'production',
    index: '04',
    shortTitle: 'Production',
    range: [0.62, 0.84],
    accent: '#f59e0b',
    kicker: '04 // ÉCOSYSTÈME WEB & MOBILE',
    title: 'SYSTÈMES EN PRODUCTION.',
    subtitle:
      'Des plateformes complètes déployées entre web, mobile et traitement asynchrone.',
    projects: [
      {
        code: '02 // FINANCEMENT CITOYEN',
        name: 'Famatsiana.mg',
        accent: '#f59e0b',
        summary:
          'Plateforme web et mobile de financement participatif citoyen (Mémoire Licence 2 — Mention Très Bien).',
        stack: 'React · Flutter · Django · Celery & Redis · PostgreSQL · Docker · JWT',
      },
      {
        code: '03 // ANALYTICS COMMERCIALES',
        name: 'Sales Tracker Pro',
        accent: '#818cf8',
        summary:
          'Application web de suivi des ventes, tableau de bord temps réel, rôles utilisateurs et authentification sécurisée.',
        stack: 'React · Django REST Framework · JWT · Analytics',
        url: 'https://sales-tracker-pro-v3.vercel.app/',
      },
    ],
  },
  {
    id: 'contact',
    index: '05',
    shortTitle: 'Contact',
    range: [0.84, 1.0],
    accent: '#38bdf8',
    kicker: '05 // CONVERGENCE',
    title: 'CONSTRUISONS LA SUITE.',
    subtitle:
      "Un produit à concevoir, une architecture à solidifier ou un poste Full-Stack Web & Mobile ? Parlons-en directement.",
  },
];
