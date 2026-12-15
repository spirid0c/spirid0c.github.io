import type { LabProof, OrgLogo, ProjectCategory, SkillPillar, TimelineEntry } from '../types';

export const ORG_LOGOS = {
  utokyo: {
    src: '/images/logos/utokyo.webp',
    alt: { en: 'The University of Tokyo', fr: 'Université de Tokyo' },
    href: 'https://www.u-tokyo.ac.jp/en/',
    heightClass: 'h-7 sm:h-8',
  },
  dlx: {
    src: '/images/logos/dlx-design-lab.webp',
    alt: { en: 'DLX Design Lab (UTokyo IIS)', fr: 'DLX Design Lab (UTokyo IIS)' },
    href: 'https://www.designlab.ac/',
    heightClass: 'h-6 sm:h-7',
  },
  vinci2026: {
    src: '/images/logos/vinci-2026.svg',
    alt: { en: 'VINCI 2026 Symposium · Hangzhou (ACM)', fr: 'Symposium VINCI 2026 · Hangzhou (ACM)' },
    href: 'https://vinci-symp.org/',
    heightClass: 'h-7 sm:h-8',
  },
  aerodiode: {
    src: '/images/logos/aerodiode.webp',
    alt: { en: 'AeroDIODE Photonics', fr: 'AeroDIODE Photonique' },
    href: 'https://www.aerodiode.com/',
    heightClass: 'h-5 sm:h-6',
  },
  prospectia: {
    src: '/images/logos/prospectia.webp',
    alt: { en: "Prospect'iA / Solvia", fr: "Prospect'iA / Solvia" },
    darkBg: true,
    heightClass: 'h-5 sm:h-6',
  },
  ubordeaux: {
    src: '/images/logos/universite-bordeaux.webp',
    alt: { en: 'University of Bordeaux', fr: 'Université de Bordeaux' },
    href: 'https://www.u-bordeaux.fr/',
    heightClass: 'h-7 sm:h-8',
  },
  iutGeii: {
    src: '/images/logos/iut-geii-bordeaux.webp',
    alt: { en: 'IUT de Bordeaux — GEII Department', fr: 'IUT de Bordeaux — Département GEII' },
    href: 'https://www.iut.u-bordeaux.fr/',
    heightClass: 'h-5 sm:h-6',
  },
  lyceeEiffel: {
    src: '/images/logos/lycee-eiffel.webp',
    alt: { en: 'Lycée Gustave Eiffel Bordeaux', fr: 'Lycée Gustave Eiffel Bordeaux' },
    heightClass: 'h-6 sm:h-7',
  },
  eysines: {
    src: '/images/logos/ville-eysines.svg',
    alt: { en: 'City of Eysines', fr: "Ville d'Eysines" },
    heightClass: 'h-6',
  },
  talence: {
    src: '/images/logos/ville-talence.webp',
    alt: { en: 'City of Talence', fr: 'Ville de Talence' },
    heightClass: 'h-6',
  },
} satisfies Record<string, OrgLogo>;

export const INSTITUTION_STRIP_LOGOS: OrgLogo[] = [
  ORG_LOGOS.utokyo,
  ORG_LOGOS.dlx,
  ORG_LOGOS.vinci2026,
  ORG_LOGOS.aerodiode,
  ORG_LOGOS.prospectia,
  ORG_LOGOS.ubordeaux,
  ORG_LOGOS.iutGeii,
  ORG_LOGOS.lyceeEiffel,
];

export const PROFILE_LINKS = {
  email: 'louisonprevostbonnefille@gmail.com',
  linkedin: 'https://fr.linkedin.com/in/louison-pr%C3%A9vost-bonnefille-b92612379',
  github: 'https://github.com/spirid0c',
  cvEn: '/cv/Louison_Prevost-Bonnefille_CV_EN.pdf',
  cvFr: '/cv/Louison_Prevost-Bonnefille_CV_FR.pdf',
  utokyoProject: 'https://www.designlab.ac/raindrops-journey',
  maformationInterview: 'https://www.maformationimmo.fr/itw-prospectia-immobilier-2-0-prevost/',
};

