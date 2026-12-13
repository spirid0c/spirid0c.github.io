import type { CaseStudy } from '../types';
import { ORG_LOGOS } from './siteContent';

export const CASE_STUDIES: CaseStudy[] = [
  // =========================================================================
  // 01. MOISTURE COMMONS — UNIVERSITY OF TOKYO & VINCI 2026 HANGZHOU
  // =========================================================================
  {
    slug: 'moisture-commons',
    rank: '01',
    featured: true,
    category: 'interactive-research',
    secondaryCategories: ['systems-hardware'],
    categoryLabel: {
      en: 'Interactive & Research · Systems & Hardware',
      fr: 'Recherche & IHM · Systèmes & Hardware',
    },
    year: '2026',
    status: {
      en: 'Published & Exhibited (Tokyo · Hangzhou)',
      fr: 'Publié & Exposé (Tokyo · Hangzhou)',
    },
    title: {
      en: "Moisture Commons: Raindrop's Journey Across the Globe",
      fr: "Moisture Commons : Le Voyage Planétaire de l'Eau Atmosphérique",
    },
    shortTitle: {
      en: 'Moisture Commons (UTokyo & VINCI 2026)',
      fr: 'Moisture Commons (UTokyo & VINCI 2026)',
    },
    subtitle: {
      en: 'First-author ACM-exhibited 3D climate data visualization engine and custom tangible HMI console built at The University of Tokyo’s DLX Design Lab.',
      fr: "Moteur 3D WebGL de visualisation climatique et pupitre IHM tangible conçus au DLX Design Lab de l'Université de Tokyo, exposés et publiés en 1er auteur à ACM VINCI 2026.",
    },
    cardSummary: {
      en: 'Transformed static 2D IsoGSM isotopic climate datasets into a 60 FPS interactive WebGL globe paired with a laser-cut ATmega328P tangible console. Exhibited at UTokyo Komaba, Kashiwa, and VINCI 2026 Art Gallery in Hangzhou (16/65 accepted).',
      fr: 'Refonte de trames climatiques isotopiques IsoGSM 2D en simulation WebGL 3D à 60 FPS couplée à un pupitre IHM ATmega328P découpé laser. Exposé à UTokyo Komaba, Kashiwa et à VINCI 2026 à Hangzhou (16 œuvres retenues sur 65).',
    },
    organization: {
      en: 'The University of Tokyo (IIS · DLX Design Lab & Yoshimura Lab)',
      fr: 'Université de Tokyo (IIS · DLX Design Lab & Yoshimura Lab)',
    },
    logos: [ORG_LOGOS.utokyo, ORG_LOGOS.dlx, ORG_LOGOS.vinci2026],
    location: { en: 'Tokyo, Japan → Hangzhou, China', fr: 'Tokyo, Japon → Hangzhou, Chine' },
    role: {
      en: 'First Author · Full-Stack 3D, Embedded HMI & CAD Engineer',
      fr: 'Premier Auteur · Ingénieur 3D WebGL, IHM Embarquée & CAO',
    },
    duration: {
      en: 'Apr – Jun 2026 (Internship) + Oct – Nov 2026 (VINCI Edition)',
      fr: 'Avr. – Juin 2026 (Stage) + Oct. – Nov. 2026 (Édition VINCI)',
    },
    coverImage: '/images/moisture-vinci-hangzhou.webp',
    coverAlt: {
      en: "Visitors interacting with Raindrop's Journey Across the Globe (#182) at the VINCI 2026 Art & Media Gallery in Tianmuli, Hangzhou",
      fr: "Visiteurs interagissant avec Raindrop's Journey Across the Globe (#182) à la galerie VINCI 2026 à Tianmuli, Hangzhou",
    },
    stack: [
      'Three.js / WebGL',
      'Vanilla JS (FSM)',
      'Web Serial API',
      'ATmega328P (UART)',
      'Onshape 3D CAD',
      'Laser Cutting (PMMA)',
      'IsoGSM Climate Data',
      'Git / Vercel CI/CD',
    ],
    cardHighlights: [
      { en: '1st Author · ACM VINCI 2026 (16/65 accepted)', fr: '1er Auteur · ACM VINCI 2026 (16/65 retenues)' },
      { en: '60 FPS WebGL + Custom ATmega328P Console', fr: 'WebGL 60 FPS + Pupitre IHM ATmega328P' },
      { en: '3 International Showcases (JP & CN)', fr: '3 Expositions Internationales (JP & CN)' },
    ],
    metrics: [
      { value: '16 / 65', label: { en: 'VINCI 2026 Acceptance (24.6%)', fr: 'Sélectivité VINCI 2026 (24,6 %)' } },
      { value: '60 FPS', label: { en: 'Spherical Particle Engine', fr: 'Rendu Particulaire Sphérique' } },
      { value: '3 Venues', label: { en: 'Komaba · Kashiwa · Hangzhou', fr: 'Komaba · Kashiwa · Hangzhou' } },
      { value: '0.20 mm', label: { en: 'Onshape Laser Kerf Comp.', fr: 'Compensation Kerf Laser CAO' } },
    ],
    externalLinks: [
      {
        label: { en: 'UTokyo DLX Official Page', fr: 'Page Officielle UTokyo DLX' },
        url: 'https://www.designlab.ac/raindrops-journey',
        kind: 'institution',
      },
      {
        label: { en: 'Live 3D Simulation (Hangzhou Build)', fr: 'Simulation 3D Live (Version Hangzhou)' },
        url: 'https://finaltesthyunjung.vercel.app/',
        kind: 'live',
      },
      {
        label: { en: 'Komaba Open Campus Build', fr: 'Version Komaba Open Campus' },
        url: 'https://oc-1.vercel.app/',
        kind: 'live',
      },
    ],
    diagramId: 'moisture-commons',
    model3d: 'moisture',
    mscTracks: ['sdm', 'tmi'],
    mscFitTag: {
      sdm: { en: 'SDM FIT · Cyber-Physical 3D + HMI', fr: 'AXE SDM · Cyber-Physique 3D + IHM' },
      tmi: { en: 'TMI/EIT FIT · UTokyo R&D & ACM', fr: 'AXE TMI/EIT · R&D UTokyo & ACM' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'Climate scientists at the Yoshimura Laboratory (Institute of Industrial Science, The University of Tokyo) run IsoGSM—an isotope-enabled global spectral model that tracks moisture evaporating from Japan as atmospheric winds carry it across oceans and continents. While mathematically rigorous, the original outputs existed only as static 2D meteorological frames inaccessible to non-specialist audiences.',
          fr: "Les climatologues du laboratoire Yoshimura (Institute of Industrial Science, Université de Tokyo) exploitent IsoGSM, un modèle spectral global à traçage isotopique suivant la vapeur d'eau évaporée depuis le Japon à travers les océans et continents. Bien que rigoureuses, ces données n'existaient initialement que sous forme de trames météorologiques 2D statiques difficiles à appréhender pour le grand public.",
        },
        {
          en: 'Commissioned by the DLX Design Lab for the 2026 UTokyo Komaba Open Campus—and subsequently selected for the peer-reviewed VINCI 2026 Art & Media Gallery in Hangzhou—the core engineering challenge was twofold: build a smooth, scientifically faithful 3D global visualization running at 60 FPS in a browser, and pair it with an intuitive, exhibition-proof tangible Human-Machine Interface (HMI) resilient to continuous public manipulation.',
          fr: "Initié par le DLX Design Lab pour l'Open Campus de Komaba 2026 — puis sélectionné à la conférence internationale ACM VINCI 2026 à Hangzhou — le défi d'ingénierie était double : concevoir une simulation sphérique 3D fluide à 60 FPS respectant la physique des données IsoGSM, et la coupler à un pupitre IHM physique robuste et intuitif capable d'encaisser deux journées de manipulation grand public sans défaillance.",
        },
      ],
      systemArchitecture: [
        {
          en: 'To bridge raw atmospheric data and physical visitor interaction without frame drops or hardware lockups, I designed a decoupled dual-layer cyber-physical architecture. Raw NetCDF/GRIB scientific outputs (2023 summer and winter datasets, 91 frames per season) were pre-processed into compact binary buffers (pwat1, prate1, u/v wind vectors) consumed asynchronously by a native JavaScript and Three.js spherical rendering engine.',
          fr: "Pour relier les données atmosphériques brutes à la manipulation physique sans chute de fluidité ni blocage matériel, j'ai conçu une architecture cyber-physique découplée. Les sorties scientifiques NetCDF/GRIB (jeux de données été et hiver 2023, 91 frames par saison) ont été prétraitées en tampons binaires compacts (vapeur, précipitations, vents u/v) chargés de manière asynchrone par un moteur 3D sphérique en JavaScript natif et Three.js.",
        },
        {
          en: 'On the hardware layer, an ATmega328P microcontroller samples analog potentiometers (10-bit ADC voltage dividers) and digital switches (INPUT_PULLUP), filters mechanical bounce, and streams structured ASCII UART frames directly into the host browser over the Web Serial API. The optical Kensington trackball was intentionally isolated on an independent USB HID channel to prevent serial latency from affecting camera orbit precision.',
          fr: "Côté matériel, un microcontrôleur ATmega328P échantillonne les potentiomètres analogiques (ADC 10 bits en pont diviseur) et les organes logiques (INPUT_PULLUP), filtre les rebonds mécaniques et émet des trames UART structurées directement lues par le navigateur via la Web Serial API. La trackball optique Kensington a été isolée sur un canal USB HID dédié afin que la latence série n'altère jamais la fluidité de rotation du globe.",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'Data & Geodesic Math', fr: 'Données & Mathématiques Géodésiques' },
          detail: {
            en: 'IsoGSM 2023 binary frames (91 steps/season), spherical-to-Cartesian projection, vapor arrival threshold (PWAT1clm ≥ 0.0005 kg/m²).',
            fr: 'Trames binaires IsoGSM 2023 (91 pas/saison), projection sphérique-cartésienne, seuil d’arrivée vapeur (PWAT1clm ≥ 0,0005 kg/m²).',
          },
        },
        {
          layer: { en: 'WebGL Engine & Async FSM', fr: 'Moteur WebGL & Machine à États (FSM)' },
          detail: {
            en: 'Zero-framework Vanilla JS + Three.js particle buffers sustaining 60 FPS; asynchronous Finite State Machine preventing interaction conflicts.',
            fr: 'JavaScript natif sans framework + tampons particulaires Three.js à 60 FPS constants ; automate asynchrone prévenant tout conflit d’état.',
          },
        },
        {
          layer: { en: 'Embedded Acquisition & DSP', fr: 'Acquisition Embarquée & Filtrage' },
          detail: {
            en: 'ATmega328P sampling ALPS 50 kΩ slider, rotary POI selector, Sanwa 30 mm buttons & foot pedal; exponential smoothing (α = 0.15) and try/catch hot-plug Web Serial recovery.',
            fr: 'ATmega328P lisant slider ALPS 50 kΩ, sélecteur POI, boutons arcade Sanwa 30 mm et pédale ; lissage exponentiel (α = 0,15) et récupération hot-plug Web Serial.',
          },
        },
        {
          layer: { en: 'Parametric CAD & Fabrication', fr: 'CAO Paramétrique & Fabrication' },
          detail: {
            en: 'Onshape sandwich enclosure in 3 mm laser-cut frosted PMMA with 0.20 mm laser-kerf tolerance compensation and M3 stainless standoffs.',
            fr: 'Boîtier sandwich modélisé sur Onshape en PMMA dépoli 3 mm découpé laser avec compensation du kerf (0,20 mm) et entretoises inox M3.',
          },
        },
      ],
      roleIntro: {
        en: 'Working in full autonomy under my internship supervisor Hyunjung Kim at the DLX Design Lab (with CAD support from Federico Trucchia and scientific review from Prof. Kei Yoshimura’s lab), I owned the full software, embedded electronics, CAD fabrication, and VINCI exhibition adaptation pipeline.',
        fr: "En autonomie complète sous la supervision de ma maître de stage Hyunjung Kim au DLX Design Lab (avec l'appui mécanique de Federico Trucchia et les retours scientifiques du Yoshimura Lab), j'ai pris en charge l'intégralité du logiciel 3D, de l'électronique embarquée, de la CAO laser et de la déclinaison pour Hangzhou.",
      },
      decisions: [
        {
          title: { en: 'Vanilla JS + BufferGeometry over Heavy Web Frameworks', fr: 'Vanilla JS + BufferGeometry plutôt qu’un framework lourd' },
          tradeoff: {
            en: 'Standard React/DOM abstractions risked garbage-collection spikes when animating thousands of real-time moisture particles alongside asynchronous serial streams.',
            fr: 'Un framework frontal lourd risquait d’introduire des pics de garbage collection lors de l’animation temps réel de milliers de particules couplée aux trames série.',
          },
          outcome: {
            en: 'Locked 60 FPS performance even on compact exhibition hardware, with deterministic FSM transitions.',
            fr: 'Fluidité verrouillée à 60 FPS même sur PC compact d’exposition, avec transitions d’états déterministes.',
          },
        },
        {
          title: { en: 'Signal Filtering (α = 0.15) & Web Serial Hot-Plug Resilience', fr: 'Lissage exponentiel (α = 0,15) & résilience Hot-Plug' },
          tradeoff: {
            en: 'The carbon-track ALPS linear potentiometer exhibited high-frequency ADC jitter, and accidental USB unplugging during public demos could freeze the browser loop.',
            fr: 'Le potentiomètre rectiligne ALPS présentait du bruit ADC haute fréquence, et un débranchement USB accidentel pouvait figer l’application en exposition.',
          },
          outcome: {
            en: 'First-order exponential filter removed jitter without latency penalty; encapsulated ReadableStream try/catch validated under formal V&V test TEST_SYS_04.',
            fr: 'Filtre passe-bas du 1er ordre supprimant le bruit sans latence perceptible ; flux Web Serial blindé validé lors de la recette système TEST_SYS_04.',
          },
        },
        {
          title: { en: 'Autonomous Trilingual Edition for China (VINCI 2026)', fr: 'Édition autonome trilingue pour la Chine (VINCI 2026)' },
          tradeoff: {
            en: 'Hangzhou exhibition lacked on-site hardware staff, required keyboard-free mouse-only interaction, and faced external cloud reachability limits in China.',
            fr: 'L’exposition de Hangzhou fonctionnait sans opérateur permanent, uniquement à la souris (sans clavier ni touche Échap), avec des restrictions d’accès réseau externes.',
          },
          outcome: {
            en: 'Removed pointer-lock, delivered EN/JP/CN localization, curated 41 cities across 3 regions with dynamic arrival-time sorting, and handed over an offline-ready repository to DLX GitHub.',
            fr: 'Suppression du pointer-lock, localisation EN/JP/CN, liste structurée de 41 villes triées dynamiquement par temps d’arrivée, et transfert d’un dépôt autonome exécutable en local.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: 'Peer-reviewed acceptance and ACM ICPS publication as First Author at VINCI 2026 (International Symposium on Visual Information Communication and Interaction): 16 works accepted for exhibition out of 65 submissions (24.6% acceptance rate).',
          fr: "Acceptation évaluée par les pairs et publication dans les actes ACM ICPS en Premier Auteur à VINCI 2026 : 16 œuvres retenues pour exposition sur 65 soumissions (taux d'acceptation de 24,6 %).",
        },
        {
          en: 'Successfully exhibited across three international events: UTokyo Komaba Open Campus (June 5–6, 2026), UTokyo Kashiwa Open Campus (Oct 23–24, 2026), and Tianmuli Art Gallery in Hangzhou, China (Nov 1–15, 2026).',
          fr: "Exposé avec succès lors de trois événements internationaux : UTokyo Komaba Open Campus (5–6 juin 2026), UTokyo Kashiwa Open Campus (23–24 oct. 2026) et Tianmuli Art Gallery à Hangzhou, Chine (1–15 nov. 2026).",
        },
        {
          en: 'Co-designed through two iterative ideation workshops involving scientists and designers from three universities (University of Bordeaux, The University of Tokyo, and Lingnan University).',
          fr: "Co-conçu via deux ateliers d'idéation itératifs réunissant chercheurs et designers de trois universités (Université de Bordeaux, Université de Tokyo et Lingnan University).",
        },
      ],
      transferableMscSkills: [
        { en: 'Cross-cultural R&D collaboration and stakeholder alignment between climate scientists and interaction designers (SDM / TMI).', fr: 'Collaboration R&D interculturelle et alignement entre chercheurs climatologues et designers (SDM / TMI).' },
        { en: 'End-to-end cyber-physical systems integration with formal Verification & Validation (V&V) test protocols (IEM / SDM).', fr: 'Intégration cyber-physique de bout en bout avec protocole de recette V&V formel (IEM / SDM).' },
        { en: 'Scientific communication and rapid user-centered iteration validated by international peer review (EIT / TMI).', fr: 'Médiation scientifique et itération centrée utilisateur validée par comité de lecture international (EIT / TMI).' },
      ],
    },
    quote: {
      text: 'He not only created a project website (https://oc-1.vercel.app/) but also developed a physical control interface and its housing, which was a new challenge for him. He then successfully demonstrated his work at the Komaba Open Campus... His contributions and overall work ethic consistently exceeded the typical expectations for an intern student.',
      author: 'Hyunjung Kim',
      avatar: '/images/hyunjung-kim.jpg',
      affiliation: {
        en: 'Internship Supervisor, DLX Design Lab — Institute of Industrial Science, The University of Tokyo (countersigned by Prof. Miles Pennington, Co-Director)',
        fr: "Maître de stage, DLX Design Lab — Institute of Industrial Science, Université de Tokyo (contresigné par le Prof. Miles Pennington, Co-directeur)",
      },
    },
    gallery: [
      {
        type: 'image',
        src: '/images/moisture-vinci-hangzhou.webp',
        storySection: '04',
        alt: {
          en: "Visitors exploring Raindrop's Journey Across the Globe with official placard #182 at VINCI 2026 Hangzhou",
          fr: "Visiteurs explorant Raindrop's Journey Across the Globe avec le cartel officiel #182 à VINCI 2026 Hangzhou",
        },
        caption: {
          en: 'VINCI 2026 Art & Media Gallery (Tianmuli, Hangzhou, Nov 2026) — Official exhibition placard #182 listing Louison Prévost-Bonnefille as first author alongside UTokyo & Lingnan co-authors.',
          fr: 'VINCI 2026 Art & Media Gallery (Tianmuli, Hangzhou, nov. 2026) — Cartel officiel #182 mentionnant Louison Prévost-Bonnefille en premier auteur avec UTokyo et Lingnan University.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/moisture-komaba-setup.webp',
        storySection: '01',
        alt: {
          en: 'Full Moisture Commons installation at UTokyo Komaba Open Campus showing wall projection, HMI console, and trackball',
          fr: 'Installation complète Moisture Commons à UTokyo Komaba Open Campus : projection murale, pupitre IHM et trackball',
        },
        caption: {
          en: 'UTokyo Komaba Open Campus (June 2026) — Wall projection with live green "HMI CONNECTED" HUD status above the custom PMMA console and Kensington trackball.',
          fr: 'UTokyo Komaba Open Campus (juin 2026) — Projection murale affichant le statut HUD vert « HMI CONNECTED » au-dessus du pupitre PMMA et de la trackball.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/moisture-hmi-console.webp',
        storySection: '02',
        alt: {
          en: 'Close-up of the laser-engraved frosted PMMA HMI control box and Kensington optical trackball',
          fr: 'Vue rapprochée du pupitre IHM en PMMA dépoli gravé laser et de la trackball optique Kensington',
        },
        caption: {
          en: 'Custom tangible HMI console: rotary country selector, season toggle, Sanwa 30 mm arcade buttons (wind / moisture-rain), ALPS 50 kΩ timeline slider, and isolated optical trackball.',
          fr: 'Pupitre IHM tangible sur mesure : sélecteur rotatif de pays, interrupteur saison, boutons arcade Sanwa 30 mm (vent / vapeur-pluie), slider ALPS 50 kΩ et trackball isolée.',
        },
        aspect: 'wide',
      },
      {
        type: 'image',
        src: '/images/moisture-cad-onshape.webp',
        storySection: '03',
        alt: {
          en: 'Exploded 3D CAD assembly of the Moisture Commons HMI housing in Onshape showing Arduino mount and PMMA plates',
          fr: 'Vue éclatée CAO 3D du boîtier IHM sous Onshape montrant les plaques PMMA et la fixation Arduino',
        },
        caption: {
          en: 'Onshape parametric 3D CAD exploded view engineered with 0.20 mm laser-kerf compensation for 3 mm frosted PMMA assembly.',
          fr: 'Vue éclatée CAO paramétrique sous Onshape avec compensation du trait de coupe laser (0,20 mm) pour plaques PMMA 3 mm.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/moisture-komaba-visitors.webp',
        storySection: '04',
        alt: {
          en: 'Visitors operating the Moisture Commons installation during UTokyo Komaba Open Campus',
          fr: 'Visiteurs manipulant le dispositif Moisture Commons lors du Komaba Open Campus de Tokyo',
        },
        caption: {
          en: 'Live public demonstration at the University of Tokyo Komaba Research Campus Open House.',
          fr: "Démonstration publique en direct lors de l'Open House du campus de recherche de Komaba (Université de Tokyo).",
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/moisture-vinci-gallery.webp',
        storySection: '04',
        alt: {
          en: 'Gallery view of a visitor interacting with the standalone trilingual build at VINCI 2026 Hangzhou',
          fr: 'Vue de galerie montrant une visiteuse manipulant la version autonome trilingue à VINCI 2026 Hangzhou',
        },
        caption: {
          en: 'Standalone mouse-only trilingual build (EN / JP / CN) running continuously during the two-week Hangzhou exhibition.',
          fr: 'Version autonome trilingue (EN / JP / CN) pilotée uniquement à la souris durant les deux semaines d’exposition à Hangzhou.',
        },
        aspect: 'portrait',
      },
    ],
  },

  // =========================================================================
  // 02. PROSPECT'IA / SOLVIA — B2B PROPTECH AI SAAS VENTURE
  // =========================================================================
  {
    slug: 'prospectia-solvia',
    rank: '02',
    category: 'product-venture',
    categoryLabel: {
      en: 'Product & Venture · B2B SaaS',
      fr: 'Produit & Venture · SaaS B2B',
    },
    year: '2025–2026',
    status: {
      en: 'Commercialized Venture (Paused for MSc)',
      fr: 'Venture Commercialisée (En pause pour MSc)',
    },
    title: {
      en: "Prospect'iA / Solvia — B2B Real Estate AI Prospecting SaaS",
      fr: "Prospect'iA / Solvia — SaaS B2B de Prospection Immobilière IA",
    },
    shortTitle: {
      en: "Prospect'iA / Solvia (B2B SaaS)",
      fr: "Prospect'iA / Solvia (SaaS B2B)",
    },
    subtitle: {
      en: 'Co-founded a B2B PropTech micro-enterprise automating compliant seller outreach, LLM lead qualification, and CRM tracking—signed paying agents from IAD & BSK networks.',
      fr: "Co-fondation d'une micro-entreprise PropTech B2B automatisant la prospection conforme, la qualification LLM et le suivi CRM — premiers clients payants (réseaux IAD & BSK).",
    },
    cardSummary: {
      en: 'Architected and launched a full B2B SaaS combining a Chrome Manifest V3 extension, multi-channel outreach workflows, LLM semantic lead scoring, and Stripe billing. Validated by paying real estate agents and featured in MaFormationImmo press.',
      fr: 'Conception et lancement d’un SaaS B2B combinant extension Chrome Manifest V3, workflows multicanaux, qualification sémantique par LLM et facturation Stripe. Validé par des agents payants (IAD, BSK) et relayé dans MaFormationImmo.',
    },
    organization: {
      en: 'Solvia (Co-Founded Micro-Enterprise)',
      fr: 'Solvia (Micro-entreprise co-fondée)',
    },
    logos: [ORG_LOGOS.prospectia],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'Co-Founder & Technical Lead (Product, Software & Automation)',
      fr: 'Co-fondateur & Responsable Technique (Produit, Logiciel & Automatisation)',
    },
    duration: { en: 'Sep 2025 – Feb 2026 (6 months)', fr: 'Sept. 2025 – Févr. 2026 (6 mois)' },
    coverImage: '/images/prospectia-dashboard.webp',
    coverAlt: {
      en: "Prospect'iA real-time analytics dashboard showing 213 messages sent, 195 replies (91.5% response rate), and 73 qualified hot leads",
      fr: "Tableau de bord analytique Prospect'iA affichant 213 messages envoyés, 195 réponses (91,5 %) et 73 prospects qualifiés chauds",
    },
    stack: [
      'SaaS Web App',
      'Chrome Extension (MV3)',
      'Python / n8n Workflows',
      'LLM Semantic Scoring',
      'Integrated CRM',
      'Twilio / Resend APIs',
      'Google OAuth & Stripe',
    ],
    cardHighlights: [
      { en: 'Paying Clients (IAD & BSK Networks)', fr: 'Clients Payants (Réseaux IAD & BSK)' },
      { en: '91.5% Sample Campaign Reply Rate', fr: '91,5 % Taux de Réponse (Campagne)' },
      { en: 'Press Feature · MaFormationImmo', fr: 'Interview Presse · MaFormationImmo' },
    ],
    metrics: [
      { value: '~2 h/day', label: { en: 'Agent Time Saved', fr: 'Temps Agent Économisé' } },
      { value: '91.5%', label: { en: 'Nov. 2025 Reply Rate', fr: 'Taux Réponse (Nov. 2025)' } },
      { value: 'IAD / BSK', label: { en: 'Paying Client Networks', fr: 'Réseaux Clients Payants' } },
      { value: 'MV3 + LLM', label: { en: 'Full-Stack Pipeline', fr: 'Pipeline Complet MV3 + LLM' } },
    ],
    externalLinks: [
      {
        label: { en: 'Read MaFormationImmo Founder Interview', fr: "Lire l'interview presse MaFormationImmo" },
        url: 'https://www.maformationimmo.fr/itw-prospectia-immobilier-2-0-prevost/',
        kind: 'press',
      },
    ],
    diagramId: 'prospectia-solvia',
    model3d: 'prospectia',
    mscTracks: ['tmi', 'iem'],
    mscFitTag: {
      tmi: { en: 'TMI/EIT FIT · Venture & Paying Clients', fr: 'AXE TMI/EIT · Venture & Clients Payants' },
      iem: { en: 'IEM FIT · Process Ops & Automation', fr: 'AXE IEM · Processus & Automatisation' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'Independent French real estate agents spend up to two hours daily manually scanning peer-to-peer property listings on LeBonCoin, filtering out agencies and opt-out sellers, messaging owners, and chasing unanswered leads. Despite high commercial stakes—securing exclusive sales mandates—most local agencies still relied on repetitive copy-pasting and unstructured spreadsheets.',
          fr: "Les mandataires immobiliers consacrent quotidiennement jusqu'à deux heures à scruter manuellement les annonces particuliers sur LeBonCoin, écarter les vendeurs professionnels ou réfractaires au démarchage, envoyer des messages et assurer les relances. Malgré l'enjeu financier direct de la prise de mandat, la majorité des professionnels travaillaient encore à la main.",
        },
        {
          en: 'Building on the commercial discovery and client-delivery instincts forged during my first-year freelance studio (H&L Web Design), I partnered with an experienced real estate agent to ground every feature in field reality and co-founded the micro-enterprise Solvia to build and commercialize Prospect’iA: a compliant, end-to-end B2B SaaS automating listing discovery, human-style multi-channel outreach, structured follow-ups, and AI lead qualification.',
          fr: "Dans la continuité directe de ma première expérience commerciale en 1re année de BUT (H&L Web Design), je me suis associé avec un agent immobilier expérimenté pour ancrer chaque fonctionnalité dans les besoins terrain et co-fonder Solvia afin de concevoir et commercialiser Prospect'iA : une plateforme SaaS B2B conforme automatisant la veille d'annonces, la prise de contact multicanale, les relances séquencées et la qualification des prospects par IA.",
        },
      ],
      systemArchitecture: [
        {
          en: 'Prospect’iA operates as an orchestrated SaaS pipeline bridging browser-side session synchronization with cloud-side AI automation. A custom Google Chrome Extension (Manifest V3) securely synchronizes authenticated user sessions so campaigns run transparently under each agent’s own identity without storing raw credentials.',
          fr: "Prospect'iA repose sur une architecture SaaS orchestrée combinant synchronisation navigateur et automatisation cloud pilotée par IA. Une extension Google Chrome sur mesure (Manifest V3) synchronise de manière sécurisée la session authentifiée de l'agent afin d'exécuter les campagnes en toute transparence.",
        },
        {
          en: 'On the backend, event-driven Python and node-based workflows ingest newly published listings in the agent’s target zone, run an AI compliance filter (excluding agencies and "no commercial contact" listings), trigger personalized LeBonCoin messages or direct SMS/phone outreach when available, manage timed follow-up sequences, and classify incoming replies (Hot / Warm / Cold) directly into a real-time CRM dashboard.',
          fr: "Côté serveur, des pipelines Python et workflows orientés nœuds analysent les nouvelles annonces du secteur ciblé, appliquent un filtrage IA de conformité (exclusion automatique des professionnels et des mentions « démarchage refusé »), déclenchent l'envoi de messages personnalisés (messagerie LeBonCoin ou SMS/téléphone), pilotent les relances programmées et qualifient automatiquement chaque réponse (Chaud / Tiède / Froid) dans un CRM temps réel.",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'Compliant AI Targeting', fr: 'Ciblage IA & Conformité' },
          detail: {
            en: 'LLM text filtering excluding commercial sellers and opt-out notices; structured single-active-campaign architecture (sales vs. rental management) for clear attribution.',
            fr: 'Filtrage sémantique LLM excluant vendeurs pro et refus de démarchage ; système de campagne active structurée (vente ou gestion locative) assurant une attribution lisible.',
          },
        },
        {
          layer: { en: 'Chrome MV3 Extension & Cloud Auth', fr: 'Extension Chrome MV3 & OAuth' },
          detail: {
            en: 'Manifest V3 extension engineered with least-privilege permissions, Chrome Web Store policy compliance iterations, and Google Cloud OAuth domain verification.',
            fr: 'Extension Manifest V3 conçue selon le principe du moindre privilège, itérations de conformité Chrome Web Store et vérification de domaine Google Cloud OAuth.',
          },
        },
        {
          layer: { en: 'Multi-Channel Automation & CRM', fr: 'Automatisation Multicanale & CRM' },
          detail: {
            en: 'Automated LeBonCoin + SMS follow-up cadences, live property card aggregation, semantic Hot/Warm/Cold classification, and interactive KPI dashboard.',
            fr: 'Séquences automatisées LeBonCoin + SMS, centralisation des fiches biens, classification sémantique Chaud/Tiède/Froid et tableau de bord KPI en temps réel.',
          },
        },
        {
          layer: { en: 'Commercial Infrastructure', fr: 'Infrastructure Commerciale' },
          detail: {
            en: 'End-to-end micro-enterprise operations: customer onboarding, recurring Stripe subscription billing, beta-tester feedback loops, and B2B outbound pipeline.',
            fr: 'Exploitation complète en micro-entreprise : onboarding clients, abonnements récurrents Stripe, boucles de retours bêta-testeurs et prospection B2B.',
          },
        },
      ],
      roleIntro: {
        en: 'While my co-founder led real-estate domain strategy and sales calls, I served as Technical Lead responsible for the full product stack, automation engineering, cloud verification, and customer analytics—while actively participating in beta-tester discovery and demos.',
        fr: "Tandis que mon associé pilotait la stratégie métier immobilière et les rendez-vous commerciaux, j'ai assuré la direction technique complète : architecture produit, scripts d'automatisation, conformité cloud/OAuth et tableaux de bord — tout en participant activement aux démonstrations clients et aux retours bêta.",
      },
      decisions: [
        {
          title: { en: 'Human-in-the-Loop Copywriting Assisted by AI', fr: 'Messages contrôlés par l’agent, assistés par IA' },
          tradeoff: {
            en: 'Fully autonomous AI-generated cold messages sounded robotic and risked damaging agents’ local reputation.',
            fr: 'Des messages 100 % générés automatiquement sans contrôle sonnaient artificiels et risquaient de nuire à la réputation locale des agents.',
          },
          outcome: {
            en: 'Built an AI-assisted template workflow where agents keep final editorial ownership while automating filtering, scheduling, and follow-ups—achieving up to 91.5% reply rates on tracked campaigns.',
            fr: 'Workflow hybride où l’agent garde la maîtrise finale du ton tout en automatisant ciblage et relances — atteignant jusqu’à 91,5 % de taux de réponse sur les campagnes suivies.',
          },
        },
        {
          title: { en: 'Iterative Compliance with Chrome Web Store & Google OAuth', fr: 'Conformité Chrome Web Store & Google Cloud OAuth' },
          tradeoff: {
            en: 'Rapid MVP browser extensions often trigger strict Google security audits on unused permissions (e.g., scripting) and domain ownership.',
            fr: 'Les prototypes rapides d’extensions déclenchent des rejets lors des revues de sécurité Google (permissions excessives, vérification de domaine).',
          },
          outcome: {
            en: 'Pruned Manifest V3 permissions to strict minimum functionality and completed Google Cloud domain verification—gaining first-hand production security & compliance discipline.',
            fr: 'Nettoyage strict des permissions Manifest V3 et validation de propriété du domaine Google Cloud — apprentissage concret des exigences sécurité en production.',
          },
        },
        {
          title: { en: 'Deliberate Strategic Sunset to Prioritize UTokyo & MSc', fr: 'Mise en pause stratégique pour prioriser UTokyo & MSc' },
          tradeoff: {
            en: 'Scaling B2B customer support and feature requests alongside third-year engineering studies and a full-time Tokyo research internship risked diluting both commitments.',
            fr: 'Assurer le support client B2B en parallèle de la fin de BUT GEII et du stage de recherche à l’Université de Tokyo risquait de dégrader les deux engagements.',
          },
          outcome: {
            en: 'Executed a clean wind-down after proving commercial traction, carrying forward concrete B2B venture, unit-economics, and product-management experience directly into TMI/EIT/IEM MSc applications.',
            fr: 'Clôture propre du service après validation de la traction commerciale, en capitalisant sur une expérience entrepreneuriale complète au service d’un MSc TMI/EIT/IEM.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: 'Validated real market willingness-to-pay: onboarded beta testers and signed paying real estate agent clients across leading French networks (IAD, BSK), generating real automated property sales mandates.',
          fr: 'Validation marché concrète : tests terrain structurés et acquisition de vrais clients payants issus de réseaux immobiliers nationaux (IAD, BSK), ayant décroché plusieurs mandats de vente de manière automatisée.',
        },
        {
          en: 'Verified live campaign dashboard performance (November 2025 snapshot): 213 outbound messages, 195 responses received (91.5% response rate), and 73 AI-qualified hot prospects, saving agents ~2 hours/day.',
          fr: 'Performances vérifiées sur tableau de bord réel (extrait novembre 2025) : 213 messages envoyés, 195 réponses reçues (91,5 %) et 73 prospects qualifiés chauds par IA, pour environ 2 h/jour économisées.',
        },
        {
          en: 'External industry recognition: interviewed as founder in PropTech trade media MaFormationImmo on AI-driven real estate transformation.',
          fr: "Reconnaissance sectorielle externe : portrait et interview fondateur publiés dans le média métier MaFormationImmo sur la transformation IA de l'immobilier.",
        },
      ],
      transferableMscSkills: [
        { en: 'End-to-end venture creation: problem discovery, domain-expert co-founding, pricing, Stripe billing, and B2B client onboarding (EIT / TMI).', fr: 'Création de venture de A à Z : étude besoin, association métier, tarification Stripe et onboarding B2B (EIT / TMI).' },
        { en: 'Bridging applied AI/LLMs with measurable operational ROI and user compliance constraints (TMI / IEM).', fr: 'Articulation entre IA/LLM appliquée, ROI opérationnel mesurable et conformité d’usage (TMI / IEM).' },
        { en: 'Executive prioritization and trade-off management under resource constraints (SDM / IEM).', fr: 'Priorisation stratégique et gestion des compromis sous contrainte de ressources (SDM / IEM).' },
      ],
    },
    gallery: [
      {
        type: 'image',
        src: '/images/prospectia-dashboard.webp',
        storySection: '04',
        alt: {
          en: "Prospect'iA dark-mode campaign performance dashboard",
          fr: "Tableau de bord dark-mode de suivi des performances Prospect'iA",
        },
        caption: {
          en: 'Live Prospect’iA analytics dashboard (Nov. 2025) tracking daily outbound volume, response velocity (91.5%), and LLM-qualified hot leads—all client PII strictly excluded.',
          fr: "Tableau de bord analytique Prospect'iA (nov. 2025) suivant les volumes quotidiens, le taux de réponse (91,5 %) et les prospects chauds qualifiés par IA (aucune donnée client exposée).",
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/prospectia-landing.webp',
        storySection: '01',
        alt: {
          en: "Prospect'iA commercial SaaS landing page highlighting 2h/day saved and Foxy AI mascot",
          fr: "Page d'accueil commerciale du SaaS Prospect'iA mettant en avant 2h/jour économisées et la mascotte Foxy",
        },
        caption: {
          en: 'Commercial positioning and landing page communicating clear agent ROI (+2 hours/day saved, co-developed with real estate professionals).',
          fr: 'Interface commerciale et proposition de valeur centrée sur le ROI métier (+2 h/jour récupérées, co-développé avec des agents immobiliers).',
        },
        aspect: 'wide',
      },
    ],
  },

  // =========================================================================
  // 03. SEAP-GRAVES — PASSIVE SPATIAL RADAR & MULTI-SDR DIRECTION FINDING
  // =========================================================================
  {
    slug: 'seap-graves-radar',
    rank: '03',
    category: 'rf-robotics',
    secondaryCategories: ['systems-hardware'],
    categoryLabel: {
      en: 'RF & Signal Processing · Systems Engineering',
      fr: 'RF & Traitement du Signal · Ingénierie Système',
    },
    year: '2026–2027',
    status: {
      en: 'In Progress (Nov 2026 – Jan 2027)',
      fr: 'En cours (Nov. 2026 – Janv. 2027)',
    },
    title: {
      en: 'SEAP-GRAVES — Passive Space Radar & Multi-SDR Direction Finding (143.05 MHz)',
      fr: 'SEAP-GRAVES — Radar Spatial Passif & Radiogoniométrie Multi-SDR (143,05 MHz)',
    },
    shortTitle: {
      en: 'SEAP-GRAVES Passive Radar (KrakenSDR)',
      fr: 'Radar Passif GRAVES (KrakenSDR)',
    },
    subtitle: {
      en: 'Coherent multi-channel SDR acquisition, phase-difference-of-arrival (PDOA) estimation, and digital beamforming targeting France’s 143.05 MHz GRAVES space surveillance radar.',
      fr: "Réception passive multi-canaux SDR (USRP / KrakenSDR), estimation d'angle d'arrivée par différence de phase (PDOA) et beamforming numérique sur le signal du radar spatial GRAVES (143,05 MHz).",
    },
    cardSummary: {
      en: 'Structured under a 5-gate Go/No-Go V-cycle, this capstone RF system captures coherent I/Q streams at 1 MS/s via GNU Radio & KrakenSDR/USRP, subtracts calibrated hardware phase offsets (-70.61°), and computes Angle-of-Arrival in Python/NumPy.',
      fr: 'Piloté selon un cycle en V à 5 jalons Go/No-Go, ce système RF capture des flux I/Q cohérents à 1 MS/s via GNU Radio & KrakenSDR/USRP, corrige l’offset matériel calibré (-70,61°) et calcule l’angle d’arrivée en Python/NumPy.',
    },
    organization: {
      en: 'IUT de Bordeaux — BUT3 GEII Tutored Project (PTUT)',
      fr: 'IUT de Bordeaux — Projet Tutoré BUT3 GEII (PTUT)',
    },
    logos: [ORG_LOGOS.iutGeii],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'Systems & DSP Co-Lead (2-Engineer Team · Supervisor: Simon Hemour)',
      fr: 'Co-responsable Systèmes & DSP (Binôme · Tuteur : Simon Hemour)',
    },
    duration: { en: 'Nov 2026 – Jan 2027', fr: 'Nov. 2026 – Janv. 2027' },
    coverImage: '/images/graves-iq-analysis.webp',
    coverAlt: {
      en: 'Real FFT spectrum and inter-channel phase-coherence stability plot generated from KrakenSDR I/Q captures at 143.05 MHz',
      fr: 'Spectre FFT réel et courbe de cohérence de phase inter-voies générés depuis les captures I/Q KrakenSDR à 143,05 MHz',
    },
    stack: [
      'KrakenSDR (5-Ch Coherent)',
      'USRP SDR',
      'GNU Radio 3.10',
      'Python / NumPy (FFT)',
      'PDOA & Beamforming',
      'V-Cycle & Go/No-Go',
    ],
    cardHighlights: [
      { en: '143.05 MHz GRAVES · 1 MS/s Coherent I/Q', fr: '143,05 MHz GRAVES · I/Q Cohérent 1 MS/s' },
      { en: 'Calibrated Phase Offset (-70.61°)', fr: 'Calibration Offset Phase (-70,61°)' },
      { en: '5-Gate Go / No-Go Project Governance', fr: 'Gouvernance 5 Jalons Go / No-Go' },
    ],
    metrics: [
      { value: '143.05 MHz', label: { en: 'GRAVES Radar Carrier', fr: 'Porteuse Radar GRAVES' } },
      { value: '1 MS/s', label: { en: 'Complex64 I/Q Rate', fr: 'Débit I/Q Complex64' } },
      { value: '70.61°', label: { en: 'Calibrated HW Offset', fr: 'Offset Matériel Calibré' } },
      { value: '5 Gates', label: { en: 'Go / No-Go V-Cycle', fr: 'Jalons Go / No-Go' } },
    ],
    diagramId: 'seap-graves-radar',
    model3d: 'graves',
    rfSimMode: 'graves-pdoa',
    mscTracks: ['sdm', 'iem'],
    mscFitTag: {
      sdm: { en: 'SDM FIT · 5-Ch Coherent SDR & DSP', fr: 'AXE SDM · SDR Cohérent 5 Voies & DSP' },
      iem: { en: 'IEM FIT · Metrology & Calibration', fr: 'AXE IEM · Métrologie & Calibration' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'France’s GRAVES (Grand Réseau Adapté à la Veille Spatiale) continuous-wave radar illuminates low-Earth orbit at 143.05 MHz, producing weak Doppler-shifted reflections off satellites and meteors. Detecting these echoes passively—and determining their direction of arrival without transmitting any energy—requires phase-coherent multi-antenna reception.',
          fr: "Le radar spatial français GRAVES émet en continu à 143,05 MHz pour surveiller l'orbite basse, produisant des échos faibles réfléchis par les satellites et météores. Détecter ces signaux passivement et en estimer l'angle d'arrivée sans émission propre exige une chaîne de réception multi-antennes rigoureusement cohérente en phase.",
        },
        {
          en: 'Executing this capstone under industrial quality governance, our two-student team formalized requirements (CDC), a phased development plan (PDP) with five Go/No-Go review gates, and a verification matrix targeting 90% technical completion prior to final field validation in January 2027.',
          fr: "Conduit selon une démarche qualité industrielle, notre binôme a formalisé le Cahier des Charges (CDC), un Plan de Développement (PDP) structuré en cinq jalons de décision Go/No-Go, ainsi qu'une matrice de vérification visant 90 % d'avancement technique avant la campagne de mesures finale en janvier 2027.",
        },
      ],
      systemArchitecture: [
        {
          en: 'The receiver architecture spans an antenna baseline of d = 1.0–1.05 m feeding coherent SDR front-ends (USRP dual-channel bench transitioning to the 5-channel coherent KrakenSDR platform). A custom GNU Radio 3.10 flowgraph (version_1.grc) handles 1 MS/s baseband capture, 35 dB RF gain staging, and Blackman-Harris 1024-point real-time waterfall inspection.',
          fr: "L'architecture de réception repose sur une base antennaire d'espacement d = 1,0–1,05 m alimentant des récepteurs SDR cohérents (banc double USRP puis plateforme KrakenSDR 5 voies cohérentes). Un flowgraph GNU Radio 3.10 dédié (version_1.grc) assure la capture I/Q à 1 MS/s, le réglage de gain 35 dB et le suivi waterfall Blackman-Harris 1024 points.",
        },
        {
          en: 'Captured np.complex64 binary streams are processed in Python/NumPy: rather than relying on coarse time-domain cross-correlation limited by the 1 µs sampling period, the algorithm extracts the exact peak spectral bin via FFT and computes complex conjugate phase difference Δφ = arg(X₁ · X₂*). Subtracting the measured fixed hardware phase bias (70.61°) yields nanosecond time delay Δt, path difference Δd, and Angle-of-Arrival Θ = arcsin(Δd / d), enabling constructive phase-aligned beamforming.',
          fr: "Les flux binaires np.complex64 sont traités sous Python/NumPy : plutôt que de subir la résolution temporelle brute de 1 µs, l'algorithme isole le pic spectral par FFT et calcule la différence de phase par produit conjugué Δφ = arg(X₁ · X₂*). Après soustraction du biais matériel fixe calibré (70,61°), le script en déduit le retard Δt (ns), la différence de marche Δd et l'angle d'arrivée Θ = arcsin(Δd / d), puis réaligne les voies pour un beamforming constructif.",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'RF Front-End & Array Geometry', fr: 'Chaîne RF & Géométrie Antennaire' },
          detail: {
            en: '143.05 MHz GRAVES band, λ/2-class baseline (d = 1.0–1.05 m) avoiding spatial aliasing, synchronized KrakenSDR / USRP front-ends.',
            fr: 'Bande GRAVES 143,05 MHz, espacement calibré (d = 1,0–1,05 m) prévenant le repliement spatial, front-ends synchronisés KrakenSDR / USRP.',
          },
        },
        {
          layer: { en: 'GNU Radio 3.10 Acquisition', fr: 'Acquisition GNU Radio 3.10' },
          detail: {
            en: 'Synchronous dual/multi-channel complex I/Q file sinks at 1 MS/s with live QtGUI waterfall monitoring.',
            fr: 'Enregistrement synchrone des flux I/Q complexes à 1 MS/s avec visualisation spectrale QtGUI temps réel.',
          },
        },
        {
          layer: { en: 'Frequency-Domain PDOA DSP', fr: 'Traitement PDOA dans le Domaine Fréquentiel' },
          detail: {
            en: '1M-sample FFT peak detection, conjugate cross-phase estimation, modulo-2π wrapping, and -70.61° static KrakenSDR offset subtraction.',
            fr: 'FFT sur 1M d’échantillons, corrélation de phase conjuguée, repliement modulo 2π et soustraction de l’offset fixe KrakenSDR (-70,61°).',
          },
        },
        {
          layer: { en: 'Systems Governance (V-Cycle)', fr: 'Gouvernance Système (Cycle en V)' },
          detail: {
            en: 'Formal CDC requirements traceability, Gantt scheduling, and 5 Go/No-Go milestone gates reviewed with academic client.',
            fr: 'Traçabilité des exigences CDC, planning Gantt et 5 portes de décision Go/No-Go validées avec le client académique.',
          },
        },
      ],
      roleIntro: {
        en: 'Working in a two-engineer binôme, I co-authored the systems specification (CDC) and Go/No-Go development plan (PDP), built the GNU Radio acquisition flowgraph, and authored the Python FFT/PDOA phase calibration and AoA estimation pipeline.',
        fr: "Au sein du binôme, j'ai co-rédigé le Cahier des Charges (CDC) et le Plan de Développement Go/No-Go (PDP), conçu le flowgraph d'acquisition GNU Radio et développé la chaîne Python de calcul de phase FFT/PDOA, calibration et estimation d'angle.",
      },
      decisions: [
        {
          title: { en: 'Spectral Cross-Phase (FFT) over Time-Domain Delay', fr: 'Différence de phase spectrale (FFT) vs corrélation temporelle' },
          tradeoff: {
            en: 'At 1 MS/s, a single time sample represents 1 µs (300 m of light travel)—300× coarser than the 1 m antenna spacing, making direct time-domain TDOA useless.',
            fr: 'À 1 MS/s, un pas d’échantillonnage vaut 1 µs (300 m de propagation), soit 300× plus grossier que l’écartement de 1 m entre antennes.',
          },
          outcome: {
            en: 'Complex conjugate FFT phase comparison achieved sub-nanosecond delay resolution (-1.45 ns extracted on test capture v7) directly from narrowband carrier bins.',
            fr: 'La corrélation conjuguée en FFT atteint une résolution sub-nanoseconde (-1,45 ns extraits sur la capture test v7) directement sur la raie porteuse.',
          },
        },
        {
          title: { en: 'Deterministic Hardware Phase-Offset Calibration', fr: 'Calibration déterministe de l’offset matériel inter-voies' },
          tradeoff: {
            en: 'Cable length mismatches and SDR front-end tolerances introduce a systematic constant phase bias that skews every angle reading.',
            fr: 'Les écarts de câbles coaxiaux et tolérances analogiques introduisent un déphasage fixe faussant systématiquement l’angle calculé.',
          },
          outcome: {
            en: 'Benchmarked a boresight (0°) reference source to lock the fixed 70.61° KrakenSDR correction factor and validated phase stability across consecutive 16 ms capture windows.',
            fr: 'Mesure de référence dans l’axe (0°) figeant la correction matérielle à 70,61° et vérification de la stabilité de phase sur des blocs consécutifs de 16 ms.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: 'Validated end-to-end coherent I/Q recording and Python PDOA extraction on real KrakenSDR test datasets (antenne_0_v7.bin & antenne_1_v7.bin: clean peak lock, consistent inter-channel phase across 16 consecutive time blocks, Δt = -1.446 ns, AoA = -25.71°).',
          fr: "Validation de bout en bout de l'acquisition I/Q cohérente et du calcul PDOA Python sur captures réelles KrakenSDR (antenne_0_v7.bin & antenne_1_v7.bin : verrouillage net du pic spectral, stabilité de phase sur 16 fenêtres consécutives, Δt = -1,446 ns, AoA = -25,71°).",
        },
        {
          en: 'Passed Milestones 1–3 (Bibliography/CDC, Synchronous SDR Capture, Phase & Angle Math); currently advancing Phase 4–5 (real-time phase-aligned beamforming virtual oscilloscope and outdoor GRAVES campaign).',
          fr: "Validation des jalons 1 à 3 (Bibliographie/CDC, Capture SDR synchrone, Mathématiques Phase/Angle) ; phases 4–5 en cours (oscilloscope virtuel de sommation en phase et campagne de mesures extérieure GRAVES).",
        },
      ],
      transferableMscSkills: [
        { en: 'Stage-gate engineering project management (Go/No-Go gates, requirements matrices, schedule risk control) directly aligned with IEM & SDM.', fr: 'Pilotage projet par jalons (portes Go/No-Go, matrices de conformité, maîtrise des délais) directement transférable en IEM & SDM.' },
        { en: 'Translating physics literature (Harvard PDOA reference paper) into calibrated software-defined instrumentation.', fr: 'Traduction de la littérature scientifique (article de référence PDOA) en instrumentation logicielle calibrée.' },
      ],
    },
    gallery: [
      {
        type: 'image',
        src: '/images/graves-iq-analysis.webp',
        storySection: '04',
        alt: {
          en: 'Dual-panel plot of real KrakenSDR I/Q FFT power spectrum and calibrated phase stability across 250 ms',
          fr: 'Double graphe réel du spectre FFT KrakenSDR et de la stabilité de phase calibrée sur 250 ms',
        },
        caption: {
          en: 'Generated directly from verified KrakenSDR binary captures (antenne_0_v7.bin & antenne_1_v7.bin): coherent carrier peak alignment (top) and raw vs. -70.61° offset-calibrated phase stability across 16 time blocks (bottom).',
          fr: 'Généré directement depuis nos captures binaires KrakenSDR réelles (antenne_0_v7.bin & antenne_1_v7.bin) : alignement spectral des deux voies (haut) et stabilité du déphasage brut vs calibré à -70,61° sur 16 blocs (bas).',
        },
        aspect: 'landscape',
      },
    ],
  },

  // =========================================================================
  // 04. MODULE JOUEUR (MJ) / JRC — ISO 9001 KICAD PCB & AVR SIMULATION V&V
  // =========================================================================
  {
    slug: 'jrc-module-joueur',
    rank: '04',
    category: 'systems-hardware',
    categoryLabel: {
      en: 'Systems & Hardware · Embedded V&V',
      fr: 'Systèmes & Hardware · V&V Embarqué',
    },
    year: '2026',
    status: {
      en: 'Design & Simulation Validated (21/21 PASS)',
      fr: 'Conception & Simulation Validées (21/21 PASS)',
    },
    title: {
      en: 'Module Joueur (JRC) — ISO 9001 Embedded PCB & Simulation-Based V&V',
      fr: 'Module Joueur (JRC) — Carte PCB KiCad ISO 9001 & Dérisquage par Simulation',
    },
    shortTitle: {
      en: 'Module Joueur JRC (KiCad & V&V)',
      fr: 'Module Joueur JRC (KiCad & V&V)',
    },
    subtitle: {
      en: 'Custom 80×80 mm SMD ATmega328P + USB-UART board engineered under ISO 9001 V-cycle and de-risked through 496.5M simulated AVR cycles (21/21 automated tests passing).',
      fr: 'Carte CMS sur mesure 80×80 mm (ATmega328P + pont USB-UART) conçue en cycle en V ISO 9001 et dérisquée par 496,5 M de cycles AVR simulés (21/21 tests automatisés réussis).',
    },
    cardSummary: {
      en: 'Designed a complete 2-layer KiCad SMD board (CDC, FAD, DDC, DDF, Gerbers, BOM) staying under 82 mA worst-case USB load, paired with a custom C/Python AVR simulation testbench validating 784 µs latency and 115,200-baud UART clock drift.',
      fr: 'Conception complète d’un PCB CMS double face KiCad (CDC, FAD, DDC, DDF, Gerbers, BOM) sous 82 mA pire cas, couplée à un banc de simulation AVR C/Python validant une latence de 784 µs et la tolérance UART à 115 200 bauds.',
    },
    organization: {
      en: 'IUT de Bordeaux — BUT3 GEII (SAE S5 · Team 14)',
      fr: 'IUT de Bordeaux — BUT3 GEII (SAE S5 · Équipe 14)',
    },
    logos: [ORG_LOGOS.iutGeii],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'Hardware Architect, KiCad PCB & Embedded Verification Engineer',
      fr: 'Architecte Hardware, Routage PCB KiCad & Vérification Embarquée',
    },
    duration: { en: 'Sep – Nov 2026', fr: 'Sept. – Nov. 2026' },
    coverImage: '/images/jrc-pcb-top.webp',
    coverAlt: {
      en: 'KiCad 3D top-layer render of the 80x80 mm Module Joueur SMD PCB showing ATmega328P-AU, CY7C65213 USB-UART bridge, tactile switches, RGB LEDs, and buzzer',
      fr: 'Rendu KiCad face supérieure du PCB CMS 80x80 mm Module Joueur avec ATmega328P-AU, pont CY7C65213, boutons, LEDs RGB et buzzer',
    },
    stack: [
      'KiCad (2-Layer SMD)',
      'ATmega328P-AU (16 MHz)',
      'CY7C65213 USB-UART',
      'Embedded C / C++ FSM',
      'AVR Cycle-Exact Sim',
      'Python UART Bench',
      'ISO 9001 V-Cycle',
    ],
    cardHighlights: [
      { en: '21 / 21 AVR Sim Tests (496.5M Cycles)', fr: '21 / 21 Tests Sim AVR (496,5M Cycles)' },
      { en: '82 mA Worst-Case (< 100 mA Spec)', fr: '82 mA Pire Cas (< 100 mA CDC)' },
      { en: '783.8 µs Mean Button→Buzzer Latency', fr: '783,8 µs Latence Moy. Bouton→Buzzer' },
    ],
    metrics: [
      { value: '21 / 21', label: { en: 'Automated AVR Tests', fr: 'Tests Automatisés AVR' } },
      { value: '783.8 µs', label: { en: 'Mean Buzzer Latency', fr: 'Latence Moy. Buzzer' } },
      { value: '82 mA', label: { en: 'Max Current (<100 mA)', fr: 'Conso Max (<100 mA)' } },
      { value: '80×80 mm', label: { en: 'ISO 9001 SMD PCB', fr: 'PCB CMS ISO 9001' } },
    ],
    diagramId: 'jrc-module-joueur',
    model3d: 'jrc',
    mscTracks: ['iem', 'sdm'],
    mscFitTag: {
      iem: { en: 'IEM FIT · ISO 9001 V-Cycle & V&V', fr: 'AXE IEM · Cycle en V ISO 9001 & V&V' },
      sdm: { en: 'SDM FIT · KiCad PCB & AVR FSM', fr: 'AXE SDM · PCB KiCad & FSM AVR' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'The Collaborative Speed Game (JRC — Jeu de Rapidité Collaboratif) requires modular USB-powered Player Modules (MJ) synchronized by a central supervisor for multiplayer reaction-time competitions. The client specification (CDC v1.3) enforced tight mechanical, electrical, and real-time constraints: exact 80 × 80 mm (±0.5 mm) footprint, flush USB-B port, sub-100 mA worst-case consumption with all actuators active, < 0.1% chronometer drift, 8-color RGB feedback, and deterministic 115,200-baud serial protocol handling.',
          fr: "Le Jeu de Rapidité Collaboratif (JRC) repose sur des Modules Joueurs (MJ) alimentés par USB et orchestrés par un superviseur central. Le cahier des charges contractuel (CDC v1.3) imposait des tolérances strictes : gabarit exact 80 × 80 mm (±0,5 mm), connecteur USB-B affleurant, consommation pire cas < 100 mA tous actionneurs actifs, précision chronométrique < 0,1 %, 8 codes couleur RGB et protocole série déterministe à 115 200 bauds.",
        },
        {
          en: 'Conducted under an ISO 9001 industrial product lifecycle (CDC → FAD → DDC → DDF → Gerbers/BOM → DDV), our challenge was not only designing a clean manufacturable PCB, but mathematically de-risking UART timing margins and firmware state transitions before committing to board fabrication.',
          fr: "Mené conformément à un cycle de développement qualité ISO 9001 (CDC → FAD → DDC → DDF → Gerbers/BOM → DDV), l'enjeu ne se limitait pas au routage d'une carte fabricable : il fallait dérisquer par simulation les marges d'horloge UART et la réactivité temps réel du firmware avant lancement en production.",
        },
      ],
      systemArchitecture: [
        {
          en: 'The hardware architecture partitions cleanly into four functional blocks: (1) USB-B 5 V power & dedicated CY7C65213-28PVXIT hardware USB-to-UART bridge with decoupling and DTR auto-reset protection diodes (BAT54S); (2) ATmega328P-AU microcontroller clocked by an external 16 MHz ABM7 quartz crystal directly driving all 18 I/Os without port expanders; (3) four stemmed tactile game buttons (MCDTS6-1R) + flush reset switch (MC32882); and (4) four common-anode RGB LEDs (ASMB-MTB0-0B3A2), status LED, and PWM passive piezo buzzer (PKMCS0909E4000-R1 generating 880 Hz / 110 Hz feedback).',
          fr: "L'architecture matérielle s'organise en quatre blocs fonctionnels : (1) alimentation USB-B 5 V et pont matériel USB-UART CY7C65213-28PVXIT avec condensateurs de découplage et diodes BAT54S de protection DTR ; (2) ATmega328P-AU cadencé par quartz externe 16 MHz (ABM7) pilotant en direct les 18 E/S sans extenseur ; (3) 4 boutons de jeu à tige (MCDTS6-1R) et 1 bouton Reset affleurant (MC32882) ; (4) 4 LEDs RGB anode commune (ASMB-MTB0-0B3A2), 1 LED d'état verte et 1 buzzer piézo PWM (PKMCS0909E4000-R1 à 880 Hz / 110 Hz).",
        },
        {
          en: 'The embedded firmware runs a strictly non-blocking Finite State Machine (zero blocking delay() calls), continuously polling UART frames, hardware-debounced button edges, and 1 ms chronometer timers so an emergency Reset frame ("R") can interrupt Game A or Game B at any instant.',
          fr: "Le firmware embarqué exécute une machine à états strictement non-bloquante (aucun delay() bloquant), scrutant en continu les trames UART, les fronts de boutons filtrés et les chronomètres à résolution 1 ms afin qu'une commande d'urgence (« R ») puisse réinitialiser le Jeu A ou B à tout instant.",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'Cost-Optimized MCU & Bridge', fr: 'Arbitrage MCU & Pont USB-UART' },
          detail: {
            en: 'ATmega328P-AU (2.11 €, 23 GPIO) + CY7C65213 hardware bridge over ATmega32U4 (5.25 €), cutting firmware risk and BOM cost.',
            fr: 'ATmega328P-AU (2,11 €, 23 GPIO) + pont matériel CY7C65213 plutôt que ATmega32U4 (5,25 €), réduisant coût BOM et risque pile USB.',
          },
        },
        {
          layer: { en: 'Power Budget & KiCad Manufacturing', fr: 'Bilan de Puissance & Dossier DDF' },
          detail: {
            en: '82 mA worst-case draw (< 100 mA USB spec); complete Gerber, drill plan, BOM CSV, and Pick-and-Place coordinates delivered.',
            fr: 'Consommation pire cas calculée à 82 mA (< 100 mA) ; livraison complète Gerbers, plan de perçage, nomenclature BOM et placement CMS.',
          },
        },
        {
          layer: { en: 'UART Baud-Rate De-Risking (SIM01)', fr: 'Dérisquage Tolérance UART (SIM01)' },
          detail: {
            en: 'Python bit-error simulation across ±7% baud mismatch proving 0% BER at the ATmega328P +2.12% (16 MHz, U2X=1) operating point.',
            fr: 'Simulation Python du taux d’erreurs binaires sur ±7 % prouvant 0 % d’erreur au point de fonctionnement réel +2,12 % (16 MHz, U2X=1).',
          },
        },
        {
          layer: { en: 'Cycle-Exact AVR Verification (SIM02/03)', fr: 'Vérification AVR Cycle-Exacte (SIM02/03)' },
          detail: {
            en: 'C harness executing compiled .hex over 496,461,911 clock cycles (31.03 s): 21/21 assertions passed across latency, debounce, timeouts, and fuzz frames.',
            fr: 'Banc C exécutant le binaire .hex sur 496 461 911 cycles (31,03 s) : 21/21 assertions validées (latence, anti-rebond, timeouts, trames invalides).',
          },
        },
      ],
      roleIntro: {
        en: 'Within Team 14, I drove the component selection trade-offs (FAD), KiCad schematic and 2-layer SMD PCB design, non-blocking FSM architecture documentation, and the simulation-based verification suite (SIM01–SIM03).',
        fr: "Au sein de l'Équipe 14, j'ai conduit les arbitrages composants (FAD), la saisie schématique et le routage PCB double face sous KiCad, l'architecture de l'automate non-bloquant et la suite de vérification par simulation (SIM01–SIM03).",
      },
      decisions: [
        {
          title: { en: 'ATmega328P + Dedicated USB-UART Bridge vs. Native USB MCU', fr: 'ATmega328P + Pont USB-UART dédié vs MCU USB natif' },
          tradeoff: {
            en: 'An ATmega32U4 (5.25 €) offered native USB but added complex USB stack debugging and higher unit cost; ATmega328P-AU (2.11 €) required an external bridge.',
            fr: 'L’ATmega32U4 (5,25 €) intégrait l’USB natif mais alourdissait le coût unitaire et le risque logiciel de pile USB ; l’ATmega328P-AU (2,11 €) exigeait un pont externe.',
          },
          outcome: {
            en: 'Offloading USB enumeration to a hardware bridge kept firmware deterministic, cut MCU cost by 60%, and left 5 spare GPIOs.',
            fr: 'La décharge matérielle de l’USB a sécurisé le déterminisme temps réel, réduit le coût MCU de 60 % et conservé 5 GPIO de réserve.',
          },
        },
        {
          title: { en: 'Pre-Fabrication Verification of 16 MHz / 115,200-Baud UART Error', fr: 'Vérification amont de l’écart d’horloge UART à 115 200 bauds' },
          tradeoff: {
            en: 'At 16 MHz, the ATmega328P hardware baud divider yields a +2.12% rate error—slightly outside generic ±1.5% datasheet guidelines, posing a risk of silent serial corruption.',
            fr: 'À 16 MHz, le diviseur matériel de l’ATmega328P génère un écart de +2,12 %, au-delà de la recommandation générique de ±1,5 %.',
          },
          outcome: {
            en: 'Simulated back-to-back 8N1 frames in Python (SIM01) across both ×8 and ×16 receiver sampling models, proving 0% bit-error rate up to +6.25% drift with >4% safety margin.',
            fr: 'Simulation Python de trames 8N1 dos à dos (SIM01) démontrant 0 % d’erreur binaire jusqu’à +6,25 %, garantissant une marge de sécurité > 4 % avant gravure.',
          },
        },
        {
          title: { en: 'Passive PWM Piezo vs. Fixed-Frequency Electromechanical Buzzer', fr: 'Transducteur piézo passif PWM vs buzzer électromécanique' },
          tradeoff: {
            en: 'Standard electromechanical buzzers resonate at a single tone and draw higher inductive spike currents.',
            fr: 'Les buzzers électromécaniques classiques sont mono-fréquence et génèrent des appels de courant inductifs.',
          },
          outcome: {
            en: 'Selected passive SMD piezo PKMCS0909E4000-R1 driven by Timer2 PWM (PB3), delivering verified 880.3 Hz (hit) and 110.04 Hz (miss) tones within the 82 mA budget.',
            fr: 'Sélection du transducteur piézo CMS PKMCS0909E4000-R1 piloté par Timer2 PWM, restituant exactement 880,3 Hz et 110,04 Hz dans le budget de 82 mA.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: '21 / 21 automated verification checks passed (0 failures) over 496,461,911 simulated AVR cycles: mean button-to-buzzer latency 783.8 µs (max 798.1 µs), chronometer accuracy within ±1 ms across 100–1,900 ms, 2.4 ms mechanical bounce rejected cleanly, and 10 malformed serial frames ignored without state corruption.',
          fr: '21 / 21 tests automatisés validés (0 échec) sur 496 461 911 cycles AVR simulés : latence moyenne bouton→buzzer de 783,8 µs (max 798,1 µs), précision chronométrique ±1 ms de 100 à 1 900 ms, réjection des rebonds de 2,4 ms et immunité sur 10 trames corrompues.',
        },
        {
          en: 'Delivered complete ISO 9001 client manufacturing package (C1_DDC_EQ14, C1_DDF_EQ14, Gerbers, Pick-and-Place CSV, IPC netlist) ready for series PCB production.',
          fr: 'Livraison d’un dossier client complet conforme ISO 9001 (C1_DDC_EQ14, C1_DDF_EQ14, Gerbers, fichier placement CMS, netlist IPC) prêt pour fabrication série.',
        },
      ],
      transferableMscSkills: [
        { en: 'Model-based de-risking & hardware-software V&V prior to physical manufacturing cost commitment (SDM / IEM).', fr: 'Dérisquage par simulation et V&V matériel-logiciel avant engagement des coûts de fabrication (SDM / IEM).' },
        { en: 'ISO 9001 industrial documentation discipline, BOM cost trade-offs, and Design for Manufacturing (DFM).', fr: 'Discipline documentaire industrielle ISO 9001, optimisation BOM et Design for Manufacturing (DFM).' },
      ],
    },
    gallery: [
      {
        type: 'image',
        src: '/images/jrc-pcb-top.webp',
        storySection: '03',
        alt: {
          en: 'KiCad top-side 3D PCB render of the 80x80 mm Module Joueur board',
          fr: 'Rendu KiCad face supérieure du PCB 80x80 mm Module Joueur',
        },
        caption: {
          en: '2-layer 80 × 80 mm SMD PCB layout (Team 14) featuring ATmega328P-AU (IC1), CY7C65213 USB-UART bridge (IC2), 16 MHz quartz (Y1), 4 tactile switches, flush reset, RGB LEDs, and piezo buzzer.',
          fr: 'Routage PCB CMS double face 80 × 80 mm (Équipe 14) intégrant ATmega328P-AU (IC1), pont CY7C65213 (IC2), quartz 16 MHz (Y1), boutons, LEDs RGB et buzzer.',
        },
        aspect: 'square',
      },
      {
        type: 'image',
        src: '/images/jrc-uart-tolerance.webp',
        storySection: '04',
        alt: {
          en: 'SIM01 matplotlib graph verifying 0% UART bit error rate at +2.12% baud rate mismatch for 115200 8N1',
          fr: 'Courbe SIM01 vérifiant 0 % d’erreur binaire UART à +2,12 % d’écart de débit (115 200 bauds 8N1)',
        },
        caption: {
          en: 'SIM01 UART tolerance analysis: proving 0% bit error rate at the +2.12% operating point (16 MHz / U2X=1) with >4% margin before framing errors occur.',
          fr: 'Analyse de tolérance UART SIM01 : démonstration de 0 % d’erreur binaire au point +2,12 % (16 MHz / U2X=1) avec plus de 4 % de marge.',
        },
        aspect: 'wide',
      },
      {
        type: 'image',
        src: '/images/jrc-schematic-usb.webp',
        storySection: '02',
        alt: {
          en: 'KiCad electrical schematic sheet 1 showing USB-B power, CY7C65213 bridge, crystal, buttons, and piezo buzzer',
          fr: 'Schéma électrique KiCad feuille 1 : alimentation USB-B, pont CY7C65213, quartz, boutons et buzzer',
        },
        caption: {
          en: 'KiCad Schematic Sheet 1: USB-B power & decoupling, CY7C65213 USB-UART bridge, BAT54S DTR protection, 16 MHz oscillator, tactile inputs, and PWM buzzer.',
          fr: 'Schéma KiCad (feuille 1) : alimentation USB-B et découplage, pont CY7C65213, protection DTR BAT54S, quartz 16 MHz, entrées boutons et buzzer PWM.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/jrc-schematic-mcu.webp',
        storySection: '02',
        alt: {
          en: 'KiCad electrical schematic sheet 2 showing ATmega328P-AU pinout and 5 RGB/status LED current-limiting drivers',
          fr: 'Schéma électrique KiCad feuille 2 : brochage ATmega328P-AU et commande des 5 LEDs avec résistances de limitation',
        },
        caption: {
          en: 'KiCad Schematic Sheet 2: Direct 18-I/O mapping on ATmega328P-AU driving 4 common-anode RGB LEDs and dedicated green status indicator.',
          fr: 'Schéma KiCad (feuille 2) : pilotage direct des 18 E/S sur ATmega328P-AU commandant 4 LEDs RGB anode commune et la LED d’état.',
        },
        aspect: 'landscape',
      },
    ],
  },

  // =========================================================================
  // 05. 144 MHZ HB9CV DIRECTIONAL ANTENNA & PORTABLE RF DIRECTION FINDER
  // =========================================================================
  {
    slug: 'hb9cv-144mhz-antenna',
    rank: '05',
    category: 'rf-robotics',
    secondaryCategories: ['systems-hardware'],
    categoryLabel: {
      en: 'RF Engineering · Field Validation',
      fr: 'Ingénierie RF · Validation Terrain',
    },
    year: '2026',
    status: {
      en: 'Field-Validated for Client (ARGG)',
      fr: 'Validé sur Terrain pour Client (ARGG)',
    },
    title: {
      en: '144 MHz HB9CV Directional Antenna & Portable SDR Direction Finder',
      fr: 'Antenne Directionnelle HB9CV 144 MHz & Radiogoniomètre Portable SDR',
    },
    shortTitle: {
      en: '144 MHz HB9CV Antenna & SDR',
      fr: 'Antenne HB9CV 144 MHz & SDR',
    },
    subtitle: {
      en: 'End-to-end RF engineering for a real external client (ARGG): MMANA-GAL electromagnetic simulation, Smith-chart 50 Ω L-matching, VNA characterization, and wooded ARDF field trials.',
      fr: "Conception RF complète pour un client réel (ARGG) : simulation EM MMANA-GAL, adaptation 50 Ω sur abaque de Smith, mesures VNA et validation terrain en chasse au renard (ARDF).",
    },
    cardSummary: {
      en: 'Selected compact HB9CV (1.04×0.26 m) over 3-element Yagi via multi-criteria FAD, matched Z = 40.86 + j431.4 Ω to 50 Ω via USimmics (S11 < -13.7 dB across 143–145 MHz), and integrated RTL-SDR v3 + GNU Radio on a handheld Surface tablet.',
      fr: 'Choix de l’HB9CV compacte (1,04×0,26 m) face à la Yagi par FAD, adaptation de Z = 40,86 + j431,4 Ω à 50 Ω sous USimmics (S11 < -13,7 dB sur 143–145 MHz) et intégration RTL-SDR v3 + GNU Radio sur tablette Surface.',
    },
    organization: {
      en: 'Client: Association de Radio Goniométrie de Gironde (ARGG) · IUT GEII',
      fr: 'Client : Association de Radio Goniométrie de Gironde (ARGG) · IUT GEII',
    },
    logos: [ORG_LOGOS.iutGeii],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'RF & Systems Design Engineer (Team 104 · 2-Engineer Binôme)',
      fr: 'Ingénieur Conception RF & Système (Équipe 104 · Binôme)',
    },
    duration: { en: 'Jan – Mar 2026', fr: 'Janv. – Mars 2026' },
    coverImage: '/images/hb9cv-field-test.webp',
    coverAlt: {
      en: 'Outdoor ARDF field test of the 144 MHz HB9CV tape-measure antenna with RTL-SDR v3 and Surface tablet running live GNU Radio waterfall',
      fr: 'Essai terrain en forêt de l’antenne HB9CV 144 MHz à rubans acier avec clé RTL-SDR v3 et tablette Surface affichant le waterfall GNU Radio',
    },
    stack: [
      'MMANA-GAL (EM Sim)',
      'USimmics / Smith Chart',
      'VNA (.s1p Metrology)',
      'RTL-SDR v3 (R820T2)',
      'GNU Radio Companion',
      'FAD Decision Matrix',
    ],
    cardHighlights: [
      { en: 'Ga 8.99 dBi · F/B 6.62 dB (> 3 dB Spec)', fr: 'Ga 8,99 dBi · F/B 6,62 dB (> 3 dB CDC)' },
      { en: 'S11 < -13.7 dB Across 143–145 MHz', fr: 'S11 < -13,7 dB sur 143–145 MHz' },
      { en: 'Real Client · ARGG Field Validation', fr: 'Client Réel · Validation Terrain ARGG' },
    ],
    metrics: [
      { value: '8.99 dBi', label: { en: 'MMANA-GAL Simulated Gain', fr: 'Gain Simulé MMANA-GAL' } },
      { value: '6.62 dB', label: { en: 'Front-to-Back Ratio', fr: 'Rapport Avant / Arrière' } },
      { value: '-33.5 dB', label: { en: 'S11 at 145 MHz (Matched)', fr: 'S11 à 145 MHz (Adapté)' } },
      { value: '< 1.4 kg', label: { en: 'All-in-One Handheld Mass', fr: 'Masse Totale Portable' } },
    ],
    rfSimMode: 'hb9cv-cardioid',
    model3d: 'hb9cv',
    mscTracks: ['iem', 'sdm'],
    mscFitTag: {
      iem: { en: 'IEM FIT · Client Specs & VNA Qual.', fr: 'AXE IEM · Cahier des Charges & VNA' },
      sdm: { en: 'SDM FIT · EM Sim → Field Hardware', fr: 'AXE SDM · Sim. EM → Prototype Terrain' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'The Gironde Radio Direction-Finding Association (ARGG) required a compact, single-handed 144 MHz VHF direction-finding ("fox-hunting" / ARDF) receiver combining antenna, SDR dongle, and 10-inch Windows Surface display into an all-in-one portable unit under 1,400 g and 0.6 × 1.2 m.',
          fr: "L'Association de Radio Goniométrie de Gironde (ARGG) souhaitait un équipement portable tout-en-un de chasse au renard radio (ARDF) à 144 MHz intégrant antenne directive, récepteur SDR et tablette Windows Surface 10 pouces, maniable à une main sous 1 400 g et 0,6 × 1,2 m.",
        },
        {
          en: 'Conventional 3-element Yagi antennas at 2-meter wavelength (λ = 2.08 m) exceed the compactness limit and catch on dense forest branches, while unmatched phased antennas suffer severe reflection loss (S11 ≈ 0 dB) that kills weak beacon sensitivity.',
          fr: "À la longueur d'onde de 2 m (λ = 2,08 m), une antenne Yagi 3 éléments classique dépasse le gabarit imposé et s'accroche dans les sous-bois, tandis qu'une antenne phasée non adaptée subit une réflexion quasi totale (S11 ≈ 0 dB) compromettant la détection des balises faibles.",
        },
      ],
      systemArchitecture: [
        {
          en: 'We engineered a phased two-element HB9CV directional antenna (reflector 1.042 m, director 0.958 m, compact 0.26 m boom) using flexible steel tape-measure radiating elements that spring back after hitting vegetation. A 12-segment MMANA-GAL electromagnetic model quantified raw impedance (Z = 40.86 + j431.38 Ω) and radiation directivity (8.99 dBi gain, 6.62 dB front-to-back ratio, 120° azimuth beamwidth).',
          fr: "Nous avons conçu une antenne directive phasée HB9CV à deux éléments (réflecteur 1,042 m, directeur 0,958 m, boom compact de 0,26 m) réalisée en ruban de mètre acier à mémoire de forme résistant aux chocs en forêt. Une modélisation électromagnétique MMANA-GAL en 12 segments a caractérisé son impédance brute (Z = 40,86 + j431,38 Ω) et sa directivité (gain 8,99 dBi, F/B 6,62 dB, ouverture azimut 120°).",
        },
        {
          en: 'To match this highly inductive impedance (L_eq = 476 nH) to the 50 Ω RTL-SDR v3 input, we synthesized a two-component L-network in USimmics/Smith Chart (series capacitor C = 2.4 pF, shunt inductor L = 120 nH normalized values). The matched RF signal feeds an RTL-SDR v3 (R820T2 tuner) mounted directly on the boom, streaming into a real-time GNU Radio Companion waterfall on the handheld tablet.',
          fr: "Pour adapter cette impédance fortement inductive (L_eq = 476 nH) aux 50 Ω de la clé RTL-SDR v3, nous avons dimensionné sur abaque de Smith sous USimmics un réseau d'adaptation en L (condensateur série 2,4 pF, inductance parallèle 120 nH en valeurs normalisées). Le signal RF adapté attaque une clé RTL-SDR v3 (tuner R820T2) fixée sur le boom et reliée au waterfall GNU Radio temps réel sur la tablette.",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'Multi-Criteria Selection (FAD)', fr: 'Matrice de Décision (FAD)' },
          detail: {
            en: 'HB9CV scored 25/25 vs. Yagi 0/25 (disqualified on 1.04×0.83 m footprint); steel/carbon elements scored 40 vs. silver 15 on field durability/mass.',
            fr: 'L’HB9CV obtient 25/25 contre 0/25 pour la Yagi (hors gabarit 1,04×0,83 m) ; l’acier/carbone obtient 40 contre 15 pour l’argent sur la robustesse terrain.',
          },
        },
        {
          layer: { en: 'MMANA-GAL 12-Segment EM Model', fr: 'Simulation EM MMANA-GAL (12 segments)' },
          detail: {
            en: 'Verified 8.99 dBi gain, 6.62 dB F/B rejection (>3 dB spec), and 120° azimuth / 60° elevation aperture (<160° spec).',
            fr: 'Validation du gain (8,99 dBi), du rapport F/B (6,62 dB > 3 dB) et de l’ouverture 120° azimut / 60° élévation (< 160°).',
          },
        },
        {
          layer: { en: 'Smith-Chart 50 Ω L-Matching', fr: 'Adaptation 50 Ω sur Abaque de Smith' },
          detail: {
            en: 'Ideal match S11 = -63.2 dB (144 MHz); real normalized components (2.4 pF / 120 nH) maintain S11 between -13.7 dB and -33.5 dB over 143–145 MHz.',
            fr: 'Adaptation théorique S11 = -63,2 dB (144 MHz) ; composants réels (2,4 pF / 120 nH) maintenant S11 entre -13,7 dB et -33,5 dB sur 143–145 MHz.',
          },
        },
        {
          layer: { en: 'VNA Metrology & Field ARDF', fr: 'Métrologie VNA & Chasse au Renard' },
          detail: {
            en: 'Vector Network Analyzer (.s1p) verification followed by live wooded beacon-tracking tests with GNU Radio waterfall.',
            fr: 'Mesures VNA (.s1p) en laboratoire suivies de campagnes réelles de localisation de balises 144 MHz en milieu boisé.',
          },
        },
      ],
      roleIntro: {
        en: 'Co-authoring the full Conception Dossier (B1_DDC_EQ104_V3) and Verification Dossier (CDR_DDV_EQ104_v1) in a two-engineer binôme, I led the HB9CV vs. Yagi trade-off analysis, MMANA-GAL modeling, USimmics impedance matching, physical assembly, and live field testing.',
        fr: "Co-auteur du Dossier de Conception (B1_DDC_EQ104_V3) et du Dossier de Vérification (CDR_DDV_EQ104_v1) en binôme, j'ai mené l'étude comparative FAD, la modélisation MMANA-GAL, l'adaptation d'impédance USimmics, l'assemblage mécanique et les essais terrain.",
      },
      decisions: [
        {
          title: { en: 'HB9CV Compact Phased Array over Classic 3-Element Yagi', fr: 'HB9CV Phasée Compacte vs Yagi 3 Éléments' },
          tradeoff: {
            en: 'A 3-element Yagi offered straightforward feed impedance but required an 83 cm boom, violating the client’s 60 cm width limit.',
            fr: 'Une Yagi 3 éléments simplifiait l’alimentation mais exigeait un boom de 83 cm, violant la contrainte client de 60 cm.',
          },
          outcome: {
            en: 'The 26 cm-boom HB9CV delivered strong front-to-back directivity (6.62 dB) in 3× less depth while fitting cleanly beside the 10-inch Surface mount.',
            fr: 'L’HB9CV (boom de 26 cm) offre une directivité F/B de 6,62 dB dans un encombrement 3× moindre, intégrant naturellement la tablette Surface 10".',
          },
        },
        {
          title: { en: 'Sensitivity Check with Standardized Lab Component Values', fr: 'Vérification de robustesse aux composants normalisés' },
          tradeoff: {
            en: 'Exact calculated values (2.452 pF, 116.84 nH) do not exist off-the-shelf and tolerances can detune narrowband VHF matching.',
            fr: 'Les valeurs idéales calculées (2,452 pF, 116,84 nH) n’existent pas en standard et les tolérances peuvent désaccorder le circuit VHF.',
          },
          outcome: {
            en: 'Re-simulated with normalized 2.4 pF (±0.2 pF) and 120 nH (±6 nH) lab components, confirming S11 < -13.7 dB across the entire 143–145 MHz band.',
            fr: 'Resimulation avec composants standard 2,4 pF et 120 nH confirmant S11 < -13,7 dB sur toute la bande utile 143–145 MHz.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: '100% compliance with all ARGG client requirements (frequency 144 ± 2 MHz, S11 < -10 dB, F/B > 3 dB, beamwidth < 160°, dimensions < 0.6×1.2 m, all-in-one mass < 1,400 g).',
          fr: 'Conformité à 100 % avec l’ensemble des exigences client ARGG (fréquence 144 ± 2 MHz, S11 < -10 dB, F/B > 3 dB, ouverture < 160°, gabarit < 0,6×1,2 m, masse < 1 400 g).',
        },
        {
          en: 'Successfully located hidden 144 MHz radio beacons outdoors using real-time GNU Radio waterfall peaks directly on the boom-mounted tablet.',
          fr: 'Localisation réussie en extérieur de balises radio 144 MHz grâce aux pics waterfall GNU Radio affichés en direct sur la tablette embarquée.',
        },
      ],
      transferableMscSkills: [
        { en: 'Client-driven systems engineering linking electromagnetic simulation, physical material trade-offs, and ergonomic field constraints (SDM / IEM).', fr: 'Ingénierie système orientée client reliant simulation EM, choix matériaux et ergonomie terrain (SDM / IEM).' },
        { en: 'Quantitative verification discipline bridging ideal theoretical models with real-world component tolerances and VNA measurements.', fr: 'Rigueur de vérification reliant modèles théoriques idéaux, tolérances composants réelles et mesures VNA.' },
      ],
    },
    gallery: [
      {
        type: 'image',
        src: '/images/hb9cv-field-test.webp',
        storySection: '04',
        alt: {
          en: 'Outdoor ARDF test with live GNU Radio waterfall on Surface tablet mounted to the 144 MHz HB9CV antenna',
          fr: 'Essai ARDF en extérieur avec waterfall GNU Radio en direct sur tablette montée sur l’antenne HB9CV 144 MHz',
        },
        caption: {
          en: 'Live wooded field validation: Surface tablet showing 144 MHz beacon bursts in GNU Radio Companion, fed by the boom-mounted RTL-SDR v3 and steel tape-measure HB9CV array.',
          fr: 'Validation terrain en forêt : tablette Surface affichant les impulsions balise 144 MHz sous GNU Radio, alimentée par la clé RTL-SDR v3 et les brins ruban acier HB9CV.',
        },
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: '/images/hb9cv-prototype.webp',
        storySection: '01',
        alt: {
          en: 'Clean product cutout of the assembled 144 MHz HB9CV portable direction-finding unit',
          fr: 'Vue détourée du prototype complet du radiogoniomètre portable HB9CV 144 MHz',
        },
        caption: {
          en: 'Integrated all-in-one prototype: spring-steel reflector & director, coax gamma phasing line, RTL-SDR v3 dongle, aluminum boom, and 3D-printed tablet cradle.',
          fr: 'Prototype tout-en-un assemblé : réflecteur et directeur en ruban acier, ligne de phase coaxiale, RTL-SDR v3, boom aluminium et support tablette imprimé 3D.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/hb9cv-mmana-polar.webp',
        storySection: '02',
        alt: {
          en: 'MMANA-GAL 2D azimuth and elevation polar radiation diagrams of the 144 MHz HB9CV antenna',
          fr: 'Diagrammes de rayonnement polaires 2D MMANA-GAL de l’antenne HB9CV à 144 MHz',
        },
        caption: {
          en: 'MMANA-GAL 12-segment radiation patterns: 8.99 dBi gain, 6.62 dB front-to-back ratio, and 120° azimuth beamwidth at 144.000 MHz.',
          fr: 'Diagrammes de rayonnement MMANA-GAL (12 segments) : gain 8,99 dBi, rapport F/B 6,62 dB et ouverture azimut 120° à 144,000 MHz.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/hb9cv-smith-matching.webp',
        storySection: '02',
        alt: {
          en: 'USimmics Smith chart and S11 return loss simulation with normalized 2.4 pF and 120 nH matching components',
          fr: 'Simulation USimmics (abaque de Smith et S11) avec composants normalisés 2,4 pF et 120 nH',
        },
        caption: {
          en: 'USimmics impedance-matching simulation with standard lab values (L = 120 nH, C = 2.4 pF): Z = 50.3 Ω at resonance, S11 < -13.7 dB across 143–145 MHz.',
          fr: 'Simulation d’adaptation d’impédance sous USimmics avec composants normalisés (L = 120 nH, C = 2,4 pF) : Z = 50,3 Ω à la résonance et S11 < -13,7 dB sur 143–145 MHz.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/hb9cv-bench.webp',
        storySection: '03',
        alt: {
          en: 'Bench view of the HB9CV 144 MHz antenna prototype in the IUT RF lab',
          fr: 'Vue d’atelier de l’antenne HB9CV 144 MHz au laboratoire RF de l’IUT',
        },
        caption: {
          en: 'Laboratory integration check prior to VNA S11 sweep and outdoor ARDF deployment.',
          fr: 'Vérification d’intégration mécanique en laboratoire avant mesures VNA et campagne terrain.',
        },
        aspect: 'portrait',
      },
    ],
  },

  // =========================================================================
  // 06. 433.92 MHZ RF REVERSE-ENGINEERING & HACKRF ONE TEST BENCH
  // =========================================================================
  {
    slug: 'hackrf-433mhz-bench',
    rank: '06',
    category: 'rf-robotics',
    secondaryCategories: ['systems-hardware'],
    categoryLabel: {
      en: 'RF Security & SDR · Software-Hardware Bridge',
      fr: 'Sécurité RF & SDR · Pont Logiciel-Matériel',
    },
    year: '2025–2026',
    status: {
      en: '100% Hardware-Validated',
      fr: 'Validé à 100 % sur Matériel',
    },
    title: {
      en: '433.92 MHz RF Protocol Reverse-Engineering & HackRF One Test Bench',
      fr: 'Rétro-ingénierie Protocole RF 433,92 MHz & Banc de Test SDR (HackRF One)',
    },
    shortTitle: {
      en: '433.92 MHz HackRF SDR Bench',
      fr: 'Banc SDR HackRF 433,92 MHz',
    },
    subtitle: {
      en: 'Captured, decoded, and synthesized an undocumented 52-bit OOK/ASK radio protocol on 433.92 MHz via Python UDP chunking, GNU Radio, and HackRF One to audit a physical RF lock.',
      fr: "Capture, décodage complet d'une trame OOK/ASK non documentée de 52 bits à 433,92 MHz et automatisation Python/UDP → GNU Radio → HackRF One pour auditer un coffre-fort RF.",
    },
    cardSummary: {
      en: 'Reverse-engineered a PT2262-class OOK/PWM remote (1,024 combinations), resolved Windows UDP buffer overflows via 1024-byte chunking, synchronized 1 MHz HackRF timing (α ≈ 135 µs), and achieved 100% programmatic unlocking of the target safe.',
      fr: 'Rétro-ingénierie d’une télécommande OOK/PWM type PT2262 (1 024 codes), résolution des saturations UDP Windows par chunking 1024 octets, calage temporel à 1 MHz (α ≈ 135 µs) et ouverture logicielle validée à 100 %.',
    },
    organization: {
      en: 'IUT de Bordeaux — BUT2 GEII SDR Cybersecurity Lab',
      fr: 'IUT de Bordeaux — Projet SDR & Sécurité RF (BUT2 GEII)',
    },
    logos: [ORG_LOGOS.iutGeii],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'RF Reverse-Engineering & Python/SDR Developer',
      fr: 'Ingénieur Rétro-ingénierie RF & Développement Python/SDR',
    },
    duration: { en: '2025 – 2026', fr: '2025 – 2026' },
    coverImage: '/images/hackrf-ook-waveform.webp',
    coverAlt: {
      en: 'Demodulated 52-bit OOK/ASK pulse-width modulated RF waveform captured at 433.92 MHz',
      fr: 'Chronogramme de la trame RF OOK/ASK 52 bits démodulée à 433,92 MHz',
    },
    stack: [
      'HackRF One (TX/RX)',
      'GNU Radio Companion',
      'Python (UDP Sockets)',
      'OOK / ASK & PWM',
      'Osmocom Sink / WinUSB',
      'Signal Reverse Eng.',
    ],
    cardHighlights: [
      { en: '52-Bit Undocumented Frame Decoded', fr: 'Trame 52 Bits Non Documentée Décodée' },
      { en: '1,024-Code Automated SDR Sweep', fr: 'Balayage SDR Automatisé (1 024 Codes)' },
      { en: '100% Remote Hardware Unlock', fr: 'Ouverture Matérielle Validée à 100 %' },
    ],
    metrics: [
      { value: '433.92 MHz', label: { en: 'ISM Band Carrier', fr: 'Porteuse Bande ISM' } },
      { value: '52 bits', label: { en: 'Decoded OOK Frame', fr: 'Trame OOK Décodée' } },
      { value: '1,024', label: { en: 'Exhausted Keyspace', fr: 'Combinaisons Balayées' } },
      { value: '135 µs', label: { en: 'Base Pulse Width α', fr: 'Durée Impulsion α' } },
    ],
    model3d: 'safe',
    mscTracks: ['sdm', 'tmi'],
    mscFitTag: {
      sdm: { en: 'SDM FIT · RF Signal & Hardware Sec.', fr: 'AXE SDM · Signal RF & Sécurité Mat.' },
      tmi: { en: 'TMI/EIT FIT · IoT Risk & Compliance', fr: 'AXE TMI/EIT · Risque IoT & Conformité' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'Legacy ISM-band wireless actuators operating on 433.92 MHz frequently rely on fixed-code On-Off Keying (OOK/ASK) without rolling codes or cryptographic authentication. The goal of this applied cybersecurity project was to systematically reverse-engineer an undocumented RF remote controlling a physical electronic safe (10-bit DIP keyspace = 1,024 combinations) and build a reliable software-defined test bench demonstrating its vulnerability.',
          fr: "De nombreux actionneurs sans fil grand public sur la bande ISM 433,92 MHz reposent encore sur une modulation OOK/ASK à code fixe sans authentification cryptographique. L'objectif de ce projet de sécurité RF était de rétro-ingénierier intégralement le protocole inconnu d'un coffre-fort radiocommandé (10 DIP-switchs = 1 024 combinaisons) et de concevoir un banc de test SDR reproductible.",
        },
      ],
      systemArchitecture: [
        {
          en: 'The attack-and-test pipeline links a dynamic Python frame synthesizer to a HackRF One transceiver through GNU Radio Companion over localhost UDP (port 1234). First, we captured and inspected the original remote’s baseband burst, discovering that the safe did not expect 10 raw bits but a structured 52-bit frame: a 12-bit zero header, doubled payload bits (0 → 00, 1 → 11), and a synchronization trailer encoded with pulse-width timing α ≈ 135 µs.',
          fr: "La chaîne d'émission couple un synthétiseur de trames Python à un émetteur-récepteur HackRF One piloté par GNU Radio Companion via un socket UDP local (port 1234). L'analyse temporelle du signal original a révélé que le récepteur n'attendait pas 10 bits bruts mais une trame complète de 52 bits : en-tête de 12 zéros, doublement de chaque bit utile (0 → 00, 1 → 11) et bit de synchronisation final cadencés à α ≈ 135 µs.",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'Protocol Reverse Engineering', fr: 'Rétro-ingénierie du Protocole' },
          detail: {
            en: 'Isolated PT2262-like OOK/PWM encoding: 12-bit header + doubled data bits + sync trailer (52 bits total, α ≈ 135 µs).',
            fr: 'Identification du codage OOK/PWM type PT2262 : en-tête 12 bits + données doublées + synchro (52 bits, α ≈ 135 µs).',
          },
        },
        {
          layer: { en: 'UDP Chunking & Clock Sync', fr: 'Chunking UDP & Synchronisation' },
          detail: {
            en: 'Resolved Windows WinError 10040 UDP datagram overflow via 1,024-byte packetization and unified 1 MHz sample rates across Python and Osmocom Sink.',
            fr: 'Résolution du dépassement UDP Windows (WinError 10040) par découpage en paquets de 1 024 octets et unification à 1 MS/s entre Python et Osmocom.',
          },
        },
        {
          layer: { en: 'Hardware Driver & RF Gain Staging', fr: 'Pilotes Matériels & Gains RF' },
          detail: {
            en: 'Configured WinUSB via Zadig, tuned HackRF One RF/IF/BB gains, and calibrated 6–10× frame repetitions with inter-code silence for reliable receiver validation.',
            fr: 'Configuration WinUSB sous Zadig, réglage fin des gains RF/IF/BB du HackRF One et cadencement à 6–10 répétitions/code pour valider le décodeur.',
          },
        },
      ],
      roleIntro: {
        en: 'I performed baseband waveform decoding, diagnosed and fixed OS-level UDP/driver bottlenecks, tuned GNU Radio and HackRF transmission parameters, and wrote the Python brute-force synthesis engine.',
        fr: "J'ai assuré l'analyse temporelle des trames capturées, le diagnostic des blocages bas niveau (UDP Windows, pilotes WinUSB), le réglage de la chaîne GNU Radio/HackRF et l'écriture du générateur de balayage Python.",
      },
      decisions: [
        {
          title: { en: '1,024-Byte UDP Chunking to Eliminate Windows Socket Drops', fr: 'Découpage UDP en paquets de 1 024 octets' },
          tradeoff: {
            en: 'Sending full synthesized baseband waveforms in a single UDP call triggered Windows WinError 10040 (message exceeds datagram limit).',
            fr: 'L’envoi d’une trame complète en bande de base dans un seul datagramme provoquait l’exception Windows WinError 10040.',
          },
          outcome: {
            en: 'Implemented deterministic 1,024-byte streaming chunks matching GNU Radio’s UDP source buffer, eliminating packet drops across all 1,024 combinations.',
            fr: 'Streaming déterministe par paquets de 1 024 octets alignés sur le tampon GNU Radio, supprimant toute perte de trame sur les 1 024 codes.',
          },
        },
        {
          title: { en: 'Receiver-Paced Repetition & Silence Windows', fr: 'Cadencement adapté au temps d’intégration du récepteur' },
          tradeoff: {
            en: 'Transmitting codes back-to-back at maximum throughput outpaced the safe’s low-cost RF decoder, causing false misses on the true key.',
            fr: 'Un envoi trop rapide dépassait la latence du décodeur du coffre, faisant manquer la bonne combinaison.',
          },
          outcome: {
            en: 'Inserted 6–10 frame bursts per key separated by calibrated inter-frame silence, reliably triggering the motorized latch on the exact combination.',
            fr: 'Ajout de salves de 6 à 10 répétitions espacées de silences calibrés, déclenchant de manière fiable l’ouverture du verrou motorisé.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: '100% end-to-end validation: the Python + GNU Radio + HackRF One bench swept the 10-switch keyspace and programmatically unlocked the physical RF safe without touching the original remote.',
          fr: "Validation de bout en bout à 100 % : le banc Python + GNU Radio + HackRF One a balayé l'espace des 10 switchs et déverrouillé le coffre-fort physique à distance sans utiliser la télécommande d'origine.",
        },
        {
          en: 'Demonstrated full-stack debugging fluency across physical RF layers, USB drivers (WinUSB), local networking (UDP), and real-time DSP.',
          fr: "Démonstration d'une maîtrise complète du débogage multi-couches : physique RF, pilotes USB (WinUSB), réseau local (UDP) et traitement du signal temps réel.",
        },
      ],
      transferableMscSkills: [
        { en: 'Systematic root-cause debugging across hardware, OS drivers, networking, and signal timing.', fr: 'Diagnostic systématique de pannes complexes à l’interface matériel, pilotes OS, réseau et timing RF.' },
        { en: 'Hardware security mindset crucial for connected industrial and IoT product engineering (SDM / EIT).', fr: 'Culture sécurité matérielle indispensable pour la conception de systèmes industriels et IoT connectés (SDM / EIT).' },
      ],
    },
    gallery: [
      {
        type: 'image',
        src: '/images/hackrf-ook-waveform.webp',
        storySection: '01',
        alt: {
          en: 'Captured 433.92 MHz OOK/ASK 52-bit pulse train showing header and doubled payload bits',
          fr: 'Train d’impulsions OOK/ASK 52 bits capturé à 433,92 MHz (en-tête et bits doublés)',
        },
        caption: {
          en: 'Reverse-engineered 52-bit OOK/PWM frame structure at 433.92 MHz (time axis in µs).',
          fr: 'Structure temporelle de la trame OOK/PWM 52 bits rétro-ingénieriée à 433,92 MHz (axe en µs).',
        },
        aspect: 'wide',
      },
      {
        type: 'image',
        src: '/images/hackrf-safe-setup.webp',
        storySection: '04',
        alt: {
          en: 'HackRF One SDR transceiver beside the unlocked electronic RF safe',
          fr: 'Émetteur-récepteur HackRF One à côté du coffre-fort électronique déverrouillé',
        },
        caption: {
          en: 'Physical target validation: HackRF One SDR transceiver next to the RF-controlled safe unlocked programmatically via Python + GNU Radio.',
          fr: 'Validation sur cible réelle : HackRF One à côté du coffre-fort RF ouvert à distance par le script Python + GNU Radio.',
        },
        aspect: 'landscape',
      },
      {
        type: 'image',
        src: '/images/hackrf-signal-burst.webp',
        storySection: '03',
        alt: {
          en: 'Synthesized RF transmission signal burst from GNU Radio Companion',
          fr: 'Salve de signal RF synthétisée sous GNU Radio Companion',
        },
        caption: {
          en: 'Synthesized baseband burst verified in GNU Radio Companion before over-the-air HackRF One transmission.',
          fr: 'Salve bande de base synthétisée et vérifiée sous GNU Radio avant émission radio via HackRF One.',
        },
        aspect: 'landscape',
      },
    ],
  },

  // =========================================================================
  // 07. AUTONOMOUS ROBOTICS & MECHATRONICS (DU ROBOTIQUE & MINI-SUMO)
  // =========================================================================
  {
    slug: 'autonomous-robotics',
    rank: '07',
    category: 'rf-robotics',
    secondaryCategories: ['systems-hardware'],
    categoryLabel: {
      en: 'Robotics & Mechatronics · DU Robotique',
      fr: 'Robotique & Mécatronique · DU Robotique',
    },
    year: '2024–2026',
    status: {
      en: 'Completed (Multiple Platforms)',
      fr: 'Réalisé (Multi-plateformes)',
    },
    title: {
      en: 'Autonomous Robotics & Mechatronics — Mini-Sumo, Maze LIDAR & 6-Axis Kinematics',
      fr: 'Robotique Autonome & Mécatronique — Mini-Sumo, Labyrinthe LIDAR & Cinématique 6 Axes',
    },
    shortTitle: {
      en: 'Autonomous Robotics (DU & Mini-Sumo)',
      fr: 'Robotique Autonome (DU & Mini-Sumo)',
    },
    subtitle: {
      en: 'Parallel University Diploma in Robotics & GEII mechatronics track: full-cycle 335.6 g autonomous Mini-Sumo robot, Raspberry Pi/LIDAR maze navigation, and RoboDK 6-axis kinematics.',
      fr: "Double cursus DU Robotique & mécatronique GEII : robot Mini-Sumo autonome de 335,6 g (PCB + CAO 3D), navigation labyrinthe Raspberry Pi/LIDAR et cinématique industrielle 6 axes sous RoboDK.",
    },
    cardSummary: {
      en: 'Combined embedded mechatronics and autonomous control across three hardware/simulation platforms: competition Mini-Sumo (custom PCB, ATmega328P, Sharp IR, 335.59 g), LIDAR maze solver, and RoboDK 6-axis/Dobot Magician kinematics.',
      fr: 'Synthèse mécatronique et robotique autonome sur trois plateformes : Mini-Sumo de compétition (PCB sur mesure, ATmega328P, Sharp IR, 335,59 g), robot labyrinthe LIDAR et cinématique 6 axes RoboDK / Dobot Magician.',
    },
    organization: {
      en: 'University of Bordeaux — DU Robotique & IUT GEII',
      fr: 'Université de Bordeaux — DU Robotique & IUT GEII',
    },
    logos: [ORG_LOGOS.ubordeaux, ORG_LOGOS.iutGeii],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'Mechatronics, Power PCB & Control Systems Engineer',
      fr: 'Ingénieur Mécatronique, PCB Puissance & Commande',
    },
    duration: { en: '2024 – 2026 (Parallel 2-Year Track)', fr: '2024 – 2026 (Double cursus 2 ans)' },
    coverImage: '/images/sumo-pcb-testing.webp',
    coverAlt: {
      en: 'Louison probing a custom robot control PCB with a multimeter next to a digital inspection microscope in the GEII electronics lab',
      fr: "Louison testant au multimètre le PCB sur mesure d'un robot à côté d'un microscope numérique au laboratoire d'électronique GEII",
    },
    stack: [
      'ATmega328P / Embedded C++',
      'Raspberry Pi & LIDAR',
      'RoboDK & Python',
      'Custom PCB & DRV8833',
      'Sharp IR & CNY70',
      '3D CAD & FDM Printing',
      'PyTorch (MNIST Intro)',
    ],
    cardHighlights: [
      { en: '335.59 g Mini-Sumo (< 500 g Limit)', fr: 'Mini-Sumo 335,59 g (< 500 g Max)' },
      { en: 'LIDAR Maze Pathfinding (DU Robotique)', fr: 'Navigation Labyrinthe LIDAR (DU)' },
      { en: 'RoboDK 6-Axis & Dobot Kinematics', fr: 'Cinématique 6 Axes RoboDK & Dobot' },
    ],
    metrics: [
      { value: '335.59 g', label: { en: 'Weighed Mini-Sumo Mass', fr: 'Masse Mesurée Mini-Sumo' } },
      { value: '3 Platforms', label: { en: 'Sumo · Maze · 6-Axis Arm', fr: 'Sumo · Labyrinthe · 6 Axes' } },
      { value: '2 Years', label: { en: 'Parallel DU Robotics', fr: 'Double Cursus DU Robotique' } },
      { value: 'DDC–DDV', label: { en: 'Full Hardware Lifecycle', fr: 'Cycle Complet DDC–DDV' } },
    ],
    model3d: 'sumo',
    mscTracks: ['sdm', 'iem'],
    mscFitTag: {
      sdm: { en: 'SDM FIT · LIDAR & Mechatronics', fr: 'AXE SDM · LIDAR & Mécatronique' },
      iem: { en: 'IEM FIT · 6-Axis Industrial Robotics', fr: 'AXE IEM · Robotique Industrielle 6 Axes' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'To deepen my systems-integration breadth beyond core electrical engineering, I completed the University of Bordeaux’s parallel University Diploma (DU) in Robotics alongside my BUT GEII coursework. Across four progressive robotic systems—an autonomous Mini-Sumo combat robot, a LIDAR-guided maze rover, industrial 6-axis / Dobot Magician manipulators, and a 5-DOF articulated hand—the core challenge was unifying sensing, power actuation, mechanical geometry, and real-time decision logic under tight physical constraints.',
          fr: "Afin d'élargir mon profil au-delà du génie électrique pur, j'ai suivi en parallèle du BUT GEII le Diplôme Universitaire (DU) en Robotique de l'Université de Bordeaux. À travers quatre plateformes progressives — robot Mini-Sumo autonome, robot labyrinthe LIDAR, bras industriels 6 axes / Dobot Magician et main articulée 5 DOF — l'enjeu central consistait à unifier perception, électronique de puissance, géométrie mécanique et commande temps réel sous fortes contraintes physiques.",
        },
      ],
      systemArchitecture: [
        {
          en: 'On the Mini-Sumo platform (SAE S2), we engineered a complete V-cycle mechatronic architecture (DDC, DDF, DDV): custom power and sensor interface PCB driven by an ATmega328P microcontroller, dual DC GM9 motors controlled through a DRV8833 H-bridge, CNY70 optical ground sensors to prevent ring-out, and a Sharp GP2Y0A21YK0F infrared rangefinder for opponent acquisition—all housed inside a compact 3D-printed chassis weighing 335.59 g (well under the 500 g competition cap).',
          fr: "Sur la plateforme Mini-Sumo (SAE S2), nous avons développé une architecture mécatronique complète en cycle en V (DDC, DDF, DDV) : carte électronique puissance/capteurs sur mesure pilotée par ATmega328P, moteurs DC GM9 commandés via pont en H DRV8833, capteurs optiques de bordure CNY70 et télémètre IR Sharp GP2Y0A21YK0F pour la détection adverse — le tout intégré dans un châssis imprimé 3D pesé à 335,59 g (sous la limite réglementaire de 500 g).",
        },
        {
          en: 'In the parallel DU Robotics labs, this hardware foundation extended into higher-level autonomous software: Raspberry Pi + LIDAR pathfinding and obstacle avoidance in constrained mazes, forward/inverse kinematic control and pick-and-place trajectory generation for 6-axis ABB IRB6620 models and Dobot Magician arms in RoboDK/Python, and introductory PyTorch vision classification (MNIST).',
          fr: "Dans le cursus DU Robotique, ce socle matériel s'est prolongé vers l'autonomie logicielle : navigation et évitement d'obstacles par Raspberry Pi + LIDAR en labyrinthe, commande cinématique et trajectoires pick-and-place sur bras 6 axes (modèle ABB IRB6620) et Dobot Magician sous RoboDK/Python, ainsi qu'une initiation à la vision par Deep Learning (PyTorch / MNIST).",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'Mini-Sumo Embedded & Power', fr: 'Mini-Sumo : Embarqué & Puissance' },
          detail: {
            en: 'ATmega328P + DRV8833 dual H-bridge + CNY70 line sensors + Sharp GP2Y0A21YK0F IR telemetry; custom soldered PCB validated under microscope.',
            fr: 'ATmega328P + pont en H DRV8833 + CNY70 (ligne) + Sharp GP2Y0A21YK0F (adversaire) ; PCB sur mesure contrôlé au multimètre et microscope.',
          },
        },
        {
          layer: { en: 'Autonomous Maze Navigation', fr: 'Navigation Autonome en Labyrinthe' },
          detail: {
            en: 'Raspberry Pi + LIDAR sensing with real-time pathfinding and systematic wall/obstacle avoidance validated on physical test courses.',
            fr: 'Raspberry Pi + capteur LIDAR avec algorithmes de pathfinding et évitement d’obstacles validés sur parcours réel.',
          },
        },
        {
          layer: { en: 'Industrial Arm Kinematics (RoboDK)', fr: 'Cinématique Industrielle (RoboDK)' },
          detail: {
            en: 'Python kinematic scripts controlling Dobot Magician suction/pen end-effectors and 6-axis URDF manipulator simulations.',
            fr: 'Scripts Python de commande articulaire et cartésienne pilotant un Dobot Magician et des modèles URDF 6 axes.',
          },
        },
      ],
      roleIntro: {
        en: 'On the Mini-Sumo team I specifically owned the actuation subsystem—component selection, power board integration, verification probing, and attack/defense C++ logic—while executing the DU Robotics autonomous navigation and kinematics labs individually.',
        fr: "Au sein de l'équipe Mini-Sumo, j'étais responsable du sous-système d'actionnement (choix composants, intégration carte puissance, tests de validation et logique C++ d'attaque/défense), tout en réalisant en autonomie les projets du DU Robotique.",
      },
      decisions: [
        {
          title: { en: 'DRV8833 Low-Voltage MOSFET H-Bridge over Legacy L298N', fr: 'Pont en H MOSFET DRV8833 vs L298N classique' },
          tradeoff: {
            en: 'Classic bipolar L298N drivers waste ~2 V in junction drop, starving compact DC motors of torque and requiring bulky heatsinks.',
            fr: 'Les ponts bipolaires L298N perdent ~2 V de chute de tension, réduisant le couple moteur et imposant un radiateur encombrant.',
          },
          outcome: {
            en: 'Selecting the compact MOSFET-based DRV8833 preserved battery torque, reduced PCB footprint, and kept full robot weight at 335.59 g.',
            fr: 'Le choix du DRV8833 MOSFET a maximisé le couple utile, allégé le PCB et maintenu la masse totale à 335,59 g.',
          },
        },
        {
          title: { en: 'Priority-Interrupt Edge Safety Over Opponent Pursuit', fr: 'Priorité absolue aux capteurs de bordure sur l’attaque' },
          tradeoff: {
            en: 'Aggressive pursuit loops risk driving the robot out of the white-bordered dojo ring during high-speed pushes.',
            fr: 'Une boucle de poursuite agressive risque de faire sortir le robot hors de la ligne blanche lors d’un contact rapide.',
          },
          outcome: {
            en: 'Structured the C++ state machine so CNY70 border triggers immediately override pursuit vectors with deterministic reverse-and-pivot recovery.',
            fr: 'Automate C++ priorisant l’interruption CNY70 sur l’attaque avec manœuvre déterministe de recul et pivot.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: 'Delivered a competition-ready Mini-Sumo robot verified at 335.59 g (< 500 g cap), passing full DDC/DDF/DDV documentation reviews and live autonomous dojo matches.',
          fr: 'Livraison d’un robot Mini-Sumo opérationnel pesé à 335,59 g (< 500 g), validé par dossiers complets DDC/DDF/DDV et matchs autonomes en direct.',
        },
        {
          en: 'Completed a 2-year parallel robotics curriculum demonstrating simultaneous mastery of low-level electronics, mechanical CAD, and high-level Python/RoboDK kinematic control.',
          fr: "Validation d'un double cursus de 2 ans en robotique illustrant la maîtrise simultanée de l'électronique bas niveau, de la CAO et de la commande cinématique Python/RoboDK.",
        },
      ],
      transferableMscSkills: [
        { en: 'True mechatronic systems integration across mechanical, electrical, power, and embedded software boundaries (SDM / IEM).', fr: 'Intégration mécatronique complète aux interfaces mécanique, électrique, puissance et logiciel embarqué (SDM / IEM).' },
        { en: 'Industrial robotics literacy (RoboDK, 6-axis kinematics, URDF) directly relevant to automated manufacturing and Industry 4.0 MSc tracks.', fr: 'Culture robotique industrielle (RoboDK, cinématique 6 axes, URDF) directement valorisable dans les parcours Industrie 4.0 / IEM.' },
      ],
    },
    gallery: [
      {
        type: 'image',
        src: '/images/sumo-pcb-testing.webp',
        storySection: '03',
        alt: {
          en: 'Probing custom robot PCB with a multimeter next to a digital microscope',
          fr: 'Vérification au multimètre du PCB sur mesure à côté d’un microscope numérique',
        },
        caption: {
          en: 'Hands-on hardware bring-up: continuity and voltage verification on the custom Mini-Sumo PCB at the IUT electronics workbench.',
          fr: 'Mise au point matérielle : vérifications de continuité et tensions sur le PCB Mini-Sumo au laboratoire d’électronique.',
        },
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: '/images/sumo-chassis-scale.webp',
        storySection: '03',
        alt: {
          en: '3D-printed red Mini-Sumo robot with Sharp IR sensor and custom PCB weighed at 335.59 grams',
          fr: 'Robot Mini-Sumo imprimé 3D rouge avec capteur Sharp IR et PCB sur mesure pesé à 335,59 g',
        },
        caption: {
          en: 'Competition compliance check: fully assembled Mini-Sumo (3D-printed chassis, Sharp IR rangefinder, custom PCB) weighed at 335.59 g (< 500 g limit).',
          fr: 'Contrôle de conformité compétition : robot complet (châssis 3D, capteur Sharp IR, PCB sur mesure) pesé à 335,59 g (< 500 g).',
        },
        aspect: 'portrait',
      },
      {
        type: 'video',
        src: '/videos/sumo-match.mp4',
        storySection: '04',
        alt: {
          en: 'Live autonomous Mini-Sumo match test video',
          fr: 'Vidéo de match autonome du robot Mini-Sumo',
        },
        caption: {
          en: 'Live autonomous Mini-Sumo ring test demonstrating opponent detection and push strategy.',
          fr: 'Essai autonome en direct sur dojo démontrant la détection adverse et la stratégie d’attaque.',
        },
        aspect: 'landscape',
      },
      {
        type: 'video',
        src: '/videos/maze-robot.mp4',
        storySection: '04',
        alt: {
          en: 'Autonomous maze navigation robot test video from DU Robotique',
          fr: 'Vidéo de test du robot labyrinthe autonome (DU Robotique)',
        },
        caption: {
          en: 'DU Robotique autonomous maze navigation trial showing real-time obstacle avoidance and corridor pathfinding.',
          fr: 'Essai DU Robotique de navigation autonome en labyrinthe avec évitement d’obstacles en temps réel.',
        },
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: '/images/sumo-cad.webp',
        storySection: '02',
        alt: {
          en: '3D CAD view of the Mini-Sumo mechanical assembly',
          fr: 'Modélisation CAO 3D de l’assemblage mécanique du robot Mini-Sumo',
        },
        caption: {
          en: '3D CAD assembly validating compact PCB stacking, wheel clearance, and front wedge geometry before 3D printing.',
          fr: 'Assemblage CAO 3D validant l’empilement du PCB, le passage des roues et la géométrie de la lame avant impression 3D.',
        },
        aspect: 'landscape',
      },
    ],
  },

  // =========================================================================
  // 08. 5-DOF TENDON-DRIVEN ROBOTIC HAND (DU ROBOTIQUE × DU TSS HACKATHON)
  // =========================================================================
  {
    slug: 'robotic-hand-5dof',
    rank: '08',
    category: 'rf-robotics',
    secondaryCategories: ['systems-hardware', 'interactive-research'],
    categoryLabel: {
      en: 'Biomechatronics · Teleoperation',
      fr: 'Biomécatronique · Téléopération',
    },
    year: '2024',
    status: {
      en: 'Completed & Live-Demoed (Hackathon)',
      fr: 'Réalisé & Validé en Direct (Hackathon)',
    },
    title: {
      en: '5-DOF Tendon-Driven Robotic Hand — Real-Time Flex-Glove Teleoperation',
      fr: 'Main Robotisée 5 DOF à Tendons — Téléopération Temps Réel par Gant Flex',
    },
    shortTitle: {
      en: '5-DOF Robotic Hand (DU Robotique × DU TSS)',
      fr: 'Main Robotisée 5 DOF (DU Robotique × DU TSS)',
    },
    subtitle: {
      en: '3D-printed tendon-actuated prosthetic hand mirroring human gestures in real time via an instrumented flex-sensor glove, co-engineered with Health Technology (DU TSS) students during an intensive Hackathon.',
      fr: "Main robotisée biomécanique imprimée en 3D et actionnée par tendons reproduisant en temps réel les gestes d'un gant à capteurs de flexion, co-conçue avec le DU TSS (Santé) lors d'un Hackathon intensif.",
    },
    cardSummary: {
      en: 'Designed and 3D-printed a 5-DOF tendon-driven articulated hand actuated by five wrist-mounted servomotors. Partnered with DU TSS health-tech students in a Master/Slave cyber-physical architecture and integrated real-time glove-to-servo mapping during an intensive Hackathon.',
      fr: "Modélisation et impression 3D d'une main articulée 5 DOF actionnée par tendons et 5 servomoteurs. Co-conception en architecture cyber-physique Maître/Esclave avec les étudiants du DU TSS (Santé) et intégration temps réel lors d'un Hackathon intensif.",
    },
    organization: {
      en: 'University of Bordeaux — DU Robotique × DU TSS (Health Tech)',
      fr: 'Université de Bordeaux — DU Robotique × DU TSS (Technologie & Santé)',
    },
    logos: [ORG_LOGOS.ubordeaux],
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'Mechatronics, Embedded Reception & Servo-Mapping Engineer',
      fr: 'Ingénieur Mécatronique, Réception Embarquée & Mapping Servomoteurs',
    },
    duration: { en: 'Sep – Dec 2024 (S1 + Integration Hackathon)', fr: 'Sept. – Déc. 2024 (S1 + Hackathon d’intégration)' },
    coverImage: '/images/robotic-hand-demo.jpg',
    coverAlt: {
      en: '3D-printed 5-DOF robotic hand mirroring the real-time flexion of a white flex-sensor teleoperation glove on the university lab bench',
      fr: "Main robotisée 5 DOF imprimée 3D reproduisant en temps réel la flexion d'un gant blanc à capteurs de flexion sur le banc universitaire",
    },
    stack: [
      '5-DOF 3D Printed Anatomy',
      'Tendon-Driven Mechanics',
      '5× PWM Servomotors',
      'Flex Sensors (Master Glove)',
      'Embedded C / Signal Mapping',
      'Master / Slave Integration',
    ],
    cardHighlights: [
      { en: '5 DOF · Real-Time Glove Teleoperation', fr: '5 DOF · Téléopération Gant Temps Réel' },
      { en: 'Interdisciplinary DU Robotique × DU TSS', fr: 'Co-conception DU Robotique × DU TSS' },
      { en: 'Live Hackathon System Convergence', fr: 'Intégration Système en Direct (Hackathon)' },
    ],
    metrics: [
      { value: '5 DOF', label: { en: 'Independent Articulated Digits', fr: 'Doigts Articulés Indépendants' } },
      { value: 'Real-Time', label: { en: 'Glove-to-Hand Mirroring', fr: 'Imitation Gant → Main' } },
      { value: 'DU × TSS', label: { en: 'Interdisciplinary Co-Design', fr: 'Co-conception Santé × Robotique' } },
      { value: 'Hackathon', label: { en: 'Full Live Integration', fr: 'Intégration Complète en Direct' } },
    ],
    model3d: 'hand',
    mscTracks: ['sdm', 'tmi'],
    mscFitTag: {
      sdm: { en: 'SDM FIT · Biomechatronics & Master/Slave', fr: 'AXE SDM · Biomécatronique & Maître/Esclave' },
      tmi: { en: 'TMI/EIT FIT · Health-Tech Co-Design', fr: 'AXE TMI/EIT · Co-conception Santé-Tech' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'As the foundational project of my University Diploma (DU) in Robotics at the University of Bordeaux, our goal was to build a complete cyber-physical teleoperation system capable of controlling a 3D-printed robotic hand remotely so it mirrors human finger movements in real time.',
          fr: "Premier projet fondateur de mon Diplôme Universitaire (DU) en Robotique à l'Université de Bordeaux, l'objectif était de concevoir un système cyber-physique complet capable de piloter une main robotisée à distance afin qu'elle reproduise les mouvements humains en temps réel.",
        },
        {
          en: 'Rather than working in a silo, we partnered with students from the DU TSS (Technologie au Service de la Santé — Health Technology). The challenge was both biomechatronic and organizational: fabricating an articulated 5-DOF mechanical hand from scratch while defining a clean hardware/software interface with a separate partner team building the instrumented flex-sensor glove.',
          fr: "Ce projet a pris toute sa dimension grâce à une collaboration directe avec les étudiants du DU TSS (Technologie au Service de la Santé). Le défi était à la fois biomécatronique et organisationnel : fabriquer de zéro une main articulée 5 DOF tout en définissant une interface matériel/logiciel fiable avec une équipe partenaire dédiée au gant instrumenté.",
        },
      ],
      systemArchitecture: [
        {
          en: 'The system follows a decoupled Master / Slave cyber-physical architecture. On the Master side (owned by the DU TSS team), five resistive flex sensors sewn onto an ergonomic white glove convert finger bending into continuous analog voltages transcribed into structured data streams.',
          fr: "Le système repose sur une architecture cyber-physique Maître / Esclave découplée. Côté Maître (équipe DU TSS), cinq capteurs de flexion résistifs montés sur un gant ergonomique traduisent la courbure de chaque doigt en signaux analogiques transcrits en flux de données continu.",
        },
        {
          en: 'On the Slave side (owned by our DU Robotics team), every anatomical element—phalanges, palm, and pin joints—was 3D-modeled, printed piece by piece, and rigged with tensioned cable tendons routed to five wrist-mounted PWM servomotors. Our embedded C firmware receives the incoming glove frames, normalizes each channel, and runs real-time angle-mapping algorithms to drive all five servos smoothly without mechanical binding.',
          fr: "Côté Esclave (notre équipe DU Robotique), chaque élément anatomique — phalanges, paume et articulations — a été modélisé, imprimé en 3D pièce par pièce et assemblé avec des fils tendus jouant le rôle de tendons reliés à cinq servomoteurs PWM au poignet. Notre firmware C embarqué réceptionne les trames du gant, normalise chaque canal et exécute un mapping d'angles temps réel pour piloter les cinq doigts avec fluidité.",
        },
      ],
      architecturePillars: [
        {
          layer: { en: '3D-Printed Anatomy & Tendons', fr: 'Anatomie Imprimée 3D & Tendons' },
          detail: {
            en: 'Piece-by-piece FDM-printed palm and jointed phalanges actuated via pre-tensioned filament tendons for five independent degrees of freedom (5 DOF).',
            fr: 'Paume et phalanges articulées imprimées en 3D pièce par pièce, actionnées par tendons tendus offrant 5 degrés de liberté indépendants (5 DOF).',
          },
        },
        {
          layer: { en: 'Embedded Reception & Angle Mapping', fr: 'Réception Embarquée & Mapping d’Angles' },
          detail: {
            en: 'Embedded C reception firmware parsing continuous DU TSS flex-sensor telemetry and mapping raw readings into bounded, smooth PWM servo angles.',
            fr: 'Code embarqué C assurant la réception continue des données capteurs DU TSS et leur conversion calibrée en consignes d’angles PWM fluides.',
          },
        },
        {
          layer: { en: 'Interdisciplinary System Integration', fr: 'Intégration Interdisciplinaire (Hackathon)' },
          detail: {
            en: 'Live end-to-end convergence between DU Robotique (actuated hand) and DU TSS (health-tech flex glove), debugging communication and calibration under Hackathon time pressure.',
            fr: 'Mise en commun sous pression entre DU Robotique (main) et DU TSS (gant santé) lors du Hackathon final : débogage de la liaison, calibration et démonstration en direct.',
          },
        },
      ],
      roleIntro: {
        en: 'While the DU TSS students focused on glove ergonomics, flex-sensor integration, and signal transcription, my DU Robotics team owned the 3D-printed tendon hand, the embedded data-reception code, the servo angle-mapping algorithms, and final system integration during the Hackathon.',
        fr: "Tandis que l'équipe DU TSS concevait l'ergonomie du gant, les capteurs de flexion et la transcription des signaux, notre équipe DU Robotique a pris en charge la fabrication de la main à tendons, le code embarqué de réception, les algorithmes de mapping servomoteurs et l'intégration finale au Hackathon.",
      },
      decisions: [
        {
          title: { en: 'Wrist-Mounted Tendon Actuation Over In-Finger Motors', fr: 'Actionnement par tendons au poignet plutôt que moteurs dans les doigts' },
          tradeoff: {
            en: 'Placing actuators inside each joint makes a desktop 3D-printed prosthetic bulky, heavy, and fragile.',
            fr: 'Loger des actionneurs dans chaque phalange alourdit et fragilise une main imprimée en 3D.',
          },
          outcome: {
            en: 'Routing tensioned tendons from five wrist-mounted servomotors kept all five fingers slim, lightweight, and mechanically responsive.',
            fr: 'Le renvoi par tendons depuis 5 servomoteurs logés dans le poignet a conservé des doigts fins, légers et réactifs.',
          },
        },
        {
          title: { en: 'Clean Master/Slave Interface Split Across Two Programs', fr: 'Séparation claire de l’interface Maître/Esclave entre deux formations' },
          tradeoff: {
            en: 'Integrating hardware built by two separate student teams (DU TSS and DU Robotique) during a short Hackathon risks mismatched scales, noise, and protocol bugs.',
            fr: 'Fusionner le travail de deux équipes issues de cursus distincts (DU TSS et DU Robotique) sur un Hackathon court expose aux décalages de calibration et bugs de communication.',
          },
          outcome: {
            en: 'Encapsulated servo clamping and linear angle mapping inside our receiver firmware, allowing rapid live tuning until the hand mirrored operator gestures smoothly in real time.',
            fr: 'Encapsulation du mapping et des butées servomoteurs dans notre firmware de réception, permettant un réglage rapide en direct jusqu’à une imitation fluide en temps réel.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: 'Achieved live, fluid real-time mirroring of human hand gestures during the closing Hackathon demonstration—validating the full sensor-to-tendon cyber-physical loop on the first try.',
          fr: "Réussite de la démonstration en direct lors du Hackathon final : la main robotisée a reproduit en temps réel les ouvertures et fermetures du gant, validant toute la boucle cyber-physique.",
        },
        {
          en: 'Gained concrete experience in interdisciplinary MedTech / Robotics systems integration, coordinating interfaces and troubleshooting under live deadline pressure with Health Technology peers.',
          fr: "Première expérience concrète d'intégration système interdisciplinaire Santé / Robotique, en coordonnant les interfaces et le débogage sous contrainte de temps avec le DU TSS.",
        },
      ],
      transferableMscSkills: [
        { en: 'Cross-disciplinary system interface ownership between engineering and health-technology stakeholders (SDM / TMI).', fr: 'Gestion d’interface système interdisciplinaire entre ingénierie robotique et acteurs santé (SDM / TMI).' },
        { en: 'Rapid cyber-physical integration, calibration, and real-time debugging under Hackathon constraints (IEM / EIT).', fr: 'Intégration cyber-physique rapide, calibration et débogage temps réel sous contrainte de délai (IEM / EIT).' },
      ],
    },
    gallery: [
      {
        type: 'video',
        src: '/videos/main-robot.mp4',
        storySection: '04',
        alt: {
          en: 'Live demonstration video of the 5-DOF robotic hand mirroring the white flex-sensor glove in real time',
          fr: 'Vidéo de démonstration en direct de la main robotisée 5 DOF imitant le gant à capteurs de flexion en temps réel',
        },
        caption: {
          en: 'Live Hackathon integration test: the 3D-printed 5-DOF robotic hand opens and closes in real time mirroring the DU TSS flex-sensor glove.',
          fr: 'Essai en direct lors du Hackathon : la main robotisée 5 DOF imprimée en 3D s’ouvre et se ferme en temps réel en imitant le gant à capteurs de flexion du DU TSS.',
        },
        aspect: 'portrait',
      },
      {
        type: 'image',
        src: '/images/robotic-hand-demo.jpg',
        storySection: '02',
        alt: {
          en: 'Full tabletop view of the 5-DOF tendon-driven hand, wrist servo bay, and white flex-sensor master glove',
          fr: 'Vue complète sur banc de la main 5 DOF à tendons, du bloc servomoteurs au poignet et du gant maître blanc à capteurs de flexion',
        },
        caption: {
          en: 'Complete Master / Slave cyber-physical bench: 3D-printed articulated hand with wrist-mounted servo bank on the left, instrumented DU TSS flex glove on the right.',
          fr: 'Banc cyber-physique Maître / Esclave complet : main articulée 3D avec banc servomoteurs à gauche, gant instrumenté DU TSS à droite.',
        },
        aspect: 'portrait',
      },
    ],
  },

  // =========================================================================
  // 09. H&L WEB DESIGN — INDEPENDENT WEB STUDIO (WORDPRESS & WEBFLOW, NO AI)
  // =========================================================================
  {
    slug: 'hl-web-design',
    rank: '09',
    category: 'product-venture',
    secondaryCategories: ['interactive-research'],
    categoryLabel: {
      en: 'Product & Venture · Web Studio',
      fr: 'Produit & Venture · Studio Web',
    },
    year: '2024–2025',
    status: {
      en: 'Completed First Venture (Led to Prospect’iA)',
      fr: 'Première Initiative Commerciale (Prélude à Prospect’iA)',
    },
    title: {
      en: 'H&L Web Design — Hand-Crafted WordPress & Webflow Client Studio',
      fr: 'H&L Web Design — Création & Vente de Sites Sur Mesure (WordPress & Webflow)',
    },
    shortTitle: {
      en: 'H&L Web Design (Client Web Studio)',
      fr: 'H&L Web Design (Studio Web Clients)',
    },
    subtitle: {
      en: 'First entrepreneurial venture launched during Year 1 of BUT GEII: independently prospecting local SMBs and building custom WordPress & Webflow websites manually—before AI website generators—for several paying clients.',
      fr: "Première initiative entrepreneuriale lancée dès la 1re année de BUT GEII : prospection de PME/indépendants locaux et création manuelle sur mesure de sites WordPress et Webflow (sans IA à l'époque) pour plusieurs clients payants.",
    },
    cardSummary: {
      en: 'Independently ran H&L Web Design alongside first-year engineering studies: handled direct B2B outreach, client scoping, manual WordPress/Webflow design & integration (zero AI tools), responsive QA, and live production delivery for several paying local clients.',
      fr: "Pilotage en autonomie de H&L Web Design en parallèle de la 1re année de BUT : prospection B2B, cadrage client, design et intégration manuelle WordPress/Webflow (sans IA), responsive et mise en ligne pour plusieurs clients payants locaux.",
    },
    organization: {
      en: 'H&L Web Design (Independent Activity)',
      fr: 'H&L Web Design (Activité Indépendante)',
    },
    location: { en: 'Bordeaux, France', fr: 'Bordeaux, France' },
    role: {
      en: 'Founder — Solo Sales, Web Design, Integration & Client Delivery',
      fr: 'Fondateur — Prospection, Design Web, Intégration & Livraison Client',
    },
    duration: { en: '2024 – 2025 (Year 1 of BUT GEII)', fr: '2024 – 2025 (1re année de BUT GEII)' },
    coverImage: '/images/hl-web-design-studio.svg',
    coverAlt: {
      en: 'H&L Web Design end-to-end client delivery architecture from B2B outreach to manual WordPress/Webflow production launch',
      fr: 'Architecture de livraison client H&L Web Design, de la prospection B2B à la mise en ligne manuelle WordPress/Webflow',
    },
    stack: [
      'WordPress',
      'Webflow',
      'Responsive UI / CSS Grid',
      'On-Page SEO & Performance',
      'DNS / Hosting & SSL',
      'B2B Prospecting & Scoping',
    ],
    cardHighlights: [
      { en: 'Several Paying Local SMB & Shop Clients', fr: 'Plusieurs Clients Payants (PME & Indépendants)' },
      { en: '100% Manual WordPress & Webflow (Zero AI)', fr: '100 % Manuel WordPress & Webflow (Sans IA)' },
      { en: 'Springboard to Prospect’iA B2B SaaS', fr: 'Tremplin Direct vers le SaaS Prospect’iA' },
    ],
    metrics: [
      { value: 'Year 1', label: { en: 'Launched in BUT GEII S1', fr: 'Lancé dès la 1re Année BUT' } },
      { value: 'Zero AI', label: { en: '100% Hand-Crafted Sites', fr: 'Sites 100 % Conçus à la Main' } },
      { value: 'WP / WF', label: { en: 'WordPress & Webflow Stack', fr: 'Stack WordPress & Webflow' } },
      { value: 'B2B Paid', label: { en: 'Several Paying SMB Clients', fr: 'Plusieurs Clients Payants' } },
    ],
    model3d: 'hlweb',
    mscTracks: ['tmi', 'iem'],
    mscFitTag: {
      tmi: { en: 'TMI/EIT FIT · First Paying B2B Clients', fr: 'AXE TMI/EIT · Premiers Clients Payants B2B' },
      iem: { en: 'IEM FIT · Client Scoping & Delivery', fr: 'AXE IEM · Cadrage Besoin & Livraison' },
    },
    sections: {
      contextAndProblem: [
        {
          en: 'During my very first year of BUT GEII (2024–2025), I noticed that many local small businesses, shops, and independent professionals around Bordeaux either lacked an online presence or relied on outdated websites that hurt their credibility on mobile devices.',
          fr: "Dès ma première année de BUT GEII (2024–2025), j'ai constaté que de nombreux commerces, PME et indépendants locaux manquaient d'une présence en ligne professionnelle ou disposaient de sites vieillissants mal adaptés au mobile.",
        },
        {
          en: 'Operating primarily solo under the name H&L Web Design, I turned this gap into my first hands-on commercial venture—prospecting clients directly, scoping their business needs, and manually crafting and selling turnkey websites using WordPress and Webflow at a time before AI website generators existed.',
          fr: "En portant l'activité principalement seul sous le nom H&L Web Design, j'ai transformé ce besoin en ma première expérience commerciale concrète : démarcher directement les clients, cadrer leurs objectifs et concevoir à la main des sites clés en main sur WordPress et Webflow — sans générateurs IA à l'époque.",
        },
      ],
      systemArchitecture: [
        {
          en: 'Because every project was delivered solo alongside full-time engineering coursework, I structured a repeatable 4-stage delivery pipeline: commercial discovery and clear scope definition, manual UI and responsive layout construction in Webflow or WordPress, technical hardening (mobile breakpoints, on-page SEO fundamentals, speed optimization), and turnkey production handover (domain/DNS configuration, SSL, hosting, and short client CMS training).',
          fr: "Pour assurer une qualité constante en parallèle des cours d'ingénierie, j'ai structuré un processus répétable en 4 étapes : découverte commerciale et cahier des charges clair, design et intégration manuelle sur Webflow ou WordPress, optimisation technique (responsive multi-écrans, bases SEO et rapidité), puis mise en production complète (nom de domaine/DNS, SSL, hébergement et prise en main client).",
        },
      ],
      architecturePillars: [
        {
          layer: { en: 'B2B Discovery & Commercial Scoping', fr: 'Prospection B2B & Cadrage Besoin' },
          detail: {
            en: 'Direct outreach to local SMBs, independents, and shops; translating business goals into concrete page structures, quotes, and realistic delivery schedules.',
            fr: 'Démarchage direct de PME, indépendants et commerces locaux ; traduction des enjeux métier en arborescence, devis clair et planning de livraison.',
          },
        },
        {
          layer: { en: 'Manual Webflow & WordPress Engineering', fr: 'Intégration Manuelle Webflow & WordPress' },
          detail: {
            en: 'Hand-built responsive layouts, clean typography, reusable CMS collections, and custom styling—built completely manually without AI code generation.',
            fr: 'Grilles responsive construites à la main, hiérarchie visuelle soignée, collections CMS réutilisables et intégration sans outil IA.',
          },
        },
        {
          layer: { en: 'Production Launch & Client Autonomy', fr: 'Mise en Ligne & Autonomie Client' },
          detail: {
            en: 'Full deployment (DNS, HTTPS/SSL, contact forms, basic SEO) paired with simple handover guidance so clients could edit day-to-day content independently.',
            fr: 'Déploiement complet (DNS, HTTPS/SSL, formulaires, SEO de base) accompagné d’une passation simple permettant au client de gérer son contenu.',
          },
        },
      ],
      roleIntro: {
        en: 'I ran H&L Web Design primarily on my own—owning every step from cold outreach and client meetings to manual WordPress/Webflow implementation, revisions, and production launch.',
        fr: "J'ai porté H&L Web Design principalement seul, en prenant en charge toute la chaîne : prospection, rendez-vous clients, réalisation manuelle WordPress/Webflow, itérations et mise en ligne finale.",
      },
      decisions: [
        {
          title: { en: 'Selecting Webflow vs. WordPress Based on Client Autonomy', fr: 'Arbitrage Webflow vs WordPress selon l’autonomie client' },
          tradeoff: {
            en: 'Forcing every small business onto a single stack either limited custom design polish or made post-delivery edits intimidating for non-technical owners.',
            fr: 'Imposer un outil unique à tous les clients limitait soit la liberté graphique, soit la facilité de mise à jour par des gérants non techniques.',
          },
          outcome: {
            en: 'Matched the platform to each client’s needs—Webflow for high-craft custom layouts and WordPress for familiar back-office editing—improving client satisfaction and handover speed.',
            fr: 'Adaptation de la stack à chaque client (Webflow pour le sur-mesure visuel, WordPress pour la familiarité d’administration), fluidifiant chaque livraison.',
          },
        },
        {
          title: { en: 'Transitioning from Service Freelancing to Scalable SaaS (Prospect’iA)', fr: 'Passage du service sur mesure au produit SaaS scalable (Prospect’iA)' },
          tradeoff: {
            en: 'Selling custom websites one by one builds strong sales and UX skills, but revenue scales linearly with personal hours—hard to sustain alongside intensive robotics and GEII studies.',
            fr: 'Vendre des sites sur mesure un par un forme excellemment à la vente et à l’UX, mais le temps investi reste proportionnel à chaque client.',
          },
          outcome: {
            en: 'Leveraged the B2B prospecting and client-delivery discipline acquired with H&L Web Design to co-found Prospect’iA / Solvia the very next year as a recurring-revenue AI SaaS.',
            fr: 'Capitalisation sur la rigueur commerciale acquise avec H&L Web Design pour co-fonder dès l’année suivante le SaaS B2B récurrent Prospect’iA / Solvia.',
          },
        },
      ],
      resultsAndImpact: [
        {
          en: 'Signed and delivered custom websites to several paying local SMB, independent, and shop clients while completing my first year of electrical engineering studies.',
          fr: "Signature et livraison de sites sur mesure pour plusieurs clients payants (PME, indépendants et commerces locaux) en parallèle de la validation de ma 1re année de BUT GEII.",
        },
        {
          en: 'Established a continuous two-year entrepreneurial trajectory—evolving from solo manual web delivery (H&L Web Design, 2024–2025) to an automated AI B2B SaaS venture (Prospect’iA / Solvia, 2025–2026).',
          fr: "Mise en place d'une véritable continuité entrepreneuriale sur deux ans : de la prestation web manuelle en solo (H&L Web Design, 2024–2025) jusqu'à un SaaS B2B IA (Prospect'iA / Solvia, 2025–2026).",
        },
      ],
      transferableMscSkills: [
        { en: 'Early entrepreneurial initiative: cold B2B sales, client needs translation, and real commercial accountability from Year 1 (TMI / EIT).', fr: 'Initiative entrepreneuriale précoce : prospection B2B, traduction des besoins clients et responsabilité commerciale dès la 1re année (TMI / EIT).' },
        { en: 'Structured project scoping, quality control, and on-time client handover under tight academic workload constraints (IEM / SDM).', fr: 'Cadrage projet, contrôle qualité et livraison client dans les délais en parallèle d’un cursus technique exigeant (IEM / SDM).' },
      ],
    },
    gallery: [
      {
        type: 'image',
        src: '/images/hl-web-design-studio.svg',
        storySection: '02',
        alt: {
          en: 'H&L Web Design 4-stage delivery workflow and entrepreneurial progression to Prospect’iA',
          fr: 'Workflow de livraison en 4 étapes H&L Web Design et progression entrepreneuriale vers Prospect’iA',
        },
        caption: {
          en: 'Repeatable 4-stage freelance studio workflow (Discovery → Manual WordPress/Webflow Build → Responsive QA → Handover) that paved the way for Prospect’iA.',
          fr: 'Processus structuré en 4 étapes (Prospection → Intégration manuelle WordPress/Webflow → QA Responsive → Livraison) ayant servi de tremplin vers Prospect’iA.',
        },
        aspect: 'wide',
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((p) => p.slug === slug);
}
