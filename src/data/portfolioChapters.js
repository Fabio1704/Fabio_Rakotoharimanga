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
    accent: '#d5e0ff',
    kicker: 'TAHIANTSOA FABIO — ARCHITECTE & DÉVELOPPEUR FULL-STACK',
    title: 'SCULPTER DES SYSTÈMES CLAIRS.',
    subtitle:
      'Applications web, mobiles et edge conçues avec rigueur géométrique, performance mesurée et sécurité native.',
    meta: 'ANTANANARIVO · 18.8792° S, 47.5079° E',
  },
  {
    id: 'architecture',
    index: '02',
    shortTitle: 'Architecture',
    range: [0.18, 0.38],
    accent: '#93c5fd',
    kicker: '02 — ANATOMIE TECHNIQUE',
    title: "COUCHES D'INGÉNIERIE.",
    subtitle:
      'Chaque plateforme repose sur trois strates découplées : interface réactive, API edge ou asynchrone et données strictement cloisonnées.',
    layers: [
      {
        label: 'STRATE 01 / INTERFACES',
        stack: 'React 19 · TypeScript · Vite · Motion · Flutter',
      },
      {
        label: 'STRATE 02 / EDGE & API',
        stack: 'Hono (Cloudflare Workers) · Django & DRF · Celery / Redis',
      },
      {
        label: 'STRATE 03 / DONNÉES & SÉCURITÉ',
        stack: 'Cloudflare D1 · PostgreSQL · Docker · Sessions & JWT',
      },
    ],
  },
  {
    id: 'cap-budget',
    index: '03',
    shortTitle: 'Cap Budget',
    range: [0.38, 0.62],
    accent: '#bfdbfe',
    kicker: '03 — RÉALISATION PHARE · SOLO (CONCEPTION, DESIGN & DEV)',
    title: 'CAP BUDGET MADAGASCAR',
    subtitle:
      "Application de budget et d'épargne en français, montants en ariary (Ar). Pensée pour un suivi financier instantané et sécurisé.",
    url: 'https://cap-budget-madagascar-zn275j.freebuff.site',
    specs: [
      {
        title: 'FONCTIONS',
        text: 'Tableau de bord, transactions, budgets, objectifs, réglages, recherche clavier, thème clair/sombre.',
      },
      {
        title: 'COMPTES',
        text: 'Essai sans inscription, inscription e-mail, connexion Google, mot de passe oublié par e-mail.',
      },
      {
        title: 'TECHNIQUE',
        text: 'React 19, TypeScript, Vite, TanStack Query, Motion · API Hono sur Cloudflare Workers · base D1.',
      },
      {
        title: 'SÉCURITÉ',
        text: 'Une session par utilisateur, chaque route filtre par propriétaire, mutations limitées à la même origine.',
      },
    ],
  },
  {
    id: 'production',
    index: '04',
    shortTitle: 'Production',
    range: [0.62, 0.84],
    accent: '#60a5fa',
    kicker: '04 — ÉCOSYSTÈME EN PRODUCTION',
    title: 'SYSTÈMES DÉPLOYÉS.',
    subtitle:
      'Plateformes web et mobiles éprouvées entre financement citoyen et pilotage commercial.',
    projects: [
      {
        code: '02 / FINANCEMENT CITOYEN',
        name: 'Famatsiana.mg',
        summary:
          'Plateforme web et mobile de financement participatif citoyen (Mémoire Licence 2 — Mention Très Bien).',
        stack: 'React · Flutter · Django · Celery & Redis · PostgreSQL · Docker · JWT',
      },
      {
        code: '03 / ANALYTICS COMMERCIALES',
        name: 'Sales Tracker Pro',
        summary:
          'Application web de gestion des ventes, tableau de bord analytique temps réel, rôles et authentification JWT.',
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
    accent: '#d5e0ff',
    kicker: '05 — CONVERGENCE',
    title: 'CONSTRUISONS LA SUITE.',
    subtitle:
      'Disponible pour concevoir votre prochain produit web, mobile ou architecture edge.',
  },
];
