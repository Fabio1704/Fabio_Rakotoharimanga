export const CV_PROFILE = {
  fullName: 'Fabio Rakotoharimanga',
  shortName: 'Fabio',
  role: 'Développeur Web · Génie Logiciel',
  headline: 'Fabio construit des applications web & mobiles',
  bio: "Étudiant en génie logiciel à Antananarivo (INSI). Transformer des besoins complexes en solutions web simples et utiles est un défi. Motivé et sérieux, je suis toujours prêt à apprendre et à mettre mes compétences au service de projets concrets.",
  email: 'tahiantsoaFabio17@gmail.com',
  phone: '034 16 678 69',
  address: '247AA Ankadikely Ilafy, Antananarivo',
  website: 'fabio-rakotoharimanga.vercel.app',
  cvUrl: '/assets/CV_Fabio_Rakotoharimanga.pdf?v=4',
  cvFilename: 'CV_Fabio_Rakotoharimanga.pdf',
};

export const CITY_DISTRICTS = [
  {
    id: 'intro',
    label: 'Survol',
    hue: '#ffb36b',
  },
  {
    id: 'web',
    label: 'Web & Frameworks',
    hue: '#f2a65a',
    title: 'Quartier Web & Langages',
    description:
      'Des interfaces claires et réactives couplées à des architectures backend et edge robustes.',
    skills: [
      'Python',
      'JavaScript',
      'TypeScript',
      'Dart',
      'C#',
      'React 19',
      'Vue.js',
      'MEVN',
      'Django',
      'Django REST Framework',
      'Tailwind CSS',
      'ASP.NET Core',
      'TanStack Query',
      'Motion',
      'Hono',
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile & Game Dev',
    hue: '#4fa8ff',
    title: 'Quartier Mobile & Jeu',
    description:
      'Des expériences natives fluides dans la poche et des prototypes interactifs.',
    skills: ['React Native (Expo)', 'Flutter', 'Godot Engine'],
  },
  {
    id: 'data',
    label: 'Données & DevOps',
    hue: '#56d6a0',
    title: 'Quartier Données, DevOps & Sécurité',
    description:
      'Modéliser, sécuriser, conteneuriser et déployer sur serveur comme en edge.',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'SQLite',
      'Cloudflare Workers & D1',
      'Docker & Compose',
      'Git (GitHub)',
      'Supabase',
      'Celery & Redis',
      'Modélisation UML',
      'API RESTful (JWT)',
    ],
  },
  {
    id: 'projects',
    label: 'Projets & Expériences',
    hue: '#c78bff',
    title: 'Quartier Projets & Expériences',
    projects: [
      {
        name: 'Cap Budget Madagascar',
        badge: 'Solo · En ligne',
        url: 'https://cap-budget-madagascar-zn275j.freebuff.site',
        description:
          "Application de budget et d'épargne en français (montants en ariary) : tableau de bord, transactions, budgets, objectifs, réglages, recherche clavier, thème clair/sombre. Essai sans inscription, e-mail, Google et mot de passe oublié.",
        tech: 'React 19, TypeScript, Vite, TanStack Query, Motion · API Hono sur Cloudflare Workers · base D1 · 1 session/utilisateur, filtrage par propriétaire, mutations même origine.',
      },
      {
        name: 'Famatsiana.mg — Mémoire Licence 2',
        badge: '2026 · Mention Très Bien',
        description:
          'Plateforme web et mobile de financement participatif citoyen. Backend Django, tâches asynchrones Celery & Redis, API REST JWT, frontend React, mobile Flutter, PostgreSQL, Docker et modélisation UML.',
      },
      {
        name: 'Sales Tracker',
        badge: '2025 · En ligne',
        url: 'https://sales-tracker-pro-v3.vercel.app/',
        description:
          'Application web de gestion et de suivi des ventes : Django REST Framework, tableau de bord commercial, authentification sécurisée JWT, gestion des utilisateurs et des rôles.',
      },
      {
        name: "Hackathon Interne de l'INSI",
        badge: 'Décembre 2025',
        description:
          "Projet d'équipe autour de l'éducation, l'intelligence artificielle et la vérification des informations, développé avec React, Django et MySQL.",
      },
    ],
  },
  {
    id: 'education',
    label: 'Formations & Langues',
    hue: '#ff6f7d',
    title: 'Quartier Formations & Parcours',
    formations: [
      {
        title: 'Licence 2 — En cours',
        place: "Institut National Supérieur d'Informatique (INSI)",
        period: '2024 – 2026',
      },
      {
        title: 'Cours Anglais (Level 2)',
        place: 'CNELA Antsahabe, Antananarivo',
        period: '2022 – 2023',
      },
      {
        title: 'Baccalauréat',
        place: 'Antananarivo',
        period: '2022',
      },
    ],
    languages: ['Malagasy : Langue maternelle', 'Français : Courant', 'Anglais : Débutant'],
    interests: ['Photographie & montage vidéo', 'Jeux vidéo', 'Basketball'],
  },
  {
    id: 'contact',
    label: 'Contact',
    hue: '#ffd166',
    title: 'Construisons la suite',
    subtitle:
      "Un projet web ou mobile, un défi technique ou une opportunité ? Écrivez-moi directement ou téléchargez mon CV.",
  },
];