export const UI_COPY = {
  nav: {
    home: { en: 'Home', fr: 'Accueil' },
    projects: { en: 'Projects', fr: 'Projets' },
    trajectory: { en: 'Background', fr: 'Parcours' },
    competencies: { en: 'Skills', fr: 'Compétences' },
    vision: { en: 'MSc Focus', fr: 'Projet MSc' },
    contact: { en: 'Contact', fr: 'Contact' },
    downloadCv: { en: 'CV', fr: 'CV' },
  },
  hero: {
    eyebrow: {
      en: 'European MSc Applicant · Tech Entrepreneurship · Management of Tech · Product Design',
      fr: 'Candidat MSc Europe · Entrepreneuriat Tech · Management de la Techno · Design Produit',
    },
    headlinePrefix: {
      en: 'Systems Architect &',
      fr: 'Architecte Systèmes &',
    },
    headlineAccent: {
      en: 'End-to-End Builder.',
      fr: 'Concepteur Produit.',
    },
    description: {
      en: 'Embedded electronics, RF systems, 3D WebGL, and B2B product engineering—from The University of Tokyo’s DLX Design Lab to ACM-exhibited work and paying SaaS clients.',
      fr: "Électronique embarquée, systèmes RF, WebGL 3D et entrepreneuriat B2B — du DLX Design Lab de l'Université de Tokyo à une exposition ACM et de vrais clients SaaS.",
    },
    ctaProjects: { en: 'Enter 3D Gallery', fr: 'Entrer dans la galerie 3D' },
    ctaCv: { en: 'Download CV (EN)', fr: 'Télécharger le CV (FR)' },
    showcaseTag: {
      en: 'ACM VINCI 2026 · HANGZHOU',
      fr: 'ACM VINCI 2026 · HANGZHOU',
    },
    showcaseCaption: {
      en: 'Moisture Commons (#182) — First-author interactive installation built at The University of Tokyo.',
      fr: "Moisture Commons (#182) — Installation interactive en 1er auteur conçue à l'Université de Tokyo.",
    },
    affiliationsLabel: {
      en: 'Universities, Labs & Companies',
      fr: 'Universités, Laboratoires & Entreprises',
    },
  },
  impactStrip: [
    {
      value: '1st Author',
      label: { en: 'ACM VINCI 2026 (16 / 65)', fr: 'ACM VINCI 2026 (16 / 65)' },
    },
    {
      value: 'UTokyo IIS',
      label: { en: 'DLX Design Lab Intern · Japan', fr: 'Stagiaire DLX Design Lab · Japon' },
    },
    {
      value: 'Co-Founder',
      label: { en: "Prospect'iA SaaS · IAD & BSK", fr: "SaaS Prospect'iA · IAD & BSK" },
    },
    {
      value: 'AeroDIODE',
      label: { en: 'Incoming Photonics Intern 2027', fr: 'Stage Photonique 2027 (Bègles)' },
    },
  ],
  projectsSection: {
    eyebrow: { en: 'SELECTED CASE STUDIES', fr: 'ÉTUDES DE CAS SÉLECTIONNÉES' },
    title: {
      en: 'Selected Engineering & Innovation Work',
      fr: 'Projets Phares — Ingénierie & Innovation',
    },
    subtitle: {
      en: 'Click any project for the full architecture, engineering trade-offs, test results, and photo gallery.',
      fr: "Cliquez sur un projet pour accéder à l'architecture complète, aux arbitrages techniques, aux résultats et à la galerie.",
    },
    readCaseStudy: { en: 'Open case study', fr: "Ouvrir l'étude" },
    featuredLabel: { en: 'FEATURED', fr: 'PROJET PHARE' },
    juryLensLabel: { en: 'MSc Jury Lens', fr: 'Perspective Jury MSc' },
    juryLenses: [
      {
        id: 'all' as const,
        code: { en: 'Full Profile', fr: 'Vue Complète' },
        headline: { en: '', fr: '' },
      },
      {
        id: 'iem' as const,
        code: { en: 'MoT · Project & Ops', fr: 'MoT · Projet & Opérations' },
        headline: {
          en: 'Highlighting ISO 9001 V-model discipline, V&V qualification, AeroDIODE industrial photonics, FMEA reliability, and client-spec delivery.',
          fr: 'Mise en avant du cycle en V ISO 9001, de la qualification V&V, du stage AeroDIODE, de la sûreté AMDEC et du pilotage cahier des charges.',
        },
      },
      {
        id: 'sdm' as const,
        code: { en: 'Product & Interaction', fr: 'Design Produit & IHM' },
        headline: {
          en: 'Highlighting end-to-end cyber-physical prototyping linking tangible hardware, parametric CAD, robotics, user testing, and 3D WebGL interfaces.',
          fr: 'Mise en avant du prototypage cyber-physique reliant matériel tangible, CAO paramétrique, robotique, tests utilisateurs et IHM WebGL 3D.',
        },
      },
      {
        id: 'tmi' as const,
        code: { en: 'Tech Entrepreneurship', fr: 'Entrepreneuriat Tech' },
        headline: {
          en: 'Highlighting B2B SaaS commercialization (Prospect’iA paying clients), interdisciplinary UTokyo DLX collaboration, and ACM international exhibition.',
          fr: 'Mise en avant de la commercialisation SaaS B2B (clients payants Prospect’iA), de la collaboration R&D à UTokyo DLX et de l’exposition ACM.',
        },
      },
    ],
    filters: [
      { id: 'all' as const, label: { en: 'All (9)', fr: 'Tous (9)' } },
      { id: 'interactive-research' as ProjectCategory, label: { en: 'Research & HMI', fr: 'Recherche & IHM' } },
      { id: 'product-venture' as ProjectCategory, label: { en: 'Product & Venture', fr: 'Produit & Venture' } },
      { id: 'rf-robotics' as ProjectCategory, label: { en: 'RF & Robotics', fr: 'RF & Robotique' } },
      { id: 'systems-hardware' as ProjectCategory, label: { en: 'Systems & Hardware', fr: 'Systèmes & Hardware' } },
    ],
  },
  trajectorySection: {
    eyebrow: { en: 'BACKGROUND & INTERNATIONAL EXPOSURE', fr: 'PARCOURS & DIMENSION INTERNATIONALE' },
    title: {
      en: 'Experience, Research & Education',
      fr: 'Expériences, Recherche & Formation',
    },
    colExperience: { en: 'Industry, Research & Venture', fr: 'Industrie, Recherche & Entrepreneuriat' },
    colEducation: { en: 'Education & Certifications', fr: 'Formation & Responsabilités' },
    endorsementQuote:
      '“He not only created a project website (oc-1.vercel.app) but also developed a physical control interface and its housing, which was a new challenge for him... His contributions and overall work ethic consistently exceeded the typical expectations for an intern student.”',
    endorsementAuthor: 'Hyunjung Kim',
    endorsementRole: {
      en: 'Internship Supervisor, DLX Design Lab · Institute of Industrial Science, The University of Tokyo (countersigned by Prof. Miles Pennington, Co-Director · June 2026)',
      fr: 'Maître de stage, DLX Design Lab · Institute of Industrial Science, Université de Tokyo (contresigné par le Prof. Miles Pennington, Co-directeur · juin 2026)',
    },
    viewRelated: { en: 'Case study', fr: 'Étude de cas' },
  },
  competenciesSection: {
    eyebrow: { en: 'SYSTEMS CAPABILITIES & VERIFIED PROOFS', fr: 'COMPÉTENCES SYSTÈME & PREUVES VÉRIFIÉES' },
    title: {
      en: 'Four Engineering & Innovation Pillars',
      fr: "Quatre Pôles d'Ingénierie & d'Innovation",
    },
    labsToggleOpen: {
      en: 'Hide supporting metrology & reliability labs (4)',
      fr: 'Masquer les travaux complémentaires de labo (4)',
    },
    labsToggleClosed: {
      en: 'View supporting metrology & reliability labs (FMEA, SCPI, VNA, STM32)',
      fr: 'Voir les travaux complémentaires de labo (AMDEC, SCPI, VNA, STM32)',
    },
  },
  visionSection: {
    eyebrow: { en: 'MSC PROJECTION · FALL 2027', fr: 'PROJECTION MSC · RENTRÉE 2027' },
    title: {
      en: 'From Hands-On Engineering to Technology, Product & Venture Leadership',
      fr: "De l'Ingénierie Terrain au Pilotage de Technologies, Produits & Ventures",
    },
    paragraph: {
      en: 'Designing verified KiCad PCBs, matching a 144 MHz antenna, shipping a 60 FPS WebGL climate installation at The University of Tokyo, and signing paying B2B SaaS clients taught me a clear lesson: technical execution creates lasting value only when connected to user needs, system reliability, and market strategy. For Fall 2027, I am applying to European MSc programmes at the intersection of engineering, business, and product design to scale this foundation into complex technology ventures and industrial innovation.',
      fr: "Concevoir des PCB KiCad vérifiés, adapter une antenne 144 MHz, livrer une installation WebGL 60 FPS à l'Université de Tokyo et signer des clients B2B payants m'ont appris une chose essentielle : la rigueur technique ne crée de valeur durable que lorsqu'elle s'articule avec l'usage, la fiabilité industrielle et le marché. Pour la rentrée 2027, je vise un MSc européen à l'interface ingénierie, business et design produit afin d'amplifier ce socle au service de projets technologiques ambitieux.",
    },
    targetTracks: [
      {
        num: '01',
        code: { en: 'Tech Entrepreneurship & Venture Design', fr: 'Entrepreneuriat Tech & Venture Design' },
        programs: 'KTH · Chalmers · Lund · Aalto IDBM · TUM · AAU',
        fit: {
          en: "Proven venture initiative from Year 1 (H&L Web Design → Prospect'iA B2B SaaS with paying real-estate clients), customer discovery, rapid prototyping under uncertainty, and interdisciplinary R&D collaboration.",
          fr: "Initiative entrepreneuriale prouvée dès la 1re année (H&L Web Design → SaaS B2B Prospect'iA avec clients payants), validation terrain, prototypage rapide sous incertitude et travail pluridisciplinaire.",
        },
        proofs: [
          { label: { en: "Prospect'iA / Solvia", fr: "Prospect'iA / Solvia" }, slug: 'prospectia-solvia' },
          { label: { en: 'H&L Web Design', fr: 'H&L Web Design' }, slug: 'hl-web-design' },
        ],
      },
      {
        num: '02',
        code: { en: 'Management of Technology, Project & Ops', fr: 'Management de la Techno, Projet & Ops' },
        programs: 'TU Delft MoT · NTNU · UiS · Twente · Groningen · Aarhus',
        fit: {
          en: 'Engineering foundation in ISO 9001 V-Model governance, FMEA reliability, RF/hardware V&V testing, quantitative data pipelines, and incoming industrial photonics integration at AeroDIODE.',
          fr: 'Socle technique en cycle en V ISO 9001, sûreté AMDEC/FMEA, essais V&V RF/hardware, pipelines de données quantitatifs et intégration photonique industrielle chez AeroDIODE.',
        },
        proofs: [
          { label: { en: 'JRC Embedded PCB', fr: 'PCB Embarqué JRC' }, slug: 'jrc-module-joueur' },
          { label: { en: 'SEAP-GRAVES Radar', fr: 'Radar Passif GRAVES' }, slug: 'seap-graves-radar' },
        ],
      },
      {
        num: '03',
        code: { en: 'Digital & Cyber-Physical Product Design', fr: 'Design Produit Digital & Cyber-Physique' },
        programs: 'SDU Kolding · Politecnico di Milano · Aalto IDBM · TU Delft',
        fit: {
          en: 'End-to-end tangible prototyping combining Onshape parametric CAD, embedded sensors, 60 FPS WebGL interfaces, and live public user testing across Tokyo (Komaba/Kashiwa) and Hangzhou (ACM VINCI #182).',
          fr: 'Prototypage tangible complet mêlant CAO paramétrique Onshape, capteurs embarqués, interfaces WebGL 60 FPS et tests publics en conditions réelles à Tokyo (Komaba/Kashiwa) et Hangzhou (ACM VINCI #182).',
        },
        proofs: [
          { label: { en: 'Moisture Commons', fr: 'Moisture Commons' }, slug: 'moisture-commons' },
          { label: { en: '5-DOF Robotic Hand', fr: 'Main Robotisée 5 DOF' }, slug: 'robotic-hand-5dof' },
        ],
      },
    ],
    photoCaption: {
      en: 'Komaba Research Campus Open House · The University of Tokyo (June 2026)',
      fr: "Komaba Research Campus Open House · Université de Tokyo (juin 2026)",
    },
    languagesInline: {
      en: 'French (Native) · English (Fluent — UTokyo & ACM working language) · Spanish (Conversational) · Mobile across Europe (Fall 2027)',
      fr: 'Français (Natif) · Anglais (Courant — langue de travail UTokyo & ACM) · Espagnol (Bon niveau) · Mobile en Europe (Rentrée 2027)',
    },
  },
  contactSection: {
    eyebrow: { en: 'CONTACT & RESUME', fr: 'CONTACT & CV' },
    title: {
      en: 'Let’s Connect',
      fr: 'Échangeons',
    },
    subtitle: {
      en: 'Available for MSc admissions interviews, research collaborations, or engineering inquiries. Based in Bordeaux — internationally mobile for Fall 2027.',
      fr: 'Disponible pour un entretien d’admission MSc, un échange académique ou un projet d’ingénierie. Basé à Bordeaux — mobile à l’international pour 2027.',
    },
    copyEmail: { en: 'Copy email', fr: "Copier l'email" },
    copied: { en: 'Copied!', fr: 'Copié !' },
    sendEmail: { en: 'Email me', fr: 'Envoyer un email' },
    downloadEn: { en: 'Resume (EN)', fr: 'CV (EN)' },
    downloadFr: { en: 'Resume (FR)', fr: 'CV (FR)' },
  },
  caseStudy: {
    backToProjects: { en: 'All Projects', fr: 'Tous les projets' },
    role: { en: 'Role', fr: 'Rôle' },
    organization: { en: 'Context', fr: 'Cadre' },
    location: { en: 'Location', fr: 'Lieu' },
    timeframe: { en: 'Timeline', fr: 'Période' },
    techStack: { en: 'Key Stack', fr: 'Stack Clé' },
    sec01: { en: '01 · Context', fr: '01 · Contexte' },
    sec02: { en: '02 · Architecture', fr: '02 · Architecture' },
    sec03: { en: '03 · Decisions', fr: '03 · Décisions' },
    sec04: { en: '04 · Impact', fr: '04 · Impact' },
    sec05: { en: '05 · Gallery', fr: '05 · Galerie' },
    sec01Full: { en: '01 · Context & Problem', fr: '01 · Contexte & Problème' },
    sec02Full: { en: '02 · System Approach & Architecture', fr: '02 · Approche Système & Architecture' },
    sec03Full: { en: '03 · My Role & Key Engineering Decisions', fr: '03 · Mon Rôle & Décisions Clés' },
    sec04Full: { en: '04 · Results, Impact & MSc Relevance', fr: '04 · Résultats, Impact & Apport MSc' },
    sec05Full: { en: '05 · Visual & Media Gallery', fr: '05 · Galerie Visuelle Légendée' },
    tradeoffLabel: { en: 'Engineering Trade-off', fr: 'Arbitrage Technique' },
    outcomeLabel: { en: 'Validated Outcome', fr: 'Résultat Validé' },
    transferableTitle: { en: 'Transferable Value for MSc Programs', fr: 'Compétences Transférables en MSc' },
    clickToExpand: { en: 'Expand', fr: 'Agrandir' },
    prevProject: { en: 'Previous', fr: 'Précédent' },
    nextProject: { en: 'Next', fr: 'Suivant' },
  },
  footer: {
    tagline: {
      en: 'Systems Engineering & Innovation Portfolio · Bordeaux, France',
      fr: 'Portfolio Ingénierie Système & Innovation · Bordeaux, France',
    },
    backToTop: { en: 'Top', fr: 'Haut' },
  },
} as const;

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    period: { en: 'Feb – Jun 2027', fr: 'Févr. – Juin 2027' },
    kind: 'experience',
    upcoming: true,
    badge: { en: 'UPCOMING · PHOTONICS', fr: 'À VENIR · PHOTONIQUE' },
    title: {
      en: 'Optoelectronics & R&D Support Intern',
      fr: 'Stagiaire Optoélectronique & Support R&D',
    },
    organization: { en: 'AeroDIODE (SAS)', fr: 'AeroDIODE (SAS)' },
    logos: [ORG_LOGOS.aerodiode],
    mscTracks: ['iem', 'sdm'],
    location: { en: 'Bègles, France', fr: 'Bègles, France' },
    summary: {
      en: '16-week final-year internship: optical fiber splicing, PCB rework, optoelectronic module integration, system qualification, and R&D characterization.',
      fr: 'Stage fin de BUT3 (16 sem.) : soudures optiques, reprises cartes électroniques, intégration de modules optoélectroniques, tests système et mesures R&D.',
    },
    highlights: [],
  },
  {
    period: { en: 'Nov 2026', fr: 'Nov. 2026' },
    kind: 'exhibition',
    badge: { en: 'ACM EXHIBITION · 1ST AUTHOR', fr: 'EXPOSITION ACM · 1ER AUTEUR' },
    title: {
      en: 'VINCI 2026 Art & Media Gallery',
      fr: 'VINCI 2026 Art & Media Gallery',
    },
    organization: { en: 'Tianmuli Gallery · ACM ICPS Proceedings', fr: 'Galerie Tianmuli · Actes ACM ICPS' },
    logos: [ORG_LOGOS.vinci2026, ORG_LOGOS.utokyo, ORG_LOGOS.dlx],
    mscTracks: ['tmi', 'sdm'],
    location: { en: 'Hangzhou, China', fr: 'Hangzhou, Chine' },
    summary: {
      en: 'Peer-reviewed selection (16/65 works exhibited, 24.6%) as First Author for Moisture Commons (Univ. of Bordeaux × UTokyo × Lingnan Univ.).',
      fr: 'Sélection par comité de lecture (16/65 œuvres exposées, 24,6 %) en 1er auteur pour Moisture Commons (Univ. Bordeaux × UTokyo × Lingnan).',
    },
    highlights: [],
    relatedSlug: 'moisture-commons',
  },
  {
    period: { en: 'Apr – Jun 2026', fr: 'Avr. – Juin 2026' },
    kind: 'experience',
    badge: { en: 'RESEARCH INTERNSHIP · JAPAN', fr: 'STAGE RECHERCHE · JAPON' },
    title: {
      en: 'Research & Cyber-Physical Systems Intern',
      fr: 'Stagiaire Recherche & Systèmes Cyber-Physiques',
    },
    organization: { en: 'The University of Tokyo · IIS, DLX Design Lab', fr: 'Université de Tokyo · IIS, DLX Design Lab' },
    logos: [ORG_LOGOS.utokyo, ORG_LOGOS.dlx],
    mscTracks: ['sdm', 'tmi'],
    location: { en: 'Tokyo, Japan', fr: 'Tokyo, Japon' },
    summary: {
      en: 'Built a 60 FPS Three.js climate globe + Onshape/ATmega328P tangible HMI with the Yoshimura Climate Lab; demonstrated at Komaba Open Campus.',
      fr: 'Développement d’un globe climatique Three.js 60 FPS + pupitre IHM Onshape/ATmega328P avec le Yoshimura Lab ; démo au Komaba Open Campus.',
    },
    highlights: [],
    relatedSlug: 'moisture-commons',
  },
  {
    period: { en: 'Sep 2025 – Feb 2026', fr: 'Sept. 2025 – Févr. 2026' },
    kind: 'venture',
    badge: { en: 'VENTURE · B2B SAAS', fr: 'VENTURE · SAAS B2B' },
    title: {
      en: "Co-Founder & Technical Lead — Prospect'iA",
      fr: "Co-fondateur & Lead Tech — Prospect'iA",
    },
    organization: { en: 'Solvia (Micro-Enterprise)', fr: 'Solvia (Micro-entreprise)' },
    logos: [ORG_LOGOS.prospectia],
    mscTracks: ['tmi', 'iem'],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    summary: {
      en: 'Built and commercialized a PropTech AI prospecting SaaS (Chrome MV3, LLM scoring, CRM); signed paying clients (IAD, BSK) and featured in MaFormationImmo.',
      fr: 'Création et commercialisation d’un SaaS IA immobilier (Chrome MV3, scoring LLM, CRM) ; clients payants (IAD, BSK) et interview MaFormationImmo.',
    },
    highlights: [],
    relatedSlug: 'prospectia-solvia',
  },
  {
    period: { en: '2024 – 2025', fr: '2024 – 2025' },
    kind: 'venture',
    badge: { en: 'VENTURE · WEB STUDIO', fr: 'VENTURE · STUDIO WEB' },
    title: {
      en: 'Founder — H&L Web Design',
      fr: 'Fondateur — H&L Web Design',
    },
    organization: { en: 'H&L Web Design (Independent Activity)', fr: 'H&L Web Design (Activité Indépendante)' },
    mscTracks: ['tmi', 'iem'],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    summary: {
      en: 'Independently prospected local SMBs and hand-crafted custom WordPress & Webflow websites (pre-AI era) for several paying clients during Year 1 of BUT GEII.',
      fr: 'Prospection de PME/commerces locaux et création manuelle sur mesure de sites WordPress & Webflow (sans IA) pour plusieurs clients payants dès la 1re année de BUT GEII.',
    },
    highlights: [],
    relatedSlug: 'hl-web-design',
  },
  {
    period: { en: '2024 – 2027', fr: '2024 – 2027' },
    kind: 'education',
    badge: { en: 'B.SC. / 180 ECTS', fr: 'BAC+3 / 180 ECTS' },
    title: {
      en: 'BUT GEII — Electrical Engineering & Industrial Computing',
      fr: 'BUT GEII — Génie Électrique & Informatique Industrielle',
    },
    organization: { en: 'IUT de Bordeaux (Electronics & Embedded Systems Track)', fr: 'IUT de Bordeaux (Parcours ESE)' },
    logos: [ORG_LOGOS.iutGeii],
    mscTracks: ['iem', 'sdm'],
    location: { en: 'Gradignan, France', fr: 'Gradignan, France' },
    summary: {
      en: 'ISO 9001 V-Model hardware engineering, KiCad PCB, RF & SDR systems, industrial computing, and FMEA reliability engineering.',
      fr: 'Cycle en V ISO 9001, PCB KiCad, systèmes RF/SDR, informatique industrielle et sûreté de fonctionnement (AMDEC/FMEA).',
    },
    highlights: [],
  },
  {
    period: { en: '2024 – 2026', fr: '2024 – 2026' },
    kind: 'education',
    badge: { en: 'PARALLEL DIPLOMA', fr: 'DOUBLE CURSUS' },
    title: {
      en: 'University Diploma (DU) in Robotics',
      fr: 'Diplôme Universitaire (DU) en Robotique',
    },
    organization: { en: 'University of Bordeaux', fr: 'Université de Bordeaux' },
    logos: [ORG_LOGOS.ubordeaux],
    mscTracks: ['sdm'],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    summary: {
      en: 'Autonomous mobile navigation (Raspberry Pi / LIDAR), 6-axis kinematics (RoboDK), embedded C++/Python, and PyTorch foundations.',
      fr: 'Navigation autonome (Raspberry Pi / LIDAR), cinématique 6 axes (RoboDK), C++/Python embarqué et initiation PyTorch.',
    },
    highlights: [],
    relatedSlug: 'autonomous-robotics',
  },
  {
    period: { en: 'Summers 2024 & 2025', fr: 'Étés 2024 & 2025' },
    kind: 'leadership',
    badge: { en: 'SAFETY & PROTOCOLS', fr: 'SÉCURITÉ & PROTOCOLES' },
    title: {
      en: 'Certified Aquatic Lifeguard (BNSSA / PSE2)',
      fr: 'Surveillant-Sauveteur Diplômé (BNSSA / PSE2)',
    },
    organization: { en: 'Municipal Pools of Eysines & Talence', fr: 'Piscines Municipales d’Eysines & Talence' },
    logos: [ORG_LOGOS.eysines, ORG_LOGOS.talence],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    summary: {
      en: 'Public safety accountability, strict operational protocol enforcement, and emergency response under pressure.',
      fr: 'Prévention des risques, application rigoureuse des protocoles et intervention d’urgence sous pression.',
    },
    highlights: [],
  },
  {
    period: { en: '2020 – 2024', fr: '2020 – 2024' },
    kind: 'education',
    badge: { en: 'HONORS · MENTION BIEN', fr: 'MENTION BIEN' },
    title: {
      en: 'French Scientific Baccalauréat (Maths & Physics)',
      fr: 'Baccalauréat Général (Maths & Physique-Chimie)',
    },
    organization: { en: 'Lycée Gustave Eiffel', fr: 'Lycée Gustave Eiffel' },
    logos: [ORG_LOGOS.lyceeEiffel],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    summary: {
      en: 'Graduated with Honors in Mathematics and Physics.',
      fr: 'Obtenu avec Mention Bien (spécialités Mathématiques et Physique-Chimie).',
    },
    highlights: [],
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    code: '01',
    title: { en: 'Hardware, RF & Embedded Systems', fr: 'Hardware, RF & Systèmes Embarqués' },
    subtitle: { en: 'PCB · Microcontrollers · SDR Metrology', fr: 'PCB · Microcontrôleurs · Métrologie SDR' },
    mscTracks: ['sdm', 'iem'],
    groups: [
      {
        label: { en: 'Core Stack', fr: 'Socle Clé' },
        items: [
          'KiCad 2-Layer SMD PCB Design, DRC & Gerber Production',
          'ATmega328P (AVR) & STM32 (CubeMX, Hardware Timers, UART/I2C)',
          'Coherent SDR & RF Hardware (KrakenSDR, HackRF One, USRP, RTL-SDR)',
          'Antenna Simulation & Impedance Matching (MMANA-GAL, USimmics)',
          'VNA Metrology (S11 / S21, Smith Chart, SOL Calibration, Coax TDR)',
        ],
      },
    ],
    proofs: [
      {
        label: { en: 'SEAP-GRAVES Passive Radar', fr: 'Radar Passif SEAP-GRAVES' },
        metric: '143.05 MHz · 5-Ch PDOA',
        slug: 'seap-graves-radar',
      },
      {
        label: { en: 'JRC Player Module PCB', fr: 'PCB Module Joueur JRC' },
        metric: '2-Layer SMD · V&V Verified',
        slug: 'jrc-module-joueur',
      },
    ],
  },
  {
    code: '02',
    title: { en: 'Applied Math, DSP & Software', fr: 'Maths Appliquées, DSP & Logiciel' },
    subtitle: { en: 'Signal Processing · 3D WebGL · Full-Stack', fr: 'Traitement Signal · WebGL 3D · Full-Stack' },
    mscTracks: ['sdm', 'tmi'],
    groups: [
      {
        label: { en: 'Core Stack', fr: 'Socle Clé' },
        items: [
          'Python Scientific Stack (NumPy, Matplotlib, PyTorch, SCPI Automation)',
          'Digital Signal Processing (I/Q Demodulation, Filtering, GNU Radio)',
          '3D Geodesic Math & Real-Time WebGL Rendering (Three.js, TypeScript)',
          'Web Applications, React, Tailwind CSS, Chrome Extensions (MV3) & CI/CD',
          'Embedded C/C++, Non-Blocking State Machines & Web Serial API',
        ],
      },
    ],
    proofs: [
      {
        label: { en: 'Moisture Commons (UTokyo)', fr: 'Moisture Commons (UTokyo)' },
        metric: '60 FPS WebGL · IsoGSM',
        slug: 'moisture-commons',
      },
      {
        label: { en: '433 MHz HackRF Security Bench', fr: 'Banc Sécurité RF 433 MHz' },
        metric: 'I/Q DSP · OOK Replay',
        slug: 'hackrf-433mhz-bench',
      },
    ],
  },
  {
    code: '03',
    title: { en: 'Product Prototyping, CAD & Robotics', fr: 'Prototypage Produit, CAO & Robotique' },
    subtitle: { en: 'Parametric CAD · Tangible HMI · Mechatronics', fr: 'CAO Paramétrique · IHM Tangible · Mécatronique' },
    mscTracks: ['sdm', 'iem'],
    groups: [
      {
        label: { en: 'Core Stack', fr: 'Socle Clé' },
        items: [
          'Onshape Parametric 3D CAD & Tolerance Engineering (Kerf Compensation)',
          'Rapid Fabrication: Laser Cutting (PMMA), FDM 3D Printing & SMD Assembly',
          'Tangible Human-Machine Interfaces & Public Exhibition Ergonomics',
          'Robotic Kinematics (RoboDK 6-Axis, 5-DOF Tendon Actuation)',
          'Autonomous Navigation (LIDAR, IR/IMU Sensor Fusion, Control Loops)',
        ],
      },
    ],
    proofs: [
      {
        label: { en: '5-DOF Robotic Hand', fr: 'Main Robotisée 5 DOF' },
        metric: 'Onshape CAD · Tendon Drive',
        slug: 'robotic-hand-5dof',
      },
      {
        label: { en: 'Autonomous Robotics (DU)', fr: 'Robotique Autonome (DU)' },
        metric: 'LIDAR · Non-Blocking FSM',
        slug: 'autonomous-robotics',
      },
    ],
  },
  {
    code: '04',
    title: { en: 'Technology Management, Reliability & Venture', fr: 'Management Techno, Fiabilité & Venture' },
    subtitle: { en: 'V-Model · FMEA · B2B Commercialization', fr: 'Cycle en V · Fiabilité · Commercialisation B2B' },
    mscTracks: ['iem', 'tmi'],
    groups: [
      {
        label: { en: 'Core Stack', fr: 'Socle Clé' },
        items: [
          'ISO 9001 V-Model Governance, Requirements Engineering & Formal V&V',
          'Multi-Criteria Architecture Trade-Offs & Stage-Gate Reviews',
          'Reliability Engineering: FMEA, Probabilistic Fault Trees & Maintenance Plans',
          'B2B Product Discovery, Customer Validation, Pricing & Stripe Billing',
          'Cross-Cultural Collaboration (Engineering × Design × Climate Science)',
        ],
      },
    ],
    proofs: [
      {
        label: { en: "Prospect'iA / Solvia SaaS", fr: "SaaS Prospect'iA / Solvia" },
        metric: 'Paying Clients · IAD & BSK',
        slug: 'prospectia-solvia',
      },
      {
        label: { en: 'H&L Web Design Studio', fr: 'Studio H&L Web Design' },
        metric: 'B2B Scoping · Delivery',
        slug: 'hl-web-design',
      },
    ],
  },
];

