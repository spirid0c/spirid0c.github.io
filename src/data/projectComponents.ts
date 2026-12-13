import type { BilingualText, Model3dId } from '../types';

export interface ComponentSpecMetric {
  label: BilingualText;
  value: string;
}

export interface ComponentHotspotSpec {
  id: string;
  code: string;
  docTag: string;
  partNumber: string;
  name: BilingualText;
  role: BilingualText;
  specs: ComponentSpecMetric[];
  decision: BilingualText;
  image: string;
  imageFit: 'cover' | 'contain';
  imageCaption: BilingualText;
  datasheetUrl: string;
  datasheetLabel: BilingualText;
  calloutOffset: [number, number];
  cameraPreset: {
    theta: number;
    phi: number;
    radius: number;
  };
}

export const PROJECT_COMPONENTS: Record<Model3dId, ComponentHotspotSpec[]> = {
  // ---------------------------------------------------------------------------
  // 01. MOISTURE COMMONS (UTokyo DLX Design Lab · ACM VINCI 2026) — 6 CALLOUTS
  // ---------------------------------------------------------------------------
  moisture: [
    {
      id: 'hmi-enclosure',
      code: '1',
      docTag: 'CAO Onshape · V&V',
      partNumber: 'PMMA 3 mm Laser-Cut Enclosure',
      name: {
        en: 'Frosted PMMA Tangible Housing',
        fr: 'Boîtier Tangible PMMA Dépoli (3 mm)',
      },
      role: {
        en: 'Laser-cut translucent acrylic console modeled in Onshape with press-fit finger joints, protecting the embedded electronics during public exhibitions.',
        fr: 'Pupitre en acrylique dépoli modélisé sous Onshape avec assemblages ajustés au laser, protégeant l’électronique embarquée en exposition publique.',
      },
      specs: [
        { label: { en: 'Material & Kerf', fr: 'Matériau & Kerf' }, value: 'PMMA 3 mm · kerf 0.20 mm' },
        { label: { en: 'HW Verification', fr: 'Recette V&V' }, value: 'TEST_HW_01 PASS' },
      ],
      decision: {
        en: 'Compensated laser kerf by 0.20 mm in Onshape for rigid glue-free assembly and fast top-plate servicing between Komaba, Kashiwa, and Hangzhou.',
        fr: 'Compensation du trait laser à 0,20 mm sous Onshape pour un montage rigide sans colle et une maintenance rapide entre Komaba, Kashiwa et Hangzhou.',
      },
      image: '/images/moisture-cad-onshape.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Onshape 3D CAD exploded view of the console', fr: 'Vue éclatée CAO 3D Onshape du pupitre' },
      datasheetUrl: 'https://www.onshape.com/',
      datasheetLabel: { en: 'Onshape Parametric CAD', fr: 'CAO Paramétrique Onshape' },
      calloutOffset: [-110, 28],
      cameraPreset: { theta: -0.78, phi: 1.02, radius: 3.9 },
    },
    {
      id: 'sanwa-controls',
      code: '2',
      docTag: 'HMI · Actuators',
      partNumber: 'Sanwa OBSF-30 (Blue & Yellow)',
      name: {
        en: 'Sanwa 30 mm Arcade Layer Buttons',
        fr: 'Boutons Arcade Sanwa 30 mm (Vent / Pluie)',
      },
      role: {
        en: 'High-durability arcade pushbuttons letting visitors switch between IsoGSM atmospheric wind vectors and precipitation/moisture plumes instantly.',
        fr: 'Boutons arcade haute endurance permettant aux visiteurs de basculer instantanément entre les vents IsoGSM et les panaches d’humidité/pluie.',
      },
      specs: [
        { label: { en: 'Switch Type', fr: 'Modèle' }, value: 'Sanwa OBSF-30 Snap-In' },
        { label: { en: 'Debouncing', fr: 'Anti-rebond' }, value: 'Software FSM · Zero double-trigger' },
      ],
      decision: {
        en: 'Selected museum-proof Sanwa arcade buttons over miniature tact switches for unmistakable physical feedback and multi-week public reliability.',
        fr: 'Choix de boutons arcade Sanwa plutôt que des micro-poussoirs pour un retour tactile franc et une fiabilité éprouvée sur plusieurs semaines d’exposition.',
      },
      image: '/images/moisture-hmi-console.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Real laser-engraved HMI console & Sanwa buttons', fr: 'Pupitre IHM réel gravé laser & boutons Sanwa' },
      datasheetUrl: 'https://www.sanwa-d.co.jp/product/en/button/obsf-30.html',
      datasheetLabel: { en: 'Sanwa OBSF-30 Spec', fr: 'Fiche Sanwa OBSF-30' },
      calloutOffset: [-96, -54],
      cameraPreset: { theta: -0.58, phi: 0.88, radius: 3.55 },
    },
    {
      id: 'mcu-slider',
      code: '3',
      docTag: 'Embedded · ADC',
      partNumber: 'ATmega328P + ALPS 50 kΩ Linear Fader',
      name: {
        en: 'ATmega328P MCU & ALPS Timeline Slider',
        fr: 'MCU ATmega328P & Slider Linéaire ALPS',
      },
      role: {
        en: 'Embedded 10-bit ADC acquisition reading the ALPS linear fader and Play/Pause pedal, stabilized by an exponential moving average filter.',
        fr: 'Acquisition embarquée ADC 10 bits lisant le potentiomètre linéaire ALPS et la pédale Play/Pause, stabilisée par filtrage exponentiel.',
      },
      specs: [
        { label: { en: 'Analog Fader', fr: 'Slider linéaire' }, value: 'ALPS 50 kΩ · 10-bit ADC' },
        { label: { en: 'EMA Smoothing', fr: 'Lissage EMA' }, value: 'α = 0.15 (jitter-free)' },
      ],
      decision: {
        en: 'Added digital EMA filtering (α = 0.15) directly inside the ATmega328P firmware so the WebGL globe timeline glides smoothly without ADC noise.',
        fr: 'Intégration d’un lissage exponentiel (α = 0,15) dans le firmware ATmega328P afin que la frise du globe WebGL glisse sans tremblement ADC.',
      },
      image: '/images/moisture-hmi-console.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Physical ALPS linear slider mounted on the console', fr: 'Slider linéaire ALPS monté sur le pupitre réel' },
      datasheetUrl: 'https://www.microchip.com/en-us/product/atmega328p',
      datasheetLabel: { en: 'Microchip ATmega328P', fr: 'Datasheet ATmega328P' },
      calloutOffset: [-102, 86],
      cameraPreset: { theta: -0.68, phi: 0.94, radius: 3.65 },
    },
    {
      id: 'trackball',
      code: '4',
      docTag: 'Ergonomics · HID',
      partNumber: 'Kensington Optical Trackball',
      name: {
        en: 'Isolated Red Optical Trackball',
        fr: 'Trackball Optique Rouge Isolée',
      },
      role: {
        en: 'Dedicated physical sphere controlling 360° Earth orbit rotation independently from the atmospheric layer console.',
        fr: 'Sphère physique dédiée au pilotage de la rotation terrestre à 360°, physiquement isolée du pupitre de couches climatiques.',
      },
      specs: [
        { label: { en: 'Interface', fr: 'Interface' }, value: 'USB HID → Three.js Orbit' },
        { label: { en: 'Co-Exploration', fr: 'Co-exploration' }, value: '2-visitor simultaneous use' },
      ],
      decision: {
        en: 'Decoupled globe navigation (trackball) from climate switches (console) so visitors understand the installation in under 3 seconds without instructions.',
        fr: 'Séparation physique rotation / couches climatiques pour une prise en main instinctive en moins de 3 secondes sans notice.',
      },
      image: '/images/moisture-komaba-visitors.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Visitors manipulating the trackball at UTokyo Komaba', fr: 'Visiteurs manipulant la trackball à UTokyo Komaba' },
      datasheetUrl: 'https://www.kensington.com/c/products/electronic-control-bundles/trackballs/',
      datasheetLabel: { en: 'Kensington Trackball', fr: 'Fiche Kensington Trackball' },
      calloutOffset: [95, 64],
      cameraPreset: { theta: -0.22, phi: 0.96, radius: 3.7 },
    },
    {
      id: 'webserial-bus',
      code: '5',
      docTag: 'System Link · V&V',
      partNumber: 'Web Serial API · UART Hot-Plug Bus',
      name: {
        en: 'Resilient Web Serial Telemetry Link',
        fr: 'Liaison Web Serial UART Blindée',
      },
      role: {
        en: 'Direct browser-to-microcontroller serial bus streaming debounced HMI state packets to the gallery projection display.',
        fr: 'Bus série direct navigateur ↔ microcontrôleur transmettant les trames d’état du pupitre vers l’écran de projection en galerie.',
      },
      specs: [
        { label: { en: 'Resilience', fr: 'Robustesse' }, value: 'Hot-plug auto-reconnect' },
        { label: { en: 'System Test', fr: 'Recette système' }, value: 'TEST_SYS_04 PASS' },
      ],
      decision: {
        en: 'Eliminated local Node/Python bridge scripts by driving UART natively through Web Serial API with automatic hot-unplug recovery.',
        fr: 'Suppression des ponts logiciels locaux grâce à la Web Serial API native dotée d’une reconnexion automatique en cas de débranchement à chaud.',
      },
      image: '/images/moisture-komaba-setup.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Full Komaba Open Campus rig with HUD "HMI CONNECTED"', fr: 'Installation Komaba complète avec HUD « HMI CONNECTED »' },
      datasheetUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API',
      datasheetLabel: { en: 'MDN Web Serial API', fr: 'Doc MDN Web Serial API' },
      calloutOffset: [108, 12],
      cameraPreset: { theta: -0.32, phi: 1.08, radius: 4.3 },
    },
    {
      id: 'isogsm-globe',
      code: '6',
      docTag: 'WebGL · ACM VINCI 2026',
      partNumber: 'Three.js WebGL + IsoGSM Dataset',
      name: {
        en: 'IsoGSM 3D Globe Wall Display (#182)',
        fr: 'Écran Mural Globe 3D IsoGSM (#182)',
      },
      role: {
        en: 'Interactive 3D atmospheric moisture visualization backed by isotope-enabled general circulation model data (IsoGSM), exhibited at ACM VINCI 2026.',
        fr: 'Visualisation 3D des flux d’humidité atmosphérique basée sur les données isotopiques IsoGSM, exposée à ACM VINCI 2026 à Hangzhou.',
      },
      specs: [
        { label: { en: 'Publication', fr: 'Publication' }, value: 'ACM VINCI 2026 · 1st Author' },
        { label: { en: 'Acceptance', fr: 'Sélectivité' }, value: '16 / 65 accepted (24.6%)' },
      ],
      decision: {
        en: 'Rendered atmospheric vapor trajectories in real-time WebGL shaders synchronized to the physical console to make climate isotope physics tangible.',
        fr: 'Rendu temps réel des trajectoires de vapeur en WebGL synchronisé au pupitre physique pour rendre palpable la physique isotopique du climat.',
      },
      image: '/images/moisture-vinci-hangzhou.webp',
      imageFit: 'cover',
      imageCaption: { en: 'ACM VINCI 2026 Art & Media Gallery, Tianmuli Hangzhou', fr: 'Galerie ACM VINCI 2026, Tianmuli Hangzhou (cartel #182)' },
      datasheetUrl: 'https://www.designlab.ac/raindrops-journey',
      datasheetLabel: { en: 'UTokyo DLX Project Page', fr: 'Page Officielle UTokyo DLX' },
      calloutOffset: [98, -72],
      cameraPreset: { theta: -0.15, phi: 1.24, radius: 4.5 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 02. PROSPECT'IA / SOLVIA (SaaS PropTech) — 5 CALLOUTS
  // ---------------------------------------------------------------------------
  prospectia: [
    {
      id: 'chrome-ext',
      code: '1',
      docTag: 'Frontend · Compliance',
      partNumber: 'Chrome Extension Manifest V3',
      name: {
        en: 'Compliant Chrome MV3 Collector',
        fr: 'Extension Chrome MV3 Conforme',
      },
      role: {
        en: 'Browser extension targeting strictly opt-in private property listings and synchronizing authorized session context with the SaaS.',
        fr: 'Extension ciblant exclusivement les annonces de particuliers ouverts au démarchage et synchronisant la session autorisée avec le SaaS.',
      },
      specs: [
        { label: { en: 'Permissions', fr: 'Permissions' }, value: 'cookies · storage · activeTab' },
        { label: { en: 'Security', fr: 'Sécurité' }, value: 'Google Cloud OAuth Review' },
      ],
      decision: {
        en: 'Applied Manifest V3 least-privilege scopes and strict opt-in filtering to guarantee compliance with platform rules and real-estate regulations.',
        fr: 'Application des permissions minimales Manifest V3 et filtrage strict pour garantir la conformité réglementaire immobilière.',
      },
      image: '/images/prospectia-landing.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Prospect’iA SaaS storefront & onboarding portal', fr: 'Interface SaaS Prospect’iA & parcours client' },
      datasheetUrl: 'https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3',
      datasheetLabel: { en: 'Chrome Manifest V3 Docs', fr: 'Doc Chrome Manifest V3' },
      calloutOffset: [-108, -42],
      cameraPreset: { theta: 0.72, phi: 1.02, radius: 4.4 },
    },
    {
      id: 'ai-orchestrator',
      code: '2',
      docTag: 'Backend · Workflows',
      partNumber: 'Python + n8n HTTP/API Orchestrator',
      name: {
        en: 'Multichannel Workflow Orchestrator',
        fr: 'Orchestrateur Multicanal Python / n8n',
      },
      role: {
        en: 'Automated state machine coordinating first-contact messaging, SMS/email follow-up sequences (Twilio / Resend), and campaign pacing.',
        fr: 'Machine d’états orchestrant la prise de contact initiale, les relances automatisées SMS/email (Twilio / Resend) et le cadencement des campagnes.',
      },
      specs: [
        { label: { en: 'Channels', fr: 'Canaux' }, value: 'Messaging + Twilio SMS + Resend' },
        { label: { en: 'Agent Gain', fr: 'Gain temps' }, value: '~2 hours saved / day' },
      ],
      decision: {
        en: 'Separated deterministic workflow scheduling (n8n/Python) from generative wording to guarantee zero duplicate messages and reliable rate-limiting.',
        fr: 'Séparation stricte entre l’ordonnancement déterministe (n8n/Python) et la rédaction IA pour garantir zéro doublon et un rythme fiable.',
      },
      image: '/images/prospectia-dashboard.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Live campaign orchestration & KPI dashboard (Nov 2025)', fr: 'Tableau de bord d’orchestration & KPIs réels (nov. 2025)' },
      datasheetUrl: 'https://docs.n8n.io/',
      datasheetLabel: { en: 'n8n Workflow Docs', fr: 'Documentation n8n' },
      calloutOffset: [-88, -82],
      cameraPreset: { theta: 0.25, phi: 0.94, radius: 4.1 },
    },
    {
      id: 'llm-qualifier',
      code: '3',
      docTag: 'AI · NLP Scoring',
      partNumber: 'LLM Semantic Intent Classifier',
      name: {
        en: 'LLM Lead Qualification Engine',
        fr: 'Moteur de Qualification Sémantique LLM',
      },
      role: {
        en: 'Classifies incoming seller replies in real time into Hot, Warm, or Cold buckets so agents focus immediately on high-intent mandates.',
        fr: 'Classe les réponses vendeurs entrantes en temps réel (Chaud / Tiède / Froid) afin que l’agent appelle en priorité les prospects mûrs.',
      },
      specs: [
        { label: { en: 'Reply Rate', fr: 'Taux réponse' }, value: '195 / 213 (91.5%)' },
        { label: { en: 'Hot Leads', fr: 'Leads chauds' }, value: '73 qualified hot prospects' },
      ],
      decision: {
        en: 'Constrained LLM outputs to structured JSON intent labels instead of autonomous free-form negotiation, preserving agent trust and brand control.',
        fr: 'Sorties LLM contraintes en étiquettes JSON structurées plutôt qu’une négociation libre, préservant la maîtrise commerciale de l’agent.',
      },
      image: '/images/prospectia-dashboard.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Real Nov 2025 snapshot: 91.5% reply rate & 73 hot leads', fr: 'Capture réelle nov. 2025 : 91,5 % de réponses & 73 chauds' },
      datasheetUrl: 'https://platform.openai.com/docs/guides/structured-outputs',
      datasheetLabel: { en: 'Structured LLM Outputs', fr: 'Doc Sorties Structurées LLM' },
      calloutOffset: [-98, 66],
      cameraPreset: { theta: 0.58, phi: 1.12, radius: 4.5 },
    },
    {
      id: 'crm-analytics',
      code: '4',
      docTag: 'Product · UX',
      partNumber: 'Single-Screen Integrated PropTech CRM',
      name: {
        en: 'Real-Time CRM & Conversion Bars',
        fr: 'CRM Intégré & Analytique Temps Réel',
      },
      role: {
        en: 'Zero-setup pipeline view aggregating sent messages, reply conversion, and prioritized callbacks in one clean dashboard.',
        fr: 'Vue pipeline prête à l’emploi centralisant envois, taux de réponse et rappels prioritaires sur un seul écran.',
      },
      specs: [
        { label: { en: 'Onboarding', fr: 'Prise en main' }, value: '< 10 min (no 3rd-party CRM)' },
        { label: { en: 'Real Output', fr: 'Impact réel' }, value: 'Automated sales mandates' },
      ],
      decision: {
        en: 'Built a lightweight native CRM directly inside Prospect’iA after field interviews showed independent agents abandoned complex external CRMs.',
        fr: 'Développement d’un CRM natif simple après retours terrain montrant que les mandataires abandonnaient les CRM externes complexes.',
      },
      image: '/images/prospectia-dashboard.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Dark-mode CRM analytics used by real-estate agents', fr: 'CRM analytics dark-mode utilisé par les agents' },
      datasheetUrl: 'https://www.maformationimmo.fr/itw-prospectia-immobilier-2-0-prevost/',
      datasheetLabel: { en: 'MaFormationImmo Press', fr: 'Interview MaFormationImmo' },
      calloutOffset: [108, -28],
      cameraPreset: { theta: -0.45, phi: 1.05, radius: 4.3 },
    },
    {
      id: 'stripe-venture',
      code: '5',
      docTag: 'Venture · Traction',
      partNumber: 'Solvia Micro-Enterprise + Stripe SaaS',
      name: {
        en: 'Commercial Billing & IAD / BSK Traction',
        fr: 'Facturation Stripe & Clients IAD / BSK',
      },
      role: {
        en: 'End-to-end B2B SaaS commercialization co-founded with a real-estate practitioner, converting field beta testers into paying subscribers.',
        fr: 'Commercialisation SaaS B2B co-fondée avec un professionnel de l’immobilier, convertissant les bêta-testeurs en clients payants.',
      },
      specs: [
        { label: { en: 'Paying Clients', fr: 'Clients payants' }, value: 'IAD & BSK networks' },
        { label: { en: 'Press Feature', fr: 'Presse métier' }, value: 'MaFormationImmo Interview' },
      ],
      decision: {
        en: 'Consciously wound down active operations in Feb 2026 to prioritize the University of Tokyo research internship and international MSc admissions.',
        fr: 'Arrêt opérationnel assumé en févr. 2026 pour prioriser le stage de recherche à l’Université de Tokyo et les candidatures MSc.',
      },
      image: '/images/prospectia-landing.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Commercial SaaS landing page & Stripe subscription offer', fr: 'Page commerciale SaaS & offre par abonnement Stripe' },
      datasheetUrl: 'https://docs.stripe.com/billing',
      datasheetLabel: { en: 'Stripe SaaS Billing', fr: 'Documentation Stripe Billing' },
      calloutOffset: [96, 68],
      cameraPreset: { theta: -0.15, phi: 1.15, radius: 4.8 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 03. SEAP-GRAVES PASSIVE RADAR (143.05 MHz · KrakenSDR) — 6 CALLOUTS
  // ---------------------------------------------------------------------------
  graves: [
    {
      id: 'kraken-sdr',
      code: '1',
      docTag: 'CDC V1 · Calibration',
      partNumber: 'KrakenSDR (5× RTL2832U Coherent)',
      name: {
        en: 'KrakenSDR 5-Channel Coherent Receiver',
        fr: 'Récepteur Cohérent 5 Voies KrakenSDR',
      },
      role: {
        en: 'Five clock-synchronized SDR channels with internal calibration noise source enabling phase-coherent direction finding at 143.05 MHz.',
        fr: 'Cinq chaînes SDR synchronisées sur horloge commune avec source de bruit interne permettant la radiogoniométrie cohérente à 143,05 MHz.',
      },
      specs: [
        { label: { en: 'RF Setup', fr: 'Paramètres RF' }, value: '143.05 MHz · 1 MS/s · 35 dB' },
        { label: { en: 'HW Phase Offset', fr: 'Offset calibré' }, value: '−70.61° inter-channel' },
      ],
      decision: {
        en: 'Measured and subtracted the exact −70.61° hardware phase offset on real I/Q captures before solving for angle of arrival.',
        fr: 'Mesure et soustraction de l’offset matériel exact (−70,61°) sur captures I/Q réelles avant le calcul d’angle d’arrivée.',
      },
      image: '/images/graves-iq-analysis.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Real FFT & phase coherence plot from antenne_0/1_v7.bin', fr: 'Spectre FFT & cohérence de phase réels (antenne_0/1_v7.bin)' },
      datasheetUrl: 'https://www.krakenrf.com/krakensdr',
      datasheetLabel: { en: 'KrakenRF Official Spec', fr: 'Fiche Officielle KrakenSDR' },
      calloutOffset: [0, 96],
      cameraPreset: { theta: 0.25, phi: 0.86, radius: 3.65 },
    },
    {
      id: 'vhf-array',
      code: '2',
      docTag: 'PDP · Array Geometry',
      partNumber: '5-Element UCA VHF (λ = 2.096 m)',
      name: {
        en: '5-Antenna Circular VHF Array',
        fr: 'Réseau Circulaire 5 Antennes VHF',
      },
      role: {
        en: 'Uniform circular array sampling the spatial phase wavefront of passive GRAVES bistatic radar echoes across 360° azimuth.',
        fr: 'Réseau circulaire uniforme échantillonnant le front d’onde des échos radar passifs GRAVES sur 360° en azimut.',
      },
      specs: [
        { label: { en: 'Baseline d', fr: 'Espacement d' }, value: '1.00–1.05 m (~λ/2)' },
        { label: { en: 'Measured AoA', fr: 'AoA mesuré' }, value: '−25.71° · Δt = −1.446 ns' },
      ],
      decision: {
        en: 'Spaced antennas near λ/2 (1.05 m at 143.05 MHz) to maximize bearing resolution without introducing spatial grating-lobe ambiguities.',
        fr: 'Espacement proche de λ/2 (1,05 m à 143,05 MHz) pour maximiser la résolution angulaire sans ambiguïté spatiale.',
      },
      image: '/images/graves-iq-analysis.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Measured inter-antenna phase stability & AoA inversion', fr: 'Stabilité de phase inter-antennes & calcul AoA réel' },
      datasheetUrl: 'https://wiki.gnuradio.org/index.php/Main_Page',
      datasheetLabel: { en: 'GNU Radio 3.10 Docs', fr: 'Doc GNU Radio 3.10' },
      calloutOffset: [108, -32],
      cameraPreset: { theta: 0.72, phi: 0.78, radius: 5.2 },
    },
    {
      id: 'ground-plane',
      code: '3',
      docTag: 'RF Mechanics · CDC',
      partNumber: 'Brushed Aluminum Ground-Plane Plate',
      name: {
        en: 'Aluminum Reference Ground Plane & Hub',
        fr: 'Plan de Masse Aluminium & Trépied',
      },
      role: {
        en: 'Rigid metallic plate providing a uniform RF counterpoise for all 5 monopoles and locking exact inter-element baseline geometry.',
        fr: 'Plaque métallique rigide assurant un contre-poids RF uniforme aux 5 brins et garantissant la précision géométrique des entraxes.',
      },
      specs: [
        { label: { en: 'Geometry', fr: 'Géométrie' }, value: 'Rigid UCA · 72° symmetry' },
        { label: { en: 'Governance', fr: 'Pilotage' }, value: 'V-Cycle · 5 Go/No-Go Gates' },
      ],
      decision: {
        en: 'Consolidated all 5 antennas and the KrakenSDR onto a single rigid aluminum plane so mechanical flex cannot corrupt sub-nanosecond phase deltas.',
        fr: 'Montage solidaire des 5 antennes et du KrakenSDR sur une plaque unique afin qu’aucune déformation mécanique ne fausse les phases.',
      },
      image: '/images/rf-vna-smith.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Supporting RF metrology: VNA SOL calibration & Smith chart', fr: 'Métrologie RF associée : calibration VNA SOL & abaque' },
      datasheetUrl: 'https://www.krakenrf.com/krakensdr-documentation',
      datasheetLabel: { en: 'KrakenSDR Array Guide', fr: 'Guide Réseau KrakenSDR' },
      calloutOffset: [102, 58],
      cameraPreset: { theta: 0.95, phi: 0.98, radius: 5.1 },
    },
    {
      id: 'coax-phase',
      code: '4',
      docTag: 'RF Feed · SMA',
      partNumber: '5× Phase-Matched Coaxial Cables (SMA)',
      name: {
        en: '5-Channel Coaxial Harness & SMA Ports',
        fr: 'Faisceau 5 Coaxiaux & Ports SMA',
      },
      role: {
        en: 'Equal-length coaxial lines routing VHF signals from each whip antenna into the 5 gold SMA inputs on the rear of the KrakenSDR.',
        fr: 'Lignes coaxiales acheminant les signaux VHF de chaque brin vers les 5 entrées SMA dorées à l’arrière du KrakenSDR.',
      },
      specs: [
        { label: { en: 'Phase Delta', fr: 'Déphasage' }, value: 'Raw −3.85° → Cal −74.46°' },
        { label: { en: 'Time Delay', fr: 'Retard Δt' }, value: '−1.446 ns resolved' },
      ],
      decision: {
        en: 'Modeled residual cable electrical-length dispersion as a deterministic calibration constant rather than relying on costly lab-grade semi-rigid coax.',
        fr: 'Modélisation des écarts de longueur électrique par calibration déterministe plutôt que par des câbles de laboratoire coûteux.',
      },
      image: '/images/rf-cavity-filter.webp',
      imageFit: 'cover',
      imageCaption: { en: 'VHF RF bench & coaxial metrology setup (IUT lab)', fr: 'Banc métrologie VHF & câblage coaxial (labo IUT)' },
      datasheetUrl: 'https://www.keysight.com/us/en/assets/7018-06806/application-notes/5952-1430.pdf',
      datasheetLabel: { en: 'RF Phase & Coax Note', fr: 'Note Phase & Coaxiaux RF' },
      calloutOffset: [-106, 48],
      cameraPreset: { theta: -0.62, phi: 0.92, radius: 4.1 },
    },
    {
      id: 'dsp-pipeline',
      code: '5',
      docTag: 'DSP · NumPy PDOA',
      partNumber: 'GNU Radio 3.10 + Python NumPy FFT',
      name: {
        en: 'Conjugate Cross-Correlation DSP Engine',
        fr: 'Pipeline DSP Corrélation Conjuguée',
      },
      role: {
        en: 'Processes 1M complex64 I/Q samples per second using 1024-pt Blackman-Harris FFT and conjugate multiplication Δφ = arg(X₁ · X₂*).',
        fr: 'Traite 1M d’échantillons I/Q complex64/s via FFT Blackman-Harris 1024 pts et corrélation conjuguée Δφ = arg(X₁ · X₂*).',
      },
      specs: [
        { label: { en: 'Integration', fr: 'Intégration' }, value: '1M complex64 samples (1 s)' },
        { label: { en: 'FFT Window', fr: 'Fenêtre FFT' }, value: '1024-pt Blackman-Harris' },
      ],
      decision: {
        en: 'Used frequency-domain peak bin conjugate correlation to extract sub-degree phase coherence even on weak passive bistatic echoes.',
        fr: 'Corrélation conjuguée au pic spectral FFT permettant d’extraire une cohérence de phase sous le degré même sur de faibles échos passifs.',
      },
      image: '/images/graves-iq-analysis.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Python/NumPy dual-panel FFT & phase stability output', fr: 'Sortie Python/NumPy : spectre FFT & stabilité de phase' },
      datasheetUrl: 'https://numpy.org/doc/stable/reference/routines.fft.html',
      datasheetLabel: { en: 'NumPy FFT Reference', fr: 'Référence NumPy FFT' },
      calloutOffset: [-108, -36],
      cameraPreset: { theta: -0.78, phi: 0.84, radius: 4.6 },
    },
    {
      id: 'beam-target',
      code: '6',
      docTag: 'Validation · AoA',
      partNumber: 'ONERA GRAVES 143.05 MHz Bistatic Echo',
      name: {
        en: '3D Beamforming Cone & Orbital Echo',
        fr: 'Faisceau Beamforming 3D & Écho Orbital',
      },
      role: {
        en: 'Virtual phase-steered beam locking onto passive 143.05 MHz reflections from LEO objects illuminated by the French GRAVES space radar.',
        fr: 'Faisceau virtuel pointé par réalignement de phase sur les réflexions 143,05 MHz d’objets orbitaux illuminés par le radar spatial GRAVES.',
      },
      specs: [
        { label: { en: 'Illuminator', fr: 'Illuminateur' }, value: 'ONERA GRAVES · 143.05 MHz' },
        { label: { en: 'Formula', fr: 'Inversion' }, value: 'Θ = arcsin(Δd / d)' },
      ],
      decision: {
        en: 'Toggle Calibration −70.61° OFF/ON in the bottom bar to observe directly how uncalibrated phase error steers the beam 70° off-target.',
        fr: 'Active/désactive « Calibration −70,61° » en bas pour observer en direct comment l’offset matériel décale le faisceau de 70°.',
      },
      image: '/images/graves-iq-analysis.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Verified phase alignment & bearing recovery on real I/Q', fr: 'Réalignement de phase & estimation AoA sur I/Q réels' },
      datasheetUrl: 'https://www.onera.fr/en/news/graves-space-surveillance-radar',
      datasheetLabel: { en: 'ONERA GRAVES Overview', fr: 'Présentation ONERA GRAVES' },
      calloutOffset: [0, -86],
      cameraPreset: { theta: 0.45, phi: 1.04, radius: 6.2 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 04. MODULE JOUEUR (JRC · SAE S5 · ISO 9001) — 6 CALLOUTS
  // ---------------------------------------------------------------------------
  jrc: [
    {
      id: 'mcu-atmega',
      code: '1',
      docTag: 'FAD · DDC',
      partNumber: 'ATmega328P-AU (IC1 · TQFP-32)',
      name: {
        en: 'ATmega328P-AU Microcontroller (IC1)',
        fr: 'Microcontrôleur ATmega328P-AU (IC1)',
      },
      role: {
        en: 'Core 8-bit AVR MCU managing deterministic ±1 ms reaction timing, 4 RGB LED channels, tactile inputs, and UART protocol framing.',
        fr: 'Cœur AVR 8 bits pilotant le chronométrage déterministe (±1 ms), les 4 voies LED RGB, les boutons joueur et le protocole UART.',
      },
      specs: [
        { label: { en: 'Unit BOM Cost', fr: 'Coût MCU' }, value: '€2.11 vs €5.25 (ATmega32U4)' },
        { label: { en: 'AVR Sim V&V', fr: 'Simu AVR V&V' }, value: '496.5M cycles · 21/21 PASS' },
      ],
      decision: {
        en: 'Selected ATmega328P-AU + dedicated USB-UART bridge in the FAD trade-off to cut MCU cost by 60% and eliminate fragile USB software stacks.',
        fr: 'Choix en FAD de l’ATmega328P-AU + pont dédié : −60 % sur le coût MCU et suppression des piles USB logicielles complexes.',
      },
      image: '/images/jrc-schematic-mcu.webp',
      imageFit: 'contain',
      imageCaption: { en: 'KiCad schematic of IC1 ATmega328P-AU & I/O bus (DDF)', fr: 'Schéma KiCad du MCU IC1 ATmega328P-AU (DDF EQ14)' },
      datasheetUrl: 'https://www.microchip.com/en-us/product/atmega328p',
      datasheetLabel: { en: 'Microchip ATmega328P-AU', fr: 'Datasheet ATmega328P-AU' },
      calloutOffset: [-106, -24],
      cameraPreset: { theta: 0.18, phi: 0.56, radius: 3.1 },
    },
    {
      id: 'quartz-16mhz',
      code: '2',
      docTag: 'DDC · Clocking',
      partNumber: '16 MHz Quartz Crystal ABM7 (Y1)',
      name: {
        en: '16 MHz Quartz Oscillator & Timing',
        fr: 'Quartz 16 MHz & Base de Temps (Y1)',
      },
      role: {
        en: 'External precision crystal stabilizing MCU timer interrupts to ±1 ms over 100–1,900 ms rounds and keeping UART baud error within tolerance.',
        fr: 'Quartz externe stabilisant les timers à ±1 ms sur des manches de 100–1 900 ms et maintenant la dérive UART dans la tolérance.',
      },
      specs: [
        { label: { en: 'Chrono Precision', fr: 'Précision chrono' }, value: '±1 ms (100–1,900 ms)' },
        { label: { en: 'Simulated Time', fr: 'Durée simulée' }, value: '31.03 s cycle-accurate' },
      ],
      decision: {
        en: 'Preferred an external 16 MHz quartz over the internal RC oscillator (±10%) so UART 115,200 baud communication achieves 0% bit error rate.',
        fr: 'Quartz externe 16 MHz préféré à l’oscillateur RC interne (±10 %) afin de garantir 0 % d’erreur binaire UART à 115 200 bauds.',
      },
      image: '/images/jrc-uart-tolerance.webp',
      imageFit: 'contain',
      imageCaption: { en: 'SIM01 UART clock tolerance curve: 0% BER at +2.12%', fr: 'Courbe SIM01 tolérance horloge UART : 0 % BER à +2,12 %' },
      datasheetUrl: 'https://abracon.com/Resonators/ABM7.pdf',
      datasheetLabel: { en: 'Abracon ABM7 Quartz', fr: 'Datasheet Quartz ABM7' },
      calloutOffset: [108, -32],
      cameraPreset: { theta: 0.42, phi: 0.58, radius: 3.25 },
    },
    {
      id: 'usb-uart',
      code: '3',
      docTag: 'DDF · SIM01',
      partNumber: 'CY7C65213-28PVXIT (IC2 · SSOP-28)',
      name: {
        en: 'Hardware USB-UART Bridge (IC2)',
        fr: 'Pont Matériel USB-UART (IC2)',
      },
      role: {
        en: 'Dedicated USB-to-Serial IC decoupling PC host communication from real-time AVR gameplay interrupts at 115,200 baud (8N1).',
        fr: 'Circuit pont USB-Série dédié isolant la communication hôte PC des interruptions temps réel du jeu à 115 200 bauds (8N1).',
      },
      specs: [
        { label: { en: 'UART Margin', fr: 'Marge UART' }, value: '115,200 bd · 0% BER (+2.12%)' },
        { label: { en: 'Fault Immunity', fr: 'Robustesse' }, value: '10 corrupted frames rejected' },
      ],
      decision: {
        en: 'Verified +2.12% UBRR clock offset mathematically via Python SIM01 script before ordering the PCB, proving clean framing with zero lockups.',
        fr: 'Dérisquage mathématique de l’écart horloge +2,12 % via script Python SIM01 avant fabrication PCB, prouvant zéro blocage.',
      },
      image: '/images/jrc-schematic-usb.webp',
      imageFit: 'contain',
      imageCaption: { en: 'KiCad schematic of IC2 CY7C65213 USB-UART bridge', fr: 'Schéma KiCad du pont USB-UART IC2 CY7C65213' },
      datasheetUrl: 'https://www.infineon.com/cms/en/product/universal-serial-bus/usb-2.0-peripheral-controllers/ez-usb-hx-usb-serial-bridge-controllers/cy7c65213-28pvxit/',
      datasheetLabel: { en: 'Infineon CY7C65213', fr: 'Datasheet CY7C65213' },
      calloutOffset: [106, 42],
      cameraPreset: { theta: 0.12, phi: 0.72, radius: 3.35 },
    },
    {
      id: 'usb-power',
      code: '4',
      docTag: 'CDC v1.3 · Power',
      partNumber: 'USB-B Port (J2) · 80×80 mm PCB',
      name: {
        en: 'USB-B Power Stage & 80×80 mm PCB',
        fr: 'Alimentation USB-B (J2) & PCB 80×80 mm',
      },
      role: {
        en: 'Robust through-hole USB-B connector powering the double-sided SMD board (80×80 mm ±0.5 mm, 4× Ø3.2 mm mounting holes) under 100 mA.',
        fr: 'Connecteur USB-B traversant robuste alimentant la carte CMS double face (80×80 mm ±0,5 mm, 4 trous Ø3,2 mm) sous 100 mA.',
      },
      specs: [
        { label: { en: 'Worst-Case Draw', fr: 'Conso pire-cas' }, value: '82 mA (< 100 mA USB spec)' },
        { label: { en: 'ISO 9001 Pack', fr: 'Dossier ISO 9001' }, value: 'Gerbers · BOM · Pick&Place' },
      ],
      decision: {
        en: 'Sized current-limiting resistors across all 4 RGB LEDs and buzzer so even simultaneous full-load operation stays safely at 82 mA.',
        fr: 'Dimensionnement des résistances de limitation pour maintenir la consommation pire-cas à 82 mA (< 100 mA USB sans énumération haute puissance).',
      },
      image: '/images/jrc-pcb-top.webp',
      imageFit: 'contain',
      imageCaption: { en: 'KiCad 3D Top render of the 80×80 mm EQ14 PCB (DDF Fig. 7)', fr: 'Rendu 3D KiCad face Top du PCB EQ14 80×80 mm (DDF Fig. 7)' },
      datasheetUrl: 'https://www.kicad.org/',
      datasheetLabel: { en: 'KiCad EDA Deliverables', fr: 'Chaîne CAO KiCad' },
      calloutOffset: [-86, 86],
      cameraPreset: { theta: -0.15, phi: 0.88, radius: 3.7 },
    },
    {
      id: 'switches-rgb',
      code: '5',
      docTag: 'Ergonomics · I/O',
      partNumber: '4× MCDTS6-1R + 4× ASMB RGB + MC32882',
      name: {
        en: 'Player Switches, RGB LEDs & Reset',
        fr: 'Groupe Joueur : 4 Boutons, LEDs RGB & Reset',
      },
      role: {
        en: 'Symmetric 4-corner cluster of tall-stem tactile switches and SMD RGB LEDs plus low-profile Reset (MC32882) for rapid reflex gameplay.',
        fr: 'Groupe symétrique aux 4 coins (4 boutons tige haute + 4 LEDs RGB CMS + Reset bas profil MC32882) pour des appuis réflexes rapides.',
      },
      specs: [
        { label: { en: 'Debounce Filter', fr: 'Anti-rebond' }, value: '2.4 ms validated in AVR sim' },
        { label: { en: 'I/O Budget', fr: 'Bilan E/S' }, value: '18 / 23 GPIO used cleanly' },
      ],
      decision: {
        en: 'Paired tall-stem player buttons with a recessed low-profile Reset switch (MC32882) so hectic player presses never trigger accidental resets.',
        fr: 'Couplage de boutons joueur à tige haute avec un Reset bas profil (MC32882) pour empêcher toute réinitialisation accidentelle en partie.',
      },
      image: '/images/jrc-pcb-top.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Symmetric 4-channel player layout on the EQ14 board', fr: 'Implantation symétrique 4 voies sur la carte EQ14' },
      datasheetUrl: 'https://docs.broadcom.com/doc/ASMB-MTB0-0B3A2-DS',
      datasheetLabel: { en: 'Broadcom ASMB RGB LED', fr: 'Datasheet LED ASMB-MTB0' },
      calloutOffset: [-112, 34],
      cameraPreset: { theta: 0.48, phi: 0.78, radius: 3.9 },
    },
    {
      id: 'buzzer-piezo',
      code: '6',
      docTag: 'DDV · Latency',
      partNumber: 'Murata PKMCS0909E4000-R1 (BZ1)',
      name: {
        en: 'PWM Piezo Acoustic Buzzer (BZ1)',
        fr: 'Buzzer Piézo PWM (BZ1)',
      },
      role: {
        en: 'Compact SMD piezo transducer generating distinct 880 Hz (hit) and 110 Hz (fault) tones via hardware PWM with sub-millisecond latency.',
        fr: 'Transducteur piézo CMS générant les tonalités 880 Hz (succès) et 110 Hz (erreur) en PWM matériel avec une latence sous la milliseconde.',
      },
      specs: [
        { label: { en: 'Press → Beep', fr: 'Latence appui→son' }, value: '783.8 µs avg (798.1 µs max)' },
        { label: { en: 'Drive Mode', fr: 'Pilotage' }, value: 'Hardware Timer PWM (880/110 Hz)' },
      ],
      decision: {
        en: 'Used non-blocking AVR hardware timer PWM so audio feedback never stalls UART reception or reaction chronometry.',
        fr: 'Pilotage par timer matériel non-bloquant afin que le retour sonore ne perturbe ni la réception UART ni le chronomètre.',
      },
      image: '/images/jrc-pcb-top.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Top-center BZ1 piezo footprint on EQ14 PCB', fr: 'Empreinte BZ1 en haut au centre sur le PCB EQ14' },
      datasheetUrl: 'https://www.murata.com/en-global/products/productdetail?partno=PKMCS0909E4000-R1',
      datasheetLabel: { en: 'Murata PKMCS0909 Spec', fr: 'Datasheet Murata PKMCS0909' },
      calloutOffset: [0, -88],
      cameraPreset: { theta: -0.25, phi: 0.68, radius: 3.4 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 05. 144 MHZ HB9CV DIRECTIONAL ANTENNA (ARGG Client · SAE S4) — 6 CALLOUTS
  // ---------------------------------------------------------------------------
  hb9cv: [
    {
      id: 'tape-elements',
      code: '1',
      docTag: 'CDC ARGG · FAD',
      partNumber: '2× Spring-Steel Tape-Measure Dipoles',
      name: {
        en: 'Shape-Memory Tape-Measure Elements',
        fr: 'Brins Mètre Ruban Acier à Mémoire de Forme',
      },
      role: {
        en: 'Director and driven elements cut from yellow spring-steel tape measure to bend past forest branches and snap immediately back into alignment.',
        fr: 'Brins directeur et radiateur découpés dans un mètre ruban acier pour plier contre les branches en forêt et reprendre leur alignement.',
      },
      specs: [
        { label: { en: 'MMANA-GAL Gain', fr: 'Gain MMANA-GAL' }, value: 'Ga = 8.99 dBi · F/B = 6.62 dB' },
        { label: { en: 'Envelope & Mass', fr: 'Gabarit & Masse' }, value: '1.042 × 0.26 m · < 1,400 g' },
      ],
      decision: {
        en: 'Rejected a 3-element Yagi (1.04 × 0.83 m, violating ARGG client spec < 0.6 × 1.2 m) in the FAD in favor of the compact 2-element phased HB9CV.',
        fr: 'Rejet en FAD de la Yagi 3 éléments (hors gabarit ARGG < 0,6 × 1,2 m) au profit de l’architecture HB9CV 2 éléments phasés.',
      },
      image: '/images/hb9cv-mmana-polar.webp',
      imageFit: 'contain',
      imageCaption: { en: 'MMANA-GAL 144 MHz polar pattern (8.99 dBi, F/B 6.62 dB)', fr: 'Diagramme polaire MMANA-GAL 144 MHz (8,99 dBi, F/B 6,62 dB)' },
      datasheetUrl: 'http://gal-ana.de/basicmm/en/',
      datasheetLabel: { en: 'MMANA-GAL EM Solver', fr: 'Simulateur MMANA-GAL' },
      calloutOffset: [112, -26],
      cameraPreset: { theta: 0.78, phi: 0.72, radius: 4.9 },
    },
    {
      id: 'matching-network',
      code: '2',
      docTag: 'DDC · Smith Chart',
      partNumber: 'L-Match PCB: C = 2.4 pF · L = 120 nH',
      name: {
        en: '50 Ω L-Matching & Gamma Phasing PCB',
        fr: 'Circuit d’Adaptation en L (50 Ω) & Gamma',
      },
      role: {
        en: 'Front feed matching board transforming raw reactive impedance (40.86 + j431.38 Ω) cleanly to 50 Ω across the 143–145 MHz ARDF band.',
        fr: 'Carte d’adaptation avant ramenant l’impédance brute très inductive (40,86 + j431,38 Ω) à 50 Ω sur toute la bande 143–145 MHz.',
      },
      specs: [
        { label: { en: 'E24 Components', fr: 'Valeurs norm.' }, value: 'C_s = 2.4 pF · L_p = 120 nH' },
        { label: { en: 'VNA S11 (143–145)', fr: 'VNA S11 (143–145)' }, value: '−13.7 to −33.5 dB (< −10 dB)' },
      ],
      decision: {
        en: 'Synthesized on USimmics Smith Chart with normalized E24 parts so real component tolerances keep S11 strictly under −10 dB across 143–145 MHz.',
        fr: 'Synthèse sur abaque de Smith (USimmics) avec composants normalisés garantissant S11 < −10 dB malgré les tolérances réelles.',
      },
      image: '/images/hb9cv-smith-matching.webp',
      imageFit: 'contain',
      imageCaption: { en: 'USimmics Smith Chart & S11 impedance match (DDC)', fr: 'Abaque de Smith USimmics & courbe S11 (DDC EQ104)' },
      datasheetUrl: 'https://www.keysight.com/us/en/assets/7018-06806/application-notes/5952-1430.pdf',
      datasheetLabel: { en: 'RF Impedance Matching Note', fr: 'Note Adaptation RF 50 Ω' },
      calloutOffset: [-88, -76],
      cameraPreset: { theta: 0.42, phi: 0.78, radius: 3.4 },
    },
    {
      id: 'boom-handle',
      code: '3',
      docTag: 'Mechanics · Ergonomics',
      partNumber: 'Square Aluminum Boom + Grip Pole',
      name: {
        en: 'Lightweight Boom & One-Handed Handle',
        fr: 'Boom Aluminium Carré & Poignée Terrain',
      },
      role: {
        en: 'Balanced aluminum spine supporting both antenna dipoles, the RTL-SDR dongle, and the tablet cradle for comfortable one-handed sweeping.',
        fr: 'Structure aluminium équilibrée supportant brins, clé RTL-SDR et tablette pour un balayage confortable d’une seule main en forêt.',
      },
      specs: [
        { label: { en: 'Total Weight', fr: 'Masse totale' }, value: '< 1,400 g (client spec)' },
        { label: { en: 'Azimuth Beam', fr: 'Ouverture azimut' }, value: '120° (< 160° required)' },
      ],
      decision: {
        en: 'Positioned the handle directly beneath the tablet/boom center of mass to eliminate wrist torque during 2-hour ARDF fox-hunting sessions.',
        fr: 'Positionnement de la poignée au centre de gravité boom + tablette pour annuler le couple au poignet lors des chasses au renard.',
      },
      image: '/images/hb9cv-prototype.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Completed lightweight HB9CV prototype assembly', fr: 'Prototype complet de l’antenne HB9CV assemblée' },
      datasheetUrl: 'https://en.wikipedia.org/wiki/HB9CV_antenna',
      datasheetLabel: { en: 'HB9CV Antenna Reference', fr: 'Référence Antenne HB9CV' },
      calloutOffset: [-98, 72],
      cameraPreset: { theta: 0.92, phi: 1.05, radius: 4.4 },
    },
    {
      id: 'rtlsdr-dongle',
      code: '4',
      docTag: 'RF Chain · Receiver',
      partNumber: 'RTL-SDR Blog v3 (R820T2 Tuner)',
      name: {
        en: 'Boom-Mounted RTL-SDR v3 Receiver',
        fr: 'Récepteur RTL-SDR v3 sur le Boom',
      },
      role: {
        en: '50 Ω VHF SDR receiver strapped flush against the boom with serviceable zip-ties to minimize coaxial attenuation before USB digitization.',
        fr: 'Récepteur SDR VHF 50 Ω fixé directement sur le boom par colliers pour minimiser les pertes coaxiales avant la numérisation USB.',
      },
      specs: [
        { label: { en: 'RF Tuner', fr: 'Tuner RF' }, value: 'Rafael Micro R820T2 (TCXO 1 ppm)' },
        { label: { en: 'Feed Path', fr: 'Liaison RF' }, value: 'Short SMA directly to L-Match' },
      ],
      decision: {
        en: 'Kept the RF coax path ultra-short by mounting the dongle on the boom and running digital USB to the tablet, eliminating coax sag and loss.',
        fr: 'Montage direct sur le boom pour raccourcir au maximum le coaxial RF et remonter en numérique USB vers la tablette.',
      },
      image: '/images/hb9cv-bench.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Lab integration: RTL-SDR v3 & tablet cradle on boom', fr: 'Intégration labo : RTL-SDR v3 & support tablette sur le boom' },
      datasheetUrl: 'https://www.rtl-sdr.com/about-rtl-sdr/',
      datasheetLabel: { en: 'RTL-SDR Blog v3 Spec', fr: 'Fiche RTL-SDR Blog v3' },
      calloutOffset: [-110, 6],
      cameraPreset: { theta: -0.72, phi: 0.92, radius: 3.55 },
    },
    {
      id: 'tablet-brackets',
      code: '5',
      docTag: 'CAD · 3D Printing',
      partNumber: '4× Orange 3D-Printed Corner Brackets',
      name: {
        en: '3D-Printed High-Visibility Tablet Cradle',
        fr: 'Support Tablette Imprimé 3D (4 Coins Orange)',
      },
      role: {
        en: 'Custom-modeled PLA corner locks securing the Surface 10" horizontally above the boom with rapid tool-free release.',
        fr: 'Coins de maintien sur mesure imprimés en 3D bloquant la tablette Surface 10" à plat sur le boom sans jeu mécanique.',
      },
      specs: [
        { label: { en: 'Mounting', fr: 'Orientation' }, value: 'Horizontal above boom (zero clash)' },
        { label: { en: 'Visibility', fr: 'Visibilité' }, value: 'High-vis orange PLA for woods' },
      ],
      decision: {
        en: 'Designed wrap-around L-corner brackets with elevated side lips so the tablet stays locked during fast turns in dense undergrowth.',
        fr: 'Coins enveloppants imprimés 3D garantissant le maintien ferme de la tablette lors des rotations rapides en sous-bois.',
      },
      image: '/images/hb9cv-field-test.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Real orange 3D-printed brackets during forest ARDF trial', fr: 'Vrais coins orange imprimés 3D lors de l’essai en forêt' },
      datasheetUrl: 'https://www.onshape.com/',
      datasheetLabel: { en: '3D Printed Mounting CAD', fr: 'Conception CAO Impression 3D' },
      calloutOffset: [108, 44],
      cameraPreset: { theta: -0.35, phi: 0.68, radius: 3.6 },
    },
    {
      id: 'sdr-tablet',
      code: '6',
      docTag: 'Field V&V · ARDF',
      partNumber: 'Surface 10" + GNU Radio Companion',
      name: {
        en: 'Live 144 MHz GNU Radio Waterfall Tablet',
        fr: 'Tablette Surface & Waterfall GNU Radio Live',
      },
      role: {
        en: 'Real-time spectrum and olive-green waterfall readout displaying beacon strength immediately as the operator sweeps the antenna.',
        fr: 'Affichage temps réel du spectre et waterfall permettant de lire le pic balise 144 MHz au fil de la rotation de l’antenne.',
      },
      specs: [
        { label: { en: 'DSP Software', fr: 'Logiciel SDR' }, value: 'GNU Radio Companion Waterfall' },
        { label: { en: 'Field Result', fr: 'Essai terrain' }, value: 'Outdoor forest ARDF validated' },
      ],
      decision: {
        en: 'Use the Aim slider at the bottom right to rotate the HB9CV by hand and watch the live 144 MHz peak rise and fall on the tablet screen.',
        fr: 'Utilise le curseur « Orienter » en bas à droite pour pivoter l’antenne et voir le pic 144 MHz varier en direct sur la tablette.',
      },
      image: '/images/hb9cv-field-test.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Outdoor forest trial with live 144 MHz waterfall on screen', fr: 'Essai terrain en forêt avec waterfall 144 MHz en direct' },
      datasheetUrl: 'https://wiki.gnuradio.org/index.php/QT_GUI_Waterfall_Sink',
      datasheetLabel: { en: 'GNU Radio Waterfall Sink', fr: 'Doc Waterfall GNU Radio' },
      calloutOffset: [78, 86],
      cameraPreset: { theta: 0.18, phi: 0.62, radius: 3.65 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 06. 433.92 MHZ HACKRF ONE PROTOCOL REVERSE-ENGINEERING — 5 CALLOUTS
  // ---------------------------------------------------------------------------
  safe: [
    {
      id: 'pt2262-remote',
      code: '1',
      docTag: 'Protocol · Reverse Eng.',
      partNumber: 'TS2DE / PT2262 OOK-PWM (433.92 MHz)',
      name: {
        en: '433.92 MHz Fixed-Code Remote (10 DIP)',
        fr: 'Télécommande Cible 433,92 MHz (10 DIP)',
      },
      role: {
        en: 'OOK/ASK + PWM remote with 10 DIP switches (1,024 combinations) emitting a decoded 52-bit frame with elementary pulse α ≈ 135 µs.',
        fr: 'Télécommande OOK/ASK + PWM à 10 DIP-switchs (1 024 combinaisons) émettant une trame complète de 52 bits (impulsion α ≈ 135 µs).',
      },
      specs: [
        { label: { en: 'Decoded Frame', fr: 'Trame décodée' }, value: '52 bits (12-bit hdr + doubled)' },
        { label: { en: 'Bit Encoding', fr: 'Codage' }, value: '0→00 · 1→11 + sync (α≈135 µs)' },
      ],
      decision: {
        en: 'Extracted exact symbol timing from raw I/Q oscilloscope plots so any of the 1,024 DIP combinations can be synthesized cleanly in Python.',
        fr: 'Extraction exacte du chronogramme sur captures I/Q brutes permettant de synthétiser en Python n’importe lequel des 1 024 codes.',
      },
      image: '/images/hackrf-ook-waveform.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Decoded 52-bit OOK/PWM frame waveform (α ≈ 135 µs)', fr: 'Chronogramme décodé de la trame OOK/PWM 52 bits (α ≈ 135 µs)' },
      datasheetUrl: 'https://www.princeton.com.tw/Portals/0/Product/PT2262_5.pdf',
      datasheetLabel: { en: 'PT2262 Encoder Datasheet', fr: 'Datasheet Encodeur PT2262' },
      calloutOffset: [86, 82],
      cameraPreset: { theta: 0.35, phi: 0.88, radius: 3.5 },
    },
    {
      id: 'hackrf-one',
      code: '2',
      docTag: 'SDR TX/RX · Hardware',
      partNumber: 'Great Scott Gadgets HackRF One',
      name: {
        en: 'HackRF One Wideband SDR Transceiver',
        fr: 'Transceiver SDR HackRF One',
      },
      role: {
        en: 'Half-duplex SDR transceiver capturing raw 433.92 MHz bursts at 1 MS/s and transmitting synthesized unlock frames over SMA.',
        fr: 'Transceiver SDR half-duplex capturant les rafales 433,92 MHz à 1 MS/s puis réémettant les trames synthétisées via SMA.',
      },
      specs: [
        { label: { en: 'Sampling & USB', fr: 'Débit & Pilote' }, value: '1 MS/s · WinUSB / Zadig' },
        { label: { en: 'TX Gain Stage', fr: 'Calibration TX' }, value: 'Tuned RF / IF / BB gains' },
      ],
      decision: {
        en: 'Calibrated RF/IF/BB transmit gain carefully so the signal unlocks the safe reliably without saturating its low-cost super-regenerative front end.',
        fr: 'Calibration fine des étages RF/IF/BB en émission afin de déverrouiller le coffre sans saturer son récepteur super-réaction.',
      },
      image: '/images/hackrf-safe-setup.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Real bench setup: HackRF One next to the 433.92 MHz safe', fr: 'Banc réel : HackRF One devant le coffre-fort 433,92 MHz' },
      datasheetUrl: 'https://hackrf.readthedocs.io/en/latest/hackrf_one.html',
      datasheetLabel: { en: 'HackRF One Hardware Docs', fr: 'Doc Matérielle HackRF One' },
      calloutOffset: [-108, 42],
      cameraPreset: { theta: -0.45, phi: 0.92, radius: 3.7 },
    },
    {
      id: 'udp-pipeline',
      code: '3',
      docTag: 'Software · Low-Level Fix',
      partNumber: 'Python → UDP 1234 → GNU Radio',
      name: {
        en: '1,024-Byte UDP Chunked TX Pipeline',
        fr: 'Pipeline Python → UDP 1234 (Chunking 1 024 o)',
      },
      role: {
        en: 'Real-time streaming bridge feeding synthesized complex I/Q OOK bursts from Python into GNU Radio and out through the HackRF SMA port.',
        fr: 'Pont temps réel envoyant les rafales I/Q synthétisées de Python vers GNU Radio puis l’antenne SMA du HackRF One.',
      },
      specs: [
        { label: { en: 'Bug Solved', fr: 'Blocage résolu' }, value: 'Windows WinError 10040' },
        { label: { en: 'Packet Size', fr: 'Découpage UDP' }, value: '1,024-byte chunks · 6–10× burst' },
      ],
      decision: {
        en: 'Diagnosed Windows UDP datagram truncation (WinError 10040) and implemented 1,024-byte packet chunking with 6–10 burst repeats for 100% reliability.',
        fr: 'Diagnostic du dépassement datagramme UDP (WinError 10040) et mise en place d’un chunking 1 024 octets (6–10 répétitions) fiable à 100 %.',
      },
      image: '/images/hackrf-signal-burst.webp',
      imageFit: 'contain',
      imageCaption: { en: 'Captured multi-repeat 433.92 MHz RF signal burst', fr: 'Capture réelle d’une rafale RF 433,92 MHz répétée' },
      datasheetUrl: 'https://wiki.gnuradio.org/index.php/UDP_Source',
      datasheetLabel: { en: 'GNU Radio UDP Source', fr: 'Doc GNU Radio UDP Source' },
      calloutOffset: [-104, -56],
      cameraPreset: { theta: -0.68, phi: 0.96, radius: 4.1 },
    },
    {
      id: 'safe-keypad',
      code: '4',
      docTag: 'Target · RF Receiver',
      partNumber: '433.92 MHz Super-Regenerative Front End',
      name: {
        en: 'Safe Receiver Front End & Status LED',
        fr: 'Récepteur 433 MHz & Indicateur d’État',
      },
      role: {
        en: 'Embedded RF decoder listening on 433.92 MHz, switching the panel status LED from locked red to emerald green on valid 52-bit match.',
        fr: 'Décodeur RF embarqué à 433,92 MHz faisant basculer la LED d’état du rouge (verrouillé) au vert dès validation de la trame 52 bits.',
      },
      specs: [
        { label: { en: 'Vulnerability', fr: 'Faille démontrée' }, value: 'Static OOK (no rolling code)' },
        { label: { en: 'Validation', fr: 'Validation' }, value: '100% SDR unlock success' },
      ],
      decision: {
        en: 'Demonstrated why static fixed-code OOK systems are trivially replayable and documented rolling-code / challenge-response mitigations.',
        fr: 'Démonstration concrète de la vulnérabilité au rejeu des codes fixes OOK et préconisation de codes tournants chiffrés.',
      },
      image: '/images/hackrf-safe-open.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Physical safe unlocked via HackRF One transmission', fr: 'Coffre-fort physique déverrouillé via émission HackRF One' },
      datasheetUrl: 'https://github.com/greatscottgadgets/hackrf',
      datasheetLabel: { en: 'HackRF Open-Source Repo', fr: 'Dépôt Officiel HackRF' },
      calloutOffset: [106, -54],
      cameraPreset: { theta: 0.22, phi: 1.04, radius: 4.2 },
    },
    {
      id: 'safe-bolts',
      code: '5',
      docTag: 'Actuation · Proof',
      partNumber: 'Dual Chrome Motorized Locking Bolts',
      name: {
        en: 'Motorized Locking Bolts & Rotary Handle',
        fr: 'Mécanisme Double Pênes Chromés & Poignée',
      },
      role: {
        en: 'Electromechanical latch retracting both steel locking bolts and unlocking the rotary door handle upon SDR frame acceptance.',
        fr: 'Verrouillage électromécanique rétractant les deux pênes acier et libérant la poignée rotative après validation de la trame SDR.',
      },
      specs: [
        { label: { en: 'End-to-End Test', fr: 'Essai complet' }, value: '1. Remote · 2. RX · 3. TX Replay' },
        { label: { en: 'Success Rate', fr: 'Taux succès' }, value: '100% reproducible' },
      ],
      decision: {
        en: 'Test the complete 3-step workflow in the bottom right bar: trigger the remote, capture the 52-bit frame (RX), then replay it directly from the HackRF (TX).',
        fr: 'Teste le scénario réel en 3 clics en bas à droite : télécommande → capture 52 bits (RX) → rejeu depuis le HackRF (TX) qui ouvre le coffre.',
      },
      image: '/images/hackrf-safe-open.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Open safe door showing retracted locking mechanism', fr: 'Porte du coffre ouverte après rétraction des pênes' },
      datasheetUrl: 'https://hackrf.readthedocs.io/en/latest/',
      datasheetLabel: { en: 'HackRF Official Docs', fr: 'Documentation HackRF' },
      calloutOffset: [108, 22],
      cameraPreset: { theta: 0.52, phi: 1.08, radius: 4.5 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 07. AUTONOMOUS MINI-SUMO ROBOT (DU Robotique · SAE S2) — 6 CALLOUTS
  // ---------------------------------------------------------------------------
  sumo: [
    {
      id: 'sharp-ir',
      code: '1',
      docTag: 'DDC · Perception',
      partNumber: 'Sharp GP2Y0A21YK0F (10–80 cm)',
      name: {
        en: 'Front Infrared Rangefinder (Sharp IR)',
        fr: 'Télémètre Infrarouge Avant (Sharp IR)',
      },
      role: {
        en: 'Triangulation infrared rangefinder recessed inside the front chassis cutout to lock onto opponents across the black dohyo.',
        fr: 'Télémètre infrarouge par triangulation encastré dans la fenêtre avant du châssis pour verrouiller l’adversaire sur le dohyo noir.',
      },
      specs: [
        { label: { en: 'Range & Output', fr: 'Portée & Sortie' }, value: '10 – 80 cm · Analog ADC' },
        { label: { en: 'Protection', fr: 'Protection' }, value: 'Recessed front PLA bay' },
      ],
      decision: {
        en: 'Recessed the optical lenses behind the front wall cutout so head-on sumo collisions never shear or misalign the sensor.',
        fr: 'Encastrement des lentilles derrière la façade avant afin que les impacts frontaux ne dérèglent ni ne cassent le capteur.',
      },
      image: '/images/sumo-chassis-scale.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Real Mini-Sumo on lab scale (335.59 g) with Sharp IR', fr: 'Mini-Sumo réel sur balance (335,59 g) avec Sharp IR frontal' },
      datasheetUrl: 'https://global.sharp/products/device/lineup/data/pdf/datasheet/gp2y0a21yk_e.pdf',
      datasheetLabel: { en: 'Sharp GP2Y0A21 Datasheet', fr: 'Datasheet Sharp GP2Y0A21' },
      calloutOffset: [96, 38],
      cameraPreset: { theta: 0.22, phi: 1.05, radius: 3.85 },
    },
    {
      id: 'sumo-pcb',
      code: '2',
      docTag: 'DDF · Control & Power',
      partNumber: 'ATmega328P + TI DRV8833 H-Bridge',
      name: {
        en: 'Custom Etched MCU & Dual H-Bridge PCB',
        fr: 'PCB Gravé ATmega328P & Pont en H DRV8833',
      },
      role: {
        en: 'Custom etched control board executing the real-time finite-state machine and driving both DC gearmotors via a MOSFET dual H-bridge.',
        fr: 'Carte gravée sur mesure exécutant la machine d’états temps réel et pilotant les deux moteurs DC via un double pont en H MOSFET.',
      },
      specs: [
        { label: { en: 'Motor Driver', fr: 'Driver moteurs' }, value: 'TI DRV8833 Dual H-Bridge' },
        { label: { en: 'Lab Debug', fr: 'Vérification DDV' }, value: 'Multimeter & microscope tested' },
      ],
      decision: {
        en: 'Chose the compact MOSFET DRV8833 over an L298N to remove bulky heatsinks, reduce voltage drop, and keep total mass well under 500 g.',
        fr: 'Choix du DRV8833 à MOSFET plutôt qu’un L298N : pas de radiateur lourd, meilleur rendement et gain de masse sous les 500 g.',
      },
      image: '/images/sumo-pcb-testing.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Louison probing the custom etched Sumo PCB in lab', fr: 'Test au multimètre et microscope du PCB Sumo en labo' },
      datasheetUrl: 'https://www.ti.com/product/DRV8833',
      datasheetLabel: { en: 'TI DRV8833 Datasheet', fr: 'Datasheet TI DRV8833' },
      calloutOffset: [0, -92],
      cameraPreset: { theta: 0.65, phi: 0.62, radius: 3.7 },
    },
    {
      id: 'cny70-line',
      code: '3',
      docTag: 'DDV · Safety FSM',
      partNumber: 'Vishay CNY70 Reflective Optical',
      name: {
        en: 'Under-Scoop White-Line Sensors (CNY70)',
        fr: 'Capteurs de Ligne Blanche CNY70',
      },
      role: {
        en: 'Short-range 950 nm reflective sensors mounted under the front lip to detect the white dohyo perimeter and trigger immediate evade-reverse.',
        fr: 'Capteurs optiques réflectifs 950 nm sous la lame avant détectant la bordure blanche pour déclencher un freinage/recul immédiat.',
      },
      specs: [
        { label: { en: 'Optical Range', fr: 'Distance opt.' }, value: '0.3 – 5 mm · 950 nm IR' },
        { label: { en: 'FSM Priority', fr: 'Priorité FSM' }, value: 'Overrides charge on white line' },
      ],
      decision: {
        en: 'Assigned CNY70 edge detection strict highest priority in the state machine so full-throttle charges brake cleanly before exiting the ring.',
        fr: 'Priorité maximale aux CNY70 dans la machine d’états pour stopper net toute charge plein gaz avant la sortie du cercle.',
      },
      image: '/images/sumo-cad.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Lower plate & sensor bay integration on the real prototype', fr: 'Platine inférieure & intégration capteurs du prototype réel' },
      datasheetUrl: 'https://www.vishay.com/en/product/83751/',
      datasheetLabel: { en: 'Vishay CNY70 Datasheet', fr: 'Datasheet Vishay CNY70' },
      calloutOffset: [42, 92],
      cameraPreset: { theta: -0.45, phi: 1.18, radius: 4.0 },
    },
    {
      id: 'sumo-chassis',
      code: '4',
      docTag: 'CAD · Mass Budget',
      partNumber: '3D-Printed Open-Bay PLA Chassis',
      name: {
        en: 'Compact 3D-Printed Frame (335.59 g)',
        fr: 'Châssis Ouvert Imprimé 3D (335,59 g)',
      },
      role: {
        en: 'Rigid red PLA enclosure keeping center of gravity low while leaving the top bay open for instant multimeter probing during testing.',
        fr: 'Coque PLA rouge rigide à centre de gravité bas avec baie supérieure ouverte facilitant l’accès multimètre lors des tests DDV.',
      },
      specs: [
        { label: { en: 'Weighed Mass', fr: 'Masse pesée' }, value: '335.59 g (< 500 g limit)' },
        { label: { en: 'Design Docs', fr: 'Dossier complet' }, value: 'DDC · DDF · DDV delivered' },
      ],
      decision: {
        en: 'Retained 164 g of margin below the 500 g regulation cap with an open-top inspection bay, speeding up hardware debugging tenfold.',
        fr: 'Marge de 164 g sous la limite règlementaire (500 g) et baie ouverte accélérant considérablement le débogage matériel.',
      },
      image: '/images/sumo-chassis-scale.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Final assembled Mini-Sumo verified at 335.59 g', fr: 'Mini-Sumo final pesé à 335,59 g sur balance de labo' },
      datasheetUrl: 'https://www.microchip.com/en-us/product/atmega328p',
      datasheetLabel: { en: 'ATmega328P Controller', fr: 'Datasheet ATmega328P' },
      calloutOffset: [-106, -34],
      cameraPreset: { theta: 0.92, phi: 0.94, radius: 5.0 },
    },
    {
      id: 'sumo-drive',
      code: '5',
      docTag: 'Mechatronics · Drive',
      partNumber: '2× Solarbotics GM9 Geared DC + Spoked Wheels',
      name: {
        en: 'Differential 2WD Geared Drive Train',
        fr: 'Train Roulant Différentiel (2× Moteurs GM9)',
      },
      role: {
        en: 'High-torque geared DC motors coupled to high-grip spoked wheels enabling crisp zero-radius counter-rotating pivots and strong pushing force.',
        fr: 'Motoréducteurs DC coupleux et roues haute adhérence assurant des pivots sur place nerveux et une poussée franche en combat.',
      },
      specs: [
        { label: { en: 'Kinematics', fr: 'Cinématique' }, value: '2WD Zero-Radius Counter-Spin' },
        { label: { en: 'Actuators', fr: 'Motorisation' }, value: '2× Solarbotics GM9 DC' },
      ],
      decision: {
        en: 'Centered the drive axle along the chassis midpoint so counter-rotating wheels spin strictly around the Sharp IR axis without drifting off target.',
        fr: 'Centrage de l’axe moteur au milieu du châssis pour que le pivot sur place tourne sans dériver hors de l’axe du capteur Sharp IR.',
      },
      image: '/images/sumo-cad.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Side wheel & GM9 drive train mounting on the real robot', fr: 'Montage latéral des roues & moteurs GM9 sur le robot réel' },
      datasheetUrl: 'https://www.solarbotics.com/product/gm9/',
      datasheetLabel: { en: 'Solarbotics GM9 Spec', fr: 'Fiche Moteur GM9' },
      calloutOffset: [-108, 48],
      cameraPreset: { theta: -1.05, phi: 0.98, radius: 4.3 },
    },
    {
      id: 'sumo-harness',
      code: '6',
      docTag: 'Integration · Wiring',
      partNumber: 'Color-Coded Power & Sensor Harness',
      name: {
        en: 'Embedded Wiring Harness & Status LED',
        fr: 'Faisceau Câblage & LED d’État Embarquée',
      },
      role: {
        en: 'Color-coded power and signal harnesses linking the PCB, Sharp IR, CNY70 sensors, and warm-amber diagnostic status LED inside the bay.',
        fr: 'Faisceaux repérés par couleurs reliant PCB, Sharp IR, capteurs CNY70 et LED de diagnostic ambre à l’intérieur de la baie.',
      },
      specs: [
        { label: { en: 'Diagnostics', fr: 'Diagnostic' }, value: 'On-board amber status LED' },
        { label: { en: 'DU Robotics', fr: 'DU Robotique' }, value: 'Parallel 2-year degree track' },
      ],
      decision: {
        en: 'Color-coded every power, motor, and analog sensor lead so rapid fault isolation during matches takes seconds instead of tracing loose wires.',
        fr: 'Codage couleur systématique alimentation / moteurs / capteurs pour isoler instantanément toute panne entre deux manches.',
      },
      image: '/images/sumo-pcb-testing.webp',
      imageFit: 'cover',
      imageCaption: { en: 'Wiring & diagnostic LED verification on lab bench', fr: 'Vérification du faisceau et de la LED de diagnostic au banc' },
      datasheetUrl: 'https://www.ti.com/product/DRV8833',
      datasheetLabel: { en: 'Power & Driver Reference', fr: 'Référence Driver & Alim' },
      calloutOffset: [106, -56],
      cameraPreset: { theta: -0.68, phi: 0.74, radius: 4.0 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 08. 5-DOF TENDON-DRIVEN ROBOTIC HAND (DU ROBOTIQUE × DU TSS) — 5 CALLOUTS
  // ---------------------------------------------------------------------------
  hand: [
    {
      id: 'phalanges',
      code: '1',
      docTag: 'Biomechanics · FDM 3D',
      partNumber: '5-DOF Articulated 3D-Printed Anatomy',
      name: {
        en: '3D-Printed Articulated Phalanges (5 DOF)',
        fr: 'Phalanges Articulées Imprimées 3D (5 DOF)',
      },
      role: {
        en: 'Piece-by-piece 3D-modeled and printed palm, knuckles, and multi-segment phalanges replicating natural human finger flexion across all five digits.',
        fr: 'Paume, articulations et phalanges modélisées et imprimées en 3D pièce par pièce pour reproduire la flexion anatomique des cinq doigts.',
      },
      specs: [
        { label: { en: 'Degrees of Freedom', fr: 'Degrés de liberté' }, value: '5 Independent Digits (5 DOF)' },
        { label: { en: 'Fabrication', fr: 'Fabrication' }, value: 'FDM 3D Printing · Pin Joints' },
      ],
      decision: {
        en: 'Printed modular phalanges individually rather than monolithic flexures so any worn joint or broken link could be swapped in minutes during Hackathon integration.',
        fr: 'Impression modulaire pièce par pièce afin de pouvoir remplacer rapidement une articulation ou une phalange pendant l’intégration du Hackathon.',
      },
      image: '/images/robotic-hand-demo.jpg',
      imageFit: 'cover',
      imageCaption: {
        en: 'Real 3D-printed 5-DOF articulated hand mirroring the operator glove',
        fr: 'Main articulée 5 DOF imprimée 3D reproduisant le geste du gant',
      },
      datasheetUrl: 'https://www.u-bordeaux.fr/',
      datasheetLabel: { en: 'DU Robotique · Univ. Bordeaux', fr: 'DU Robotique · Univ. Bordeaux' },
      calloutOffset: [-98, -60],
      cameraPreset: { theta: 0.35, phi: 0.96, radius: 4.35 },
    },
    {
      id: 'servos',
      code: '2',
      docTag: 'Actuation · PWM',
      partNumber: '5× Micro-Servomotors (PWM Array)',
      name: {
        en: '5-Channel Micro-Servo Actuator Bank',
        fr: 'Banc de 5 Servomoteurs PWM',
      },
      role: {
        en: 'Five compact PWM servomotors mounted in the wrist cradle pulling each finger’s tendon independently according to real-time mapped glove angles.',
        fr: 'Cinq servomoteurs PWM montés dans le poignet tirant individuellement chaque tendon en fonction des angles mappés depuis le gant.',
      },
      specs: [
        { label: { en: 'Actuation', fr: 'Actionnement' }, value: '5× PWM Micro-Servos (0–180°)' },
        { label: { en: 'Control Loop', fr: 'Commande' }, value: 'Smooth Real-Time Angle Mapping' },
      ],
      decision: {
        en: 'Centralized all five servos inside the wrist housing instead of the fingers themselves, slashing distal inertia and keeping finger motion snappy.',
        fr: 'Déport des cinq servomoteurs dans le poignet plutôt que dans les doigts afin de réduire l’inertie distale et d’assurer une flexion réactive.',
      },
      image: '/images/robotic-hand-demo.jpg',
      imageFit: 'cover',
      imageCaption: {
        en: 'Wrist-mounted 5-servo actuator array visible on the desktop rig',
        fr: 'Banc de 5 servomoteurs monté au poignet sur le banc de test',
      },
      datasheetUrl: 'https://www.towerpro.com.tw/product/mg90s-3/',
      datasheetLabel: { en: 'Micro-Servo PWM Reference', fr: 'Référence Servomoteur PWM' },
      calloutOffset: [-110, 26],
      cameraPreset: { theta: 0.48, phi: 1.12, radius: 3.9 },
    },
    {
      id: 'mcu',
      code: '3',
      docTag: 'Embedded · Mapping',
      partNumber: 'Embedded Slave Reception Controller',
      name: {
        en: 'Reception & Servo Mapping Controller',
        fr: 'Carte de Réception & Mapping Embarqué',
      },
      role: {
        en: 'Embedded C firmware developed by our DU Robotics team to receive continuous sensor streams from the DU TSS glove, filter jitter, and compute calibrated PWM servo targets.',
        fr: 'Firmware C embarqué développé par notre équipe DU Robotique pour recevoir les flux du gant DU TSS, filtrer le bruit et calculer les consignes PWM calibrées.',
      },
      specs: [
        { label: { en: 'Architecture', fr: 'Architecture' }, value: 'Master (Glove) → Slave (Hand)' },
        { label: { en: 'Firmware Role', fr: 'Rôle Firmware' }, value: 'Serial Parsing & Angle Mapping' },
      ],
      decision: {
        en: 'Decoupled raw glove sensor transcription (owned by DU TSS) from mechanical servo calibration and clamping on our receiver MCU so both teams could iterate in parallel.',
        fr: 'Découplage entre la transcription brute du gant (équipe DU TSS) et la calibration mécanique des butées sur notre contrôleur pour itérer en parallèle.',
      },
      image: '/images/robotic-hand-demo.jpg',
      imageFit: 'cover',
      imageCaption: {
        en: 'Embedded controller & harness integrated at the wrist base',
        fr: 'Contrôleur embarqué et faisceau intégrés à la base du poignet',
      },
      datasheetUrl: 'https://www.microchip.com/en-us/product/atmega328p',
      datasheetLabel: { en: 'Embedded MCU Architecture', fr: 'Architecture MCU Embarquée' },
      calloutOffset: [86, 62],
      cameraPreset: { theta: 0.22, phi: 1.08, radius: 3.85 },
    },
    {
      id: 'glove',
      code: '4',
      docTag: 'DU TSS · Master HMI',
      partNumber: '5-Channel Flex-Sensor Teleoperation Glove',
      name: {
        en: 'Instrumented Flex-Sensor Master Glove',
        fr: 'Gant Maître à Capteurs de Flexion (DU TSS)',
      },
      role: {
        en: 'Ergonomic master glove co-engineered with DU TSS (Health Technology) students, embedding five resistive flex sensors and a wrist voltage-divider stage for live hand tracking.',
        fr: 'Gant maître co-conçu avec les étudiants du DU TSS (Technologie au Service de la Santé), équipé de cinq capteurs de flexion résistifs et ponts diviseurs au poignet.',
      },
      specs: [
        { label: { en: 'Sensing', fr: 'Capteurs' }, value: '5× Resistive Flex Sensors' },
        { label: { en: 'Partner Track', fr: 'Partenariat' }, value: 'DU TSS (Health Tech) × DU Robotique' },
      ],
      decision: {
        en: 'Defined a clear hardware/software interface contract between the DU TSS glove team and our actuation team before the Hackathon, enabling same-day live system convergence.',
        fr: 'Définition d’un contrat d’interface matériel/logiciel clair entre l’équipe gant (DU TSS) et notre équipe actionnement avant le Hackathon pour réussir l’intégration en une journée.',
      },
      image: '/images/robotic-hand-demo.jpg',
      imageFit: 'cover',
      imageCaption: {
        en: 'White flex-sensor master glove driving the robotic hand in real time',
        fr: 'Gant blanc à capteurs de flexion pilotant la main robotisée en temps réel',
      },
      datasheetUrl: 'https://www.spectrasymbol.com/product/flex-sensors/',
      datasheetLabel: { en: 'Flex Sensor Principle', fr: 'Principe Capteur de Flexion' },
      calloutOffset: [108, 12],
      cameraPreset: { theta: -0.35, phi: 0.92, radius: 4.15 },
    },
    {
      id: 'tendons',
      code: '5',
      docTag: 'Mechanics · Transmission',
      partNumber: 'Tensioned Tendon Routing & Desktop Stand',
      name: {
        en: 'Tendon Routing Cables & Acrylic Stand',
        fr: 'Tendons Sous Tension & Socle de Banc',
      },
      role: {
        en: 'Tensioned filament cables acting as flexor tendons routed through internal phalanx channels, anchored atop a rigid black acrylic desktop test stand.',
        fr: 'Fils tendus jouant le rôle de tendons fléchisseurs guidés dans les phalanges, montés sur un socle rigide noir pour les essais en direct.',
      },
      specs: [
        { label: { en: 'Transmission', fr: 'Transmission' }, value: 'Tensioned Cable Tendons' },
        { label: { en: 'Validation', fr: 'Validation' }, value: 'Live Real-Time Hackathon Demo' },
      ],
      decision: {
        en: 'Pre-tensioned each tendon individually against servo zero-positions so finger closing stays repeatable without slack or overshoot during rapid gestures.',
        fr: 'Pré-tensionnement individuel de chaque tendon sur le zéro servomoteur afin d’assurer une fermeture répétable sans jeu ni dépassement.',
      },
      image: '/images/robotic-hand-demo.jpg',
      imageFit: 'cover',
      imageCaption: {
        en: 'Complete tabletop prototype with rigid acrylic stand during live testing',
        fr: 'Prototype complet sur socle acrylique lors des essais temps réel',
      },
      datasheetUrl: 'https://www.u-bordeaux.fr/',
      datasheetLabel: { en: 'Biomechanics Lab Overview', fr: 'Présentation Labo Biomécanique' },
      calloutOffset: [-92, 54],
      cameraPreset: { theta: 0.58, phi: 1.04, radius: 4.1 },
    },
  ],

  // ---------------------------------------------------------------------------
  // 09. H&L WEB DESIGN — BESPOKE WORDPRESS & WEBFLOW STUDIO — 4 CALLOUTS
  // ---------------------------------------------------------------------------
  hlweb: [
    {
      id: 'monitor',
      code: '1',
      docTag: 'Webflow · WordPress',
      partNumber: 'Hand-Crafted Desktop Architecture',
      name: {
        en: 'Manual Web Design & Integration (No AI)',
        fr: 'Conception & Intégration Manuelle (Sans IA)',
      },
      role: {
        en: 'Custom business websites designed and integrated manually in WordPress and Webflow during Year 1 of BUT GEII, before AI site generators existed.',
        fr: 'Sites vitrines et métiers conçus et intégrés à la main sur WordPress et Webflow dès la 1re année de BUT GEII, avant l’ère des générateurs IA.',
      },
      specs: [
        { label: { en: 'Platforms', fr: 'Plateformes' }, value: 'WordPress & Webflow' },
        { label: { en: 'Execution', fr: 'Approche' }, value: '100% Manual Build (Zero AI)' },
      ],
      decision: {
        en: 'Chose Webflow for bespoke visual flexibility and WordPress when local businesses needed familiar back-office autonomy and wide plugin compatibility.',
        fr: 'Choix de Webflow pour les interfaces sur mesure et de WordPress lorsque les clients privilégiaient un back-office familier et autonome.',
      },
      image: '/images/hl-web-design-studio.svg',
      imageFit: 'contain',
      imageCaption: {
        en: 'H&L Web Design end-to-end client delivery architecture',
        fr: 'Processus de conception et livraison client H&L Web Design',
      },
      datasheetUrl: 'https://webflow.com/',
      datasheetLabel: { en: 'Webflow Platform', fr: 'Plateforme Webflow' },
      calloutOffset: [0, -86],
      cameraPreset: { theta: 0.08, phi: 1.04, radius: 4.4 },
    },
    {
      id: 'mobile',
      code: '2',
      docTag: 'UX · Breakpoints',
      partNumber: 'Multi-Device Responsive Layouts',
      name: {
        en: 'Responsive Desktop, Tablet & Mobile Tuning',
        fr: 'Adaptation Responsive Desktop & Mobile',
      },
      role: {
        en: 'Dedicated layout tuning across desktop, tablet, and mobile viewports so local customers browsing on smartphones get fast, clear contact funnels.',
        fr: 'Ajustement minutieux des grilles sur ordinateur, tablette et smartphone afin d’offrir une navigation rapide et claire aux clients locaux.',
      },
      specs: [
        { label: { en: 'Breakpoints', fr: 'Formats' }, value: 'Desktop · Tablet · Mobile' },
        { label: { en: 'Optimization', fr: 'Optimisation' }, value: 'SEO Structure & Fast Assets' },
      ],
      decision: {
        en: 'Prioritized mobile-first contact CTAs and clean hierarchy because local business traffic overwhelmingly lands from mobile search and Google Maps.',
        fr: 'Priorité donnée aux parcours de contact mobiles et à une hiérarchie lisible, la majorité du trafic des commerces locaux provenant du smartphone.',
      },
      image: '/images/hl-web-design-studio.svg',
      imageFit: 'contain',
      imageCaption: {
        en: 'Multi-device responsive workflow and QA pipeline',
        fr: 'Chaîne de contrôle qualité responsive multi-écrans',
      },
      datasheetUrl: 'https://wordpress.org/',
      datasheetLabel: { en: 'WordPress Ecosystem', fr: 'Écosystème WordPress' },
      calloutOffset: [-108, 12],
      cameraPreset: { theta: -0.58, phi: 1.06, radius: 4.1 },
    },
    {
      id: 'cms',
      code: '3',
      docTag: 'CMS · Handover',
      partNumber: 'Structured Client-Editable CMS',
      name: {
        en: 'Editable CMS & Autonomous Handover',
        fr: 'CMS Structuré & Autonomie Client',
      },
      role: {
        en: 'Structured page sections, media templates, and short client walkthroughs so business owners could update hours, offers, and photos independently.',
        fr: 'Structuration propre des sections, gabarits médias et prise en main rapide afin que chaque client puisse mettre à jour ses offres en autonomie.',
      },
      specs: [
        { label: { en: 'Deliverables', fr: 'Livrables' }, value: 'CMS + Domain + SSL + Training' },
        { label: { en: 'Ownership', fr: 'Pilotage' }, value: 'Solo Execution (H&L Web Design)' },
      ],
      decision: {
        en: 'Built clean reusable CMS templates instead of hard-coded pages to minimize post-delivery maintenance overhead alongside full-time engineering studies.',
        fr: 'Création de gabarits CMS réutilisables plutôt que de pages figées afin de limiter la maintenance après livraison en parallèle du BUT GEII.',
      },
      image: '/images/hl-web-design-studio.svg',
      imageFit: 'contain',
      imageCaption: {
        en: 'Modular CMS architecture and handover workflow',
        fr: 'Architecture CMS modulaire et passation client',
      },
      datasheetUrl: 'https://webflow.com/cms',
      datasheetLabel: { en: 'CMS Architecture', fr: 'Architecture CMS' },
      calloutOffset: [108, 10],
      cameraPreset: { theta: 0.56, phi: 1.02, radius: 4.1 },
    },
    {
      id: 'delivery',
      code: '4',
      docTag: 'Venture · B2B Sales',
      partNumber: 'Direct Prospecting & Paying Clients',
      name: {
        en: 'B2B Outreach, Scoping & Paying Clients',
        fr: 'Prospection B2B, Devis & Clients Payants',
      },
      role: {
        en: 'Direct commercial outreach to local SMBs, independents, and shops—managing discovery calls, scoping, pricing, and live production launch across several paying clients.',
        fr: 'Démarchage direct auprès de PME, indépendants et commerces locaux : cadrage du besoin, tarification et mise en ligne pour plusieurs clients payants.',
      },
      specs: [
        { label: { en: 'Traction', fr: 'Traction' }, value: 'Several Paying Local Clients' },
        { label: { en: 'Follow-On Venture', fr: 'Suite' }, value: "Foundation for Prospect'iA SaaS" },
      ],
      decision: {
        en: 'Running client acquisition and delivery solo in Year 1 forged the commercial discipline and B2B discovery instincts later scaled into Prospect’iA / Solvia.',
        fr: 'Piloter seul prospection et livraison dès la 1re année a forgé la rigueur commerciale et l’écoute client ensuite réinvesties dans Prospect’iA / Solvia.',
      },
      image: '/images/hl-web-design-studio.svg',
      imageFit: 'contain',
      imageCaption: {
        en: 'Entrepreneurial progression from H&L Web Design to Prospect’iA SaaS',
        fr: 'Progression entrepreneuriale de H&L Web Design vers le SaaS Prospect’iA',
      },
      datasheetUrl: 'https://www.maformationimmo.fr/itw-prospectia-immobilier-2-0-prevost/',
      datasheetLabel: { en: "Follow-On: Prospect'iA", fr: "Suite : Prospect'iA" },
      calloutOffset: [96, 68],
      cameraPreset: { theta: 0.42, phi: 1.12, radius: 3.9 },
    },
  ],
};
