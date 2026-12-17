// Contenu du portfolio, repris du CV (src/assets/Rajotiana_CV_2027.pdf).
// Mettre à jour ici : les sections ne contiennent aucun texte de profil en dur.

export const person = {
  firstName: 'Rajotiana',
  lastName: 'Rakotondrazafy',
  role: 'Développeur full stack',
  email: 'rajotiananyandryrakotondrazafy@gmail.com',
  phone: '+261 32 91 612 08',
  phoneHref: 'tel:+261329161208',
  location: 'Madagascar',
  cvUrl: '/cv/Rajotiana_CV_2027.pdf',
  summary:
    "Développeur full stack spécialisé en backend PHP (Symfony, Slim, Laravel), avec plus de deux ans d'expérience sur des plateformes métier : SaaS, ERP et applications de bureau. J'ai mené la migration d'un backend PHP 5.6 legacy vers Symfony 7.4. Je conçois des API REST, j'automatise la génération de documents et je travaille aussi en Python (FastAPI), en Vue.js et React, et sur des pipelines NLP/OCR.",
}

// Formulaire de contact envoyé via FormSubmit (https://formsubmit.co).
// Au premier envoi, FormSubmit écrit à `person.email` pour confirmer l'adresse.
// Après confirmation, il fournit un identifiant aléatoire : le mettre dans `formSubmitId`
// pour que l'adresse email n'apparaisse plus dans le code du formulaire.
export const contactForm = {
  formSubmitId: person.email,
  maxTotalBytes: 10 * 1024 * 1024, // limite FormSubmit : 10 Mo pour l'ensemble des fichiers
  accept: '.pdf,.doc,.docx,.odt,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.png,.jpg,.jpeg,.zip',
}

// Renseigner les URL pour afficher les liens ; une entrée vide n'est pas affichée.
export const socialLinks: { label: string; url: string }[] = [
  { label: 'GitHub', url: '' },
  { label: 'LinkedIn', url: '' },
].filter((link) => link.url !== '')

export interface Project {
  slug: string
  title: string
  context?: string
  period: string
  summary: string
  contributions: { label: string; text: string }[]
  stack: string[]
  // Captures d'écran, déposées dans src/assets/projects/<slug>/ (voir le README de ce dossier).
  // `file` est le nom du fichier dans ce dossier ; `alt` décrit ce qu'on voit à l'écran.
  // Exemple : screenshots: [{ file: 'tableau-de-bord.png', alt: 'Liste des chantiers avec leur statut' }]
  screenshots?: { file: string; alt: string }[]
}