export const LAB_PROOFS: LabProof[] = [
  {
    tag: 'RELIABILITY · FMEA',
    title: { en: 'FMEA Criticality, Fault Trees & Maintenance Planning', fr: 'Analyse FMEA/AMDEC, Arbres de Défaillances & Maintenance' },
    tools: 'Arbre Analyst · Probabilistic Reliability · Preventive Scheduling',
    detail: {
      en: 'Failure-mode criticality study on an industrial Buhler press, probabilistic fault-tree modeling, and preventive maintenance scheduling.',
      fr: 'Analyse de criticité sur presse industrielle Buhler, modélisation probabiliste par arbres de défaillances et planification de maintenance préventive.',
    },
  },
  {
    tag: 'INSTRUMENTATION',
    title: { en: 'Automated SCPI Test Bench (Python)', fr: 'Banc de Mesures SCPI Automatisé (Python)' },
    tools: 'Python · PyVISA · Keysight 34460A · Siglent SDG1032X',
    detail: {
      en: 'Automated USB/VISA instrument discovery, voltage/current logging, and scripted frequency sweeps on laboratory bench equipment.',
      fr: 'Découverte USB/VISA automatisée et pilotage Python d’un multimètre Keysight 34460A et d’un GBF Siglent SDG1032X pour balayages en fréquence.',
    },
  },
  {
    tag: 'RF METROLOGY',
    title: { en: 'VHF Cavity Filter VNA & Coax TDR Analysis', fr: 'Filtre Cavité VHF (VNA) & Réflectométrie TDR' },
    tools: 'TRVNA (SOL Calibration) · USimmics · Smith Chart',
    detail: {
      en: 'Measured S21/S11 (20–200 MHz), extracted lumped LC circuit equivalents, and ran time-domain stub reflectometry.',
      fr: 'Relevés VNA S21/S11 (20–200 MHz), extraction du modèle LC équivalent sous USimmics et mesures TDR de propagation.',
    },
    image: '/images/rf-vna-smith.webp',
    imageAlt: {
      en: 'VNA S21 transmission, S11 Smith chart, and USimmics lumped LC circuit model of a VHF filter',
      fr: 'Mesures VNA S21, abaque de Smith S11 et schéma équivalent LC sous USimmics d’un filtre VHF',
    },
  },
  {
    tag: 'EMBEDDED & IOT',
    title: { en: 'Hardware-Timer IMU & STM32 LoRa Telemetry Node', fr: 'IMU sous Interruptions & Nœud LoRa STM32' },
    tools: 'STM32CubeMX · Hardware Timers · BME280 · RFM95 LoRa',
    detail: {
      en: 'Low-level IMU register acquisition via hardware interrupts for tilt estimation, plus STM32 environmental LoRa telemetry integration.',
      fr: 'Acquisition registres IMU par interruptions matérielles pour estimation d’inclinaison et intégration d’une station IoT STM32/LoRa.',
    },
  },
];