export const projects: Project[] = [
  {
    slug: 'mgp-extranet',
    title: 'MGP-Extranet : migration de PHP 5.6 vers Symfony 7.4',
    context: 'Big Dev Company',
    period: 'févr. – sept. 2026',
    summary:
      "Migration progressive du backend legacy de l'extranet MGP vers un framework moderne, pour gagner en maintenabilité, en sécurité et en performances.",
    contributions: [
      {
        label: 'Architecture',
        text: 'Refonte du backend PHP 5.6 en Symfony 7.4 avec une architecture modulaire : contrôleurs, services, injection de dépendances.',
      },
      {
        label: 'Modernisation',
        text: "Passage d'un code procédural à une approche orientée objet compatible PHP 8.4, conforme aux standards PSR.",
      },
      {
        label: 'Migration incrémentale',
        text: 'Reprise des fonctionnalités module par module, sans interruption de service.',
      },
    ],
    stack: ['PHP 5.6', 'PHP 8.4', 'Symfony 7.4', 'MySQL'],
  },
  {
    slug: 'prisme',
    title: 'PRISME et module Chantier',
    context: 'Big Dev Company',
    period: 'depuis mai 2025',
    summary:
      'Maintenance et évolution de PRISME, une plateforme SaaS de coordination sécurité et protection de la santé (CSPS) et de gestion QHSE pour le BTP et l’industrie.',
    contributions: [
      {
        label: 'API',
        text: 'API RESTful avec Slim 4, authentification, architecture modulaire avec PHP-DI, et une page proxy qui remplace l’envoi des documents en pièces jointes.',
      },
      {
        label: 'Gestion documentaire',
        text: 'Moteurs de génération de documents complexes (PDF avec mPDF, Excel et Word avec PhpOffice) pour les rapports de visite, les DIUO et les PGC.',
      },
      {
        label: 'Frontend',
        text: 'Développement de l’interface avec gestion des états dans un store.',
      },
    ],
    stack: ['PHP', 'Slim 4', 'ExtJS', 'Vue.js', 'MySQL', 'jQuery'],
  },
  {
    slug: 'mutuelle',
    title: 'ERP d’une mutuelle de prévoyance',
    context: 'Big Dev Company',
    period: 'depuis août 2025',
    summary:
      'Maintenance et évolution d’un ERP sur mesure pour une mutuelle (MGP) : adhérents, gestion documentaire et workflows métier.',
    contributions: [
      {
        label: 'Nouveaux modules',
        text: 'Gestion des emails, favoris et baux.',
      },
      {
        label: 'Maintenance',
        text: 'Correction de bugs et amélioration des fonctionnalités existantes.',
      },
      {
        label: 'Base de données',
        text: 'Gestion des migrations de schéma.',
      },
    ],
    stack: ['PHP', 'Vue.js', 'ExtJS', 'JavaScript', 'MySQL'],
  },
  {
    slug: 'appels-offres',
    title: 'Gestion des appels d’offres',
    context: 'Société de terrassement et construction',
    period: 'juin – nov. 2025',
    summary:
      'Application web et de bureau qui automatise la réponse aux appels d’offres, de l’analyse du dossier jusqu’aux pièces administratives.',
    contributions: [
      {
        label: 'Architecture',
        text: 'Monorepo avec un backend Python (FastAPI) et une interface React (Vite), packagé en application de bureau avec Electron.',
      },
      {
        label: 'NLP et OCR',
        text: 'Pipelines PyMuPDF, spaCy et Transformers pour analyser les dossiers d’appel d’offres en PDF, extraire les mots-clés et résumer le contenu.',
      },
      {
        label: 'Documents',
        text: 'Génération automatique des pièces administratives et des bordereaux de prix avec python-docx et ReportLab.',
      },
      {
        label: 'Chiffrage',
        text: 'Modules personnel, matériel et base de prix unitaires, avec calcul automatique des sous-détails de prix.',
      },
      {
        label: 'Livraison',
        text: 'Authentification JWT, gestion des rôles, exécutables Windows et Linux avec PyInstaller et Electron Builder.',
      },
    ],
    stack: ['Python', 'FastAPI', 'React', 'SQLite', 'Electron', 'spaCy'],
  },
  {
    slug: 'messagerie',
    title: 'Messagerie instantanée',
    period: 'oct. – déc. 2024',
    summary:
      'Application web de messagerie en temps réel : comptes, contacts et conversations privées avec historique.',
    contributions: [
      {
        label: 'Temps réel',
        text: 'Mises à jour poussées avec le protocole Mercure.',
      },
      {
        label: 'Comptes',
        text: 'Inscription, connexion, profils avec avatar, recherche et ajout de contacts.',
      },
    ],
    stack: ['Symfony 6', 'Mercure', 'MySQL', 'Webpack Encore'],
  },
  {
    slug: 'facturier',
    title: 'Facturier : factures et devis',
    context: 'Big Dev Company',
    period: 'juil. 2024',
    summary:
      'Outil de facturation côté client qui produit des factures et des devis imprimables, avec calcul HT, TVA et TTC en temps réel.',
    contributions: [
      {
        label: 'Architecture',
        text: 'Programmation orientée objet stricte en TypeScript, avec des interfaces qui séparent le rendu des données.',
      },
    ],
    stack: ['TypeScript', 'Bootstrap'],
  },
]

export const skillGroups: { name: string; items: string[] }[] = [
  {
    name: 'Backend',
    items: ['PHP : Symfony, Slim, Laravel, CodeIgniter', 'Python : FastAPI', 'Node.js : Express', 'Java', 'C#'],
  },
  {
    name: 'Frontend',
    items: ['TypeScript et JavaScript', 'Vue.js, React, Angular', 'ExtJS'],
  },
  {
    name: 'Bases de données',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    name: 'Documents et données',
    items: ['mPDF, PhpOffice', 'python-docx, ReportLab', 'spaCy, Transformers, OCR'],
  },
  {
    name: 'Méthode',
    items: ['Git', 'Agile et Scrum', 'Suivi des tâches et des délais', 'Travail en équipe et en autonomie'],
  },
]

export const education = [
  {
    degree: 'Master (en cours)',
    school: 'Institut Supérieur Polytechnique de Madagascar',
    period: '2025 – 2027',
  },
  {
    degree: 'Licence en informatique de gestion, génie logiciel et intelligence artificielle',
    school: 'Institut Supérieur Polytechnique de Madagascar',
    period: '2022 – 2025',
  },
  {
    degree: 'Baccalauréat scientifique',
    school: 'LMAI',
    period: '2021',
  },
]

export const languages = ['Français : intermédiaire', 'Anglais : intermédiaire']
