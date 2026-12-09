import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { DiagramId } from '../types';

interface ArchitectureDiagramProps {
  id: DiagramId;
}

const NODE_DETAILS: Record<DiagramId, Record<string, { en: string; fr: string }>> = {
  'moisture-commons': {
    default: {
      en: 'Hover or click any block to inspect its protocol, engineering trade-off, and role.',
      fr: 'Survolez ou cliquez sur un bloc pour inspecter son protocole, son rôle et son arbitrage.',
    },
    isogsm: {
      en: 'IsoGSM 2023: Scientific NetCDF/GRIB climate datasets pre-compiled into 91 compact binary .bin frames for instant browser loading.',
      fr: 'IsoGSM 2023 : Jeux climatiques NetCDF/GRIB pré-compilés en 91 trames binaires .bin pour un chargement instantané navigateur.',
    },
    threejs: {
      en: 'Three.js / WebGL Engine: Geodesic 3D projection running at 60 FPS with finite-state scene manager and trilingual EN / JP / CN UI.',
      fr: 'Moteur Three.js / WebGL : Projection géodésique 3D à 60 FPS avec machine à états (FSM) et interface trilingue EN / JP / CN.',
    },
    webserial: {
      en: 'Web Serial API: Zero-driver Chrome USB bridge parsing UART frames with regex validation, α=0.15 smoothing, and hot-plug recovery.',
      fr: 'Web Serial API : Pont USB natif navigateur sans pilote, parsing Regex, lissage exponentiel α=0,15 et tolérance hot-plug.',
    },
    display: {
      en: 'Exhibition Display: Deployed on large public screens at UTokyo Komaba/Kashiwa Open Campus and ACM VINCI 2026 in Hangzhou.',
      fr: 'Projection Galerie : Déployé sur grands écrans publics à UTokyo Komaba/Kashiwa et à ACM VINCI 2026 à Hangzhou.',
    },
    mcu: {
      en: 'ATmega328P Firmware: 10-bit ADC sampling of the ALPS potentiometer + hardware/software debouncing streamed over USB-UART.',
      fr: 'Firmware ATmega328P : Échantillonnage ADC 10 bits du potentiomètre ALPS + anti-rebond transmis en trames USB-UART.',
    },
    console: {
      en: 'PMMA Console: Parametrically modeled in Onshape with 0.20 mm laser-kerf compensation, arcade Sanwa button, and foot pedal.',
      fr: 'Pupitre PMMA : Modélisé sous Onshape avec compensation kerf laser 0,20 mm, bouton arcade Sanwa et pédale dédiée.',
    },
    trackball: {
      en: 'Isolated USB HID Channel: Kensington optical trackball bypasses the serial loop so camera orbiting stays lag-free at 60 FPS.',
      fr: 'Canal USB HID Isolé : Le trackball optique Kensington court-circuite la boucle série pour une orbite caméra sans latence.',
    },
  },
  'prospectia-solvia': {
    default: {
      en: 'Hover or click any stage to inspect the end-to-end SaaS data pipeline.',
      fr: 'Survolez ou cliquez sur une étape pour inspecter le pipeline SaaS de bout en bout.',
    },
    source: {
      en: 'Chrome Extension (MV3): Least-privilege session sync monitoring real-estate listings directly from the agent’s browser.',
      fr: 'Extension Chrome (MV3) : Synchronisation sécurisée à moindre privilège surveillant les annonces depuis le navigateur.',
    },
    engine: {
      en: 'Python / n8n Orchestrator: Automatically filters out professional agencies and opt-out notices, then schedules compliant sequences.',
      fr: 'Orchestrateur Python / n8n : Filtre automatiquement les agences et refus de démarchage, puis cadence les relances.',
    },
    llm: {
      en: 'Multi-Channel Outreach & LLM Scoring: Sends contextual messages/SMS and classifies seller replies into Hot / Warm / Cold leads.',
      fr: 'Multicanal & Scoring LLM : Envoie les messages/SMS et classe sémantiquement chaque réponse (Chaud / Tiède / Froid).',
    },
    crm: {
      en: 'SaaS CRM & Billing: Live property pipeline, conversion analytics, and Stripe subscriptions serving IAD & BSK agents.',
      fr: 'CRM & Facturation SaaS : Fiches biens en direct, taux de réponse et abonnements Stripe utilisés par des agents IAD & BSK.',
    },
  },
  'seap-graves-radar': {
    default: {
      en: 'Hover or click any DSP block to trace the 143.05 MHz phase-coherent radar chain.',
      fr: 'Survolez ou cliquez sur un bloc DSP pour suivre la chaîne radar cohérente 143,05 MHz.',
    },
    rf: {
      en: 'GRAVES 143.05 MHz Array: Passive bistatic reception of orbital reflections across a 2–5 antenna array (baseline 1.00–1.05 m).',
      fr: 'Réseau GRAVES 143,05 MHz : Réception bistatique passive d’échos orbitaux sur réseau 2 à 5 antennes (base 1,00–1,05 m).',
    },
    sdr: {
      en: 'Phase-Coherent SDR: KrakenSDR / USRP driven via GNU Radio 3.10 capturing complex64 I/Q streams at 1 MS/s (35 dB gain).',
      fr: 'SDR Cohérent en Phase : KrakenSDR / USRP piloté sous GNU Radio 3.10 capturant des flux I/Q complex64 à 1 MS/s.',
    },
    fft: {
      en: 'Python / NumPy FFT DSP: Cross-spectral phase extraction Δφ = arg(X1·X2*) with -70.61° fixed hardware calibration and unwrapping.',
      fr: 'DSP FFT Python / NumPy : Extraction de phase inter-spectrale Δφ = arg(X1·X2*) avec calibration fixe -70,61° et déroulage.',
    },
    pdoa: {
      en: 'PDOA → AOA Geometry: Converts calibrated phase difference into time delay Δt, path difference Δd, and incident azimuth Θ.',
      fr: 'Géométrie PDOA → AOA : Convertit le déphasage calibré en retard Δt, différence de marche Δd et angle d’arrivée Θ.',
    },
    beam: {
      en: 'Coherent Beamforming: Re-phases channel s2 and sums s1 + s2 coherently to boost SNR on weak orbital echoes.',
      fr: 'Beamforming Cohérent : Réaligne la voie s2 et somme s1 + s2 de manière cohérente pour maximiser le SNR.',
    },
  },
  'jrc-module-joueur': {
    default: {
      en: 'Hover or click any subsystem to inspect the ISO 9001 hardware & V&V architecture.',
      fr: 'Survolez ou cliquez sur un sous-système pour inspecter l’architecture matérielle et V&V ISO 9001.',
    },
    usb: {
      en: 'USB-B + CY7C65213 Bridge: 5 V bus powered (< 82 mA peak), 115,200 8N1 UART, and BAT54S Schottky-protected DTR auto-reset.',
      fr: 'Pont USB-B + CY7C65213 : Alimentation 5 V (< 82 mA max), UART 115 200 8N1 et auto-reset DTR protégé par diode BAT54S.',
    },
    mcu: {
      en: 'ATmega328P-AU (16 MHz): Non-blocking C++ state machine with ±1 ms hardware timer chronograph and 18/23 direct GPIOs.',
      fr: 'ATmega328P-AU (16 MHz) : Machine à états C++ non-bloquante, chronomètre ±1 ms sur timer matériel et 18/23 GPIOs directs.',
    },
    inputs: {
      en: 'Tactile Ergonomics: 4× high-stem MCDTS6-1R player switches + 1× flush MC32882 reset switch preventing accidental resets.',
      fr: 'Ergonomie Tactile : 4× boutons joueurs à tige haute MCDTS6-1R + 1× reset affleurant MC32882 anti-appui accidentel.',
    },
    actuators: {
      en: 'Multimodal Feedback: 4× ASMB RGB LEDs + status LED + PKMCS0909 piezo buzzer (880 Hz hit / 110 Hz error PWM tones).',
      fr: 'Retours Multimodaux : 4× LEDs RGB ASMB + LED statut + buzzer piézo PKMCS0909 (880 Hz succès / 110 Hz erreur).',
    },
    vv: {
      en: 'Pre-Fab V&V: 496M simulated AVR clock cycles before PCB etching — 21/21 automated tests passed, 0% UART BER at +2.12% clock drift.',
      fr: 'V&V Pré-Gravure : 496M de cycles AVR simulés avant fabrication — 21/21 tests PASS, 0 % BER UART à +2,12 % de dérive.',
    },
  },
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ id }) => {
  const { lang } = useLanguage();
  const isFr = lang === 'fr';
  const [activeNode, setActiveNode] = useState<string>('default');

  const details = NODE_DETAILS[id];
  const currentDetail = details[activeNode] ?? details.default;

  const interactiveProps = (nodeKey: string) => ({
    onMouseEnter: () => setActiveNode(nodeKey),
    onClick: () => setActiveNode(nodeKey),
    className: 'cursor-pointer transition-opacity duration-200',
    opacity: activeNode === 'default' || activeNode === nodeKey ? 1 : 0.72,
  });

  return (
    <div className="my-8 rounded-xl border border-hairline bg-surface p-5 sm:p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cobalt-600 animate-pulse" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt-700">
            {isFr ? 'ARCHITECTURE SYSTÈME INTERACTIVE' : 'INTERACTIVE SYSTEM ARCHITECTURE'}
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted">
          {id === 'moisture-commons' && 'CYBER-PHYSICAL · LIVE DATA FLOW'}
          {id === 'prospectia-solvia' && 'B2B SAAS · MV3 + LLM PIPELINE'}
          {id === 'seap-graves-radar' && 'MULTI-SDR · PDOA 143.05 MHZ'}
          {id === 'jrc-module-joueur' && 'ISO 9001 · AVR + UART BUS'}
        </span>
      </div>

      <div className="w-full overflow-x-auto" onMouseLeave={() => setActiveNode('default')}>
        {id === 'moisture-commons' && (
          <svg
            viewBox="0 0 920 260"
            className="h-auto w-full min-w-[680px]"
            role="img"
            aria-label={isFr ? 'Architecture cyber-physique Moisture Commons' : 'Moisture Commons cyber-physical architecture'}
          >
            <defs>
              <marker id="arrow-mc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
              </marker>
            </defs>
            <rect x="8" y="12" width="435" height="236" rx="10" fill="#FAF9F6" stroke="#E2E5EA" />
            <text x="24" y="34" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#4B5563">
              {isFr ? 'COUCHE LOGICIELLE & DONNÉES (NAVIGATEUR)' : 'SOFTWARE & DATA LAYER (HOST BROWSER)'}
            </text>
            <rect x="465" y="12" width="447" height="236" rx="10" fill="#EFF4FF" stroke="#BFDBFE" />
            <text x="481" y="34" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">
              {isFr ? 'COUCHE MATÉRIELLE & IHM TANGIBLE (PUPITRE)' : 'HARDWARE & TANGIBLE HMI LAYER (CONSOLE)'}
            </text>

            {/* Animated Signal Paths + Traveling Pulses */}
            <path id="mc-p1" d="M 199 93 L 230 93" stroke="#1E40AF" strokeWidth="2" className="arch-flow" markerEnd="url(#arrow-mc)" />
            <path id="mc-p2" d="M 330 156 L 330 136" stroke="#1E40AF" strokeWidth="2" className="arch-flow" markerEnd="url(#arrow-mc)" />
            <path id="mc-p3" d="M 234 110 L 203 176" stroke="#1E40AF" strokeWidth="1.6" className="arch-flow" markerEnd="url(#arrow-mc)" />
            <path id="mc-p4" d="M 483 193 L 430 193" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-mc)" />
            <path id="mc-p5" d="M 705 193 L 679 193" stroke="#1E40AF" strokeWidth="2" className="arch-flow" markerEnd="url(#arrow-mc)" />
            <path id="mc-p6" d="M 483 91 L 430 91" stroke="#047857" strokeWidth="2" className="arch-flow" markerEnd="url(#arrow-mc)" />

            <circle r="3.5" fill="#38BDF8">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 705 193 L 679 193" />
            </circle>
            <circle r="3.5" fill="#1D4ED8">
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M 483 193 L 430 193" />
            </circle>
            <circle r="3.5" fill="#10B981">
              <animateMotion dur="1.8s" repeatCount="indefinite" path="M 483 91 L 430 91" />
            </circle>
            <circle r="3.5" fill="#38BDF8">
              <animateMotion dur="1.5s" repeatCount="indefinite" path="M 199 93 L 230 93" />
            </circle>

            {/* Interactive Nodes */}
            <g {...interactiveProps('isogsm')}>
              <rect x="24" y="54" width="175" height="78" rx="8" fill="#FFFFFF" stroke={activeNode === 'isogsm' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'isogsm' ? 2.2 : 1.5} />
              <text x="38" y="78" fontSize="12" fontWeight="700" fill="#111315">IsoGSM 2023 Data</text>
              <text x="38" y="96" fontSize="10.5" fill="#4B5563">NetCDF / GRIB → .bin</text>
              <text x="38" y="113" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#1E40AF">91 frames · pwat1 / u,v</text>
            </g>

            <g {...interactiveProps('threejs')}>
              <rect x="234" y="54" width="192" height="78" rx="8" fill="#111315" stroke={activeNode === 'threejs' ? '#38BDF8' : 'none'} strokeWidth={2} />
              <text x="248" y="78" fontSize="12" fontWeight="700" fill="#FAF9F6">Three.js / WebGL Engine</text>
              <text x="248" y="96" fontSize="10.5" fill="#CBD5E1">{isFr ? 'Projection géodésique + FSM' : 'Geodesic Projection + FSM'}</text>
              <text x="248" y="113" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#93C5FD">60 FPS · EN / JP / CN</text>
            </g>

            <g {...interactiveProps('webserial')}>
              <rect x="234" y="156" width="192" height="74" rx="8" fill="#FFFFFF" stroke="#1E40AF" strokeWidth={activeNode === 'webserial' ? 2.4 : 1.5} />
              <text x="248" y="180" fontSize="12" fontWeight="700" fill="#1E40AF">Web Serial API</text>
              <text x="248" y="198" fontSize="10.5" fill="#4B5563">{isFr ? 'Parser Regex + Lissage α=0,15' : 'Regex Parser + α=0.15 Filter'}</text>
              <text x="248" y="215" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#047857">Hot-Plug try/catch</text>
            </g>

            <g {...interactiveProps('display')}>
              <rect x="24" y="156" width="175" height="74" rx="8" fill="#FFFFFF" stroke={activeNode === 'display' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'display' ? 2.2 : 1.5} />
              <text x="38" y="180" fontSize="12" fontWeight="700" fill="#111315">{isFr ? 'Projection / Galerie' : 'Exhibition Display'}</text>
              <text x="38" y="198" fontSize="10.5" fill="#4B5563">Komaba · Kashiwa</text>
              <text x="38" y="215" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#1E40AF">VINCI 2026 Hangzhou</text>
            </g>

            <g {...interactiveProps('mcu')}>
              <rect x="483" y="156" width="192" height="74" rx="8" fill="#FFFFFF" stroke="#1E40AF" strokeWidth={activeNode === 'mcu' ? 2.4 : 1.5} />
              <text x="497" y="180" fontSize="12" fontWeight="700" fill="#111315">ATmega328P (Arduino)</text>
              <text x="497" y="198" fontSize="10.5" fill="#4B5563">{isFr ? 'ADC 10 bits + Anti-rebond' : '10-bit ADC + Debounce'}</text>
              <text x="497" y="215" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#1E40AF">UART Frame · USB</text>
            </g>

            <g {...interactiveProps('console')}>
              <rect x="705" y="156" width="192" height="74" rx="8" fill="#FFFFFF" stroke={activeNode === 'console' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'console' ? 2.2 : 1.5} />
              <text x="719" y="180" fontSize="12" fontWeight="700" fill="#111315">{isFr ? 'Pupitre PMMA (Onshape)' : 'PMMA Console (Onshape)'}</text>
              <text x="719" y="198" fontSize="10.5" fill="#4B5563">ALPS 50kΩ · Sanwa 30mm</text>
              <text x="719" y="215" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#4B5563">Kerf 0.20mm · Pedal</text>
            </g>

            <g {...interactiveProps('trackball')}>
              <rect x="483" y="54" width="414" height="74" rx="8" fill="#FFFFFF" stroke={activeNode === 'trackball' ? '#047857' : '#CBD5E1'} strokeWidth={activeNode === 'trackball' ? 2.2 : 1.5} />
              <text x="500" y="78" fontSize="12" fontWeight="700" fill="#111315">{isFr ? 'Trackball Optique Kensington (Canal USB HID Isolé)' : 'Kensington Optical Trackball (Isolated USB HID Channel)'}</text>
              <text x="500" y="98" fontSize="10.5" fill="#4B5563">{isFr ? 'Contrôle direct de l’orbite caméra sans latence de la boucle série' : 'Direct 3D camera orbit decoupled from serial telemetry latency'}</text>
              <text x="500" y="115" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#047857">{isFr ? 'Mode Hangzhou : Souris autonome sans clavier' : 'Hangzhou Mode: Standalone Mouse-Only Navigation'}</text>
            </g>
          </svg>
        )}

        {id === 'prospectia-solvia' && (
          <svg
            viewBox="0 0 920 220"
            className="h-auto w-full min-w-[680px]"
            role="img"
            aria-label={isFr ? "Architecture SaaS Prospect'iA / Solvia" : "Prospect'iA / Solvia SaaS architecture"}
          >
            <defs>
              <marker id="arrow-pr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
              </marker>
            </defs>

            <line x1="200" y1="110" x2="230" y2="110" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-pr)" />
            <line x1="444" y1="110" x2="474" y2="110" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-pr)" />
            <line x1="682" y1="110" x2="712" y2="110" stroke="#047857" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-pr)" />
            <circle r="4" fill="#38BDF8"><animateMotion dur="1.3s" repeatCount="indefinite" path="M 200 110 L 230 110" /></circle>
            <circle r="4" fill="#1D4ED8"><animateMotion dur="1.3s" begin="0.4s" repeatCount="indefinite" path="M 444 110 L 474 110" /></circle>
            <circle r="4" fill="#10B981"><animateMotion dur="1.3s" begin="0.8s" repeatCount="indefinite" path="M 682 110 L 712 110" /></circle>

            <g {...interactiveProps('source')}>
              <rect x="8" y="14" width="192" height="192" rx="10" fill="#FAF9F6" stroke={activeNode === 'source' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'source' ? 2.2 : 1.5} />
              <text x="24" y="42" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">01 · SOURCE & SYNC</text>
              <text x="24" y="68" fontSize="13" fontWeight="700" fill="#111315">Chrome Extension</text>
              <text x="24" y="86" fontSize="11" fill="#4B5563">Manifest V3</text>
              <rect x="24" y="106" width="160" height="82" rx="6" fill="#FFFFFF" stroke="#E2E5EA" />
              <text x="34" y="128" fontSize="10.5" fill="#111315">{isFr ? '• Veille LeBonCoin' : '• LeBonCoin Listing Feed'}</text>
              <text x="34" y="148" fontSize="10.5" fill="#111315">{isFr ? '• Sync session sécurisée' : '• Secure Session Sync'}</text>
              <text x="34" y="168" fontSize="10.5" fill="#047857">{isFr ? '• Moindre privilège MV3' : '• Least-Privilege Scopes'}</text>
            </g>

            <g {...interactiveProps('engine')}>
              <rect x="234" y="14" width="210" height="192" rx="10" fill="#EFF4FF" stroke={activeNode === 'engine' ? '#1D4ED8' : '#BFDBFE'} strokeWidth={activeNode === 'engine' ? 2.2 : 1.5} />
              <text x="250" y="42" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">02 · AI FILTER & ORCH.</text>
              <text x="250" y="68" fontSize="13" fontWeight="700" fill="#111315">{isFr ? 'Moteur Python / n8n' : 'Python / n8n Engine'}</text>
              <text x="250" y="86" fontSize="11" fill="#4B5563">{isFr ? 'Conformité & Campagnes' : 'Compliance & Campaigns'}</text>
              <rect x="250" y="106" width="178" height="82" rx="6" fill="#FFFFFF" stroke="#BFDBFE" />
              <text x="260" y="128" fontSize="10.5" fill="#111315">{isFr ? '• Exclut agences & refus' : '• Excludes Pro & Opt-outs'}</text>
              <text x="260" y="148" fontSize="10.5" fill="#111315">{isFr ? '• Ciblage zone / bien' : '• Geo & Property Filter'}</text>
              <text x="260" y="168" fontSize="10.5" fill="#1E40AF">{isFr ? '• Relances séquencées' : '• Timed Follow-Up Engine'}</text>
            </g>

            <g {...interactiveProps('llm')}>
              <rect x="478" y="14" width="204" height="192" rx="10" fill="#111315" stroke={activeNode === 'llm' ? '#38BDF8' : 'none'} strokeWidth={2} />
              <text x="494" y="42" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#93C5FD">03 · OUTREACH & LLM</text>
              <text x="494" y="68" fontSize="13" fontWeight="700" fill="#FAF9F6">{isFr ? 'Multicanal + Scoring' : 'Multi-Channel + LLM'}</text>
              <text x="494" y="86" fontSize="11" fill="#CBD5E1">API · Twilio · LLM</text>
              <rect x="494" y="106" width="172" height="82" rx="6" fill="#1E293B" />
              <text x="504" y="128" fontSize="10.5" fill="#FAF9F6">{isFr ? '• Messagerie LBC + SMS' : '• LBC Messaging + SMS'}</text>
              <text x="504" y="148" fontSize="10.5" fill="#FAF9F6">{isFr ? '• Analyse sémantique' : '• Semantic Reply Analysis'}</text>
              <text x="504" y="168" fontSize="10.5" fill="#34D399">{isFr ? '• Chaud / Tiède / Froid' : '• Hot / Warm / Cold Lead'}</text>
            </g>

            <g {...interactiveProps('crm')}>
              <rect x="716" y="14" width="196" height="192" rx="10" fill="#FAF9F6" stroke={activeNode === 'crm' ? '#047857' : '#CBD5E1'} strokeWidth={activeNode === 'crm' ? 2.2 : 1.5} />
              <text x="732" y="42" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#047857">04 · AGENT VALUE</text>
              <text x="732" y="68" fontSize="13" fontWeight="700" fill="#111315">{isFr ? 'CRM & Analytics SaaS' : 'SaaS CRM & KPIs'}</text>
              <text x="732" y="86" fontSize="11" fill="#4B5563">Stripe · IAD / BSK</text>
              <rect x="732" y="106" width="164" height="82" rx="6" fill="#FFFFFF" stroke="#E2E5EA" />
              <text x="742" y="128" fontSize="10.5" fill="#111315">{isFr ? '• Fiches biens & statuts' : '• Live Property Cards'}</text>
              <text x="742" y="148" fontSize="10.5" fill="#111315">{isFr ? '• Taux de réponse live' : '• Live Conversion KPIs'}</text>
              <text x="742" y="168" fontSize="10.5" fontWeight="700" fill="#047857">{isFr ? '• Mandats automatisés' : '• Automated Mandates'}</text>
            </g>
          </svg>
        )}

        {id === 'seap-graves-radar' && (
          <svg
            viewBox="0 0 920 210"
            className="h-auto w-full min-w-[680px]"
            role="img"
            aria-label={isFr ? 'Pipeline SDR PDOA SEAP-GRAVES' : 'SEAP-GRAVES PDOA SDR pipeline'}
          >
            <defs>
              <marker id="arrow-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
              </marker>
            </defs>

            <line x1="175" y1="105" x2="198" y2="105" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-gr)" />
            <line x1="367" y1="105" x2="390" y2="105" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-gr)" />
            <line x1="569" y1="105" x2="592" y2="105" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-gr)" />
            <line x1="742" y1="105" x2="764" y2="105" stroke="#047857" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-gr)" />
            <circle r="3.5" fill="#38BDF8"><animateMotion dur="1.1s" repeatCount="indefinite" path="M 175 105 L 198 105" /></circle>
            <circle r="3.5" fill="#1D4ED8"><animateMotion dur="1.1s" begin="0.25s" repeatCount="indefinite" path="M 367 105 L 390 105" /></circle>
            <circle r="3.5" fill="#38BDF8"><animateMotion dur="1.1s" begin="0.5s" repeatCount="indefinite" path="M 569 105 L 592 105" /></circle>
            <circle r="3.5" fill="#10B981"><animateMotion dur="1.1s" begin="0.75s" repeatCount="indefinite" path="M 742 105 L 764 105" /></circle>

            <g {...interactiveProps('rf')}>
              <rect x="10" y="24" width="165" height="162" rx="8" fill="#FAF9F6" stroke={activeNode === 'rf' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'rf' ? 2.2 : 1.5} />
              <text x="24" y="50" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">RF INPUT</text>
              <text x="24" y="74" fontSize="12.5" fontWeight="700" fill="#111315">GRAVES 143.05 MHz</text>
              <text x="24" y="96" fontSize="10.5" fill="#4B5563">{isFr ? 'Réseau 2–5 antennes' : '2–5 Antenna Array'}</text>
              <text x="24" y="116" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="#111315">d = 1.00–1.05 m</text>
              <text x="24" y="140" fontSize="10" fill="#4B5563">{isFr ? 'Échos orbitaux passifs' : 'Passive Orbital Echoes'}</text>
            </g>

            <g {...interactiveProps('sdr')}>
              <rect x="202" y="24" width="165" height="162" rx="8" fill="#EFF4FF" stroke={activeNode === 'sdr' ? '#1D4ED8' : '#BFDBFE'} strokeWidth={activeNode === 'sdr' ? 2.2 : 1.5} />
              <text x="216" y="50" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">COHERENT SDR</text>
              <text x="216" y="74" fontSize="12.5" fontWeight="700" fill="#111315">KrakenSDR / USRP</text>
              <text x="216" y="96" fontSize="10.5" fill="#4B5563">GNU Radio 3.10</text>
              <text x="216" y="116" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="#1E40AF">fs = 1 MS/s · 35 dB</text>
              <text x="216" y="140" fontSize="10" fill="#4B5563">np.complex64 I/Q</text>
            </g>

            <g {...interactiveProps('fft')}>
              <rect x="394" y="24" width="175" height="162" rx="8" fill="#111315" stroke={activeNode === 'fft' ? '#38BDF8' : 'none'} strokeWidth={2} />
              <text x="408" y="50" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#93C5FD">FFT PHASE DSP</text>
              <text x="408" y="74" fontSize="12.5" fontWeight="700" fill="#FAF9F6">Python / NumPy</text>
              <text x="408" y="96" fontSize="10.5" fill="#CBD5E1">Δφ = arg(X₁ · X₂*)</text>
              <text x="408" y="118" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="#34D399">{isFr ? 'Calib. -70,61° fixe' : 'Fixed -70.61° Cal.'}</text>
              <text x="408" y="142" fontSize="10" fill="#CBD5E1">{isFr ? 'Repliement [-π, +π]' : 'Modulo-2π Unwrap'}</text>
            </g>

            <g {...interactiveProps('pdoa')}>
              <rect x="596" y="24" width="146" height="162" rx="8" fill="#FAF9F6" stroke={activeNode === 'pdoa' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'pdoa' ? 2.2 : 1.5} />
              <text x="610" y="50" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">PDOA → AOA</text>
              <text x="610" y="74" fontSize="12.5" fontWeight="700" fill="#111315">Δt & Angle Θ</text>
              <text x="610" y="96" fontSize="10.5" fill="#4B5563">Δt = Δφ / (2π·fc)</text>
              <text x="610" y="116" fontSize="10.5" fill="#4B5563">Δd = c · Δt</text>
              <text x="610" y="138" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="#1E40AF">Θ = arcsin(Δd/d)</text>
            </g>

            <g {...interactiveProps('beam')}>
              <rect x="768" y="24" width="142" height="162" rx="8" fill="#ECFDF5" stroke={activeNode === 'beam' ? '#047857' : '#A7F3D0'} strokeWidth={activeNode === 'beam' ? 2.2 : 1.5} />
              <text x="782" y="50" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#047857">OUTPUT</text>
              <text x="782" y="74" fontSize="12.5" fontWeight="700" fill="#111315">Beamforming</text>
              <text x="782" y="96" fontSize="10.5" fill="#4B5563">{isFr ? 'Réalignement s₂' : 'Channel Re-phasing'}</text>
              <text x="782" y="116" fontSize="10.5" fill="#4B5563">{isFr ? 'Sommation s₁ + s₂' : 'Coherent Sum s₁+s₂'}</text>
              <text x="782" y="140" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#047857">{isFr ? 'Oscillo Virtuel' : 'Virtual Scope'}</text>
            </g>
          </svg>
        )}

        {id === 'jrc-module-joueur' && (
          <svg
            viewBox="0 0 920 245"
            className="h-auto w-full min-w-[680px]"
            role="img"
            aria-label={isFr ? 'Architecture matérielle et V&V Module Joueur JRC' : 'JRC Module Joueur hardware and V&V architecture'}
          >
            <defs>
              <marker id="arrow-jrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
              </marker>
            </defs>

            <line x1="205" y1="85" x2="232" y2="85" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-jrc)" />
            <line x1="486" y1="85" x2="458" y2="85" stroke="#1E40AF" strokeWidth="2.2" className="arch-flow" markerEnd="url(#arrow-jrc)" />
            <path d="M 454 62 Q 582 0 706 62" fill="none" stroke="#1E40AF" strokeWidth="1.8" className="arch-flow" markerEnd="url(#arrow-jrc)" />
            <circle r="3.5" fill="#38BDF8"><animateMotion dur="1.3s" repeatCount="indefinite" path="M 205 85 L 232 85" /></circle>
            <circle r="3.5" fill="#1D4ED8"><animateMotion dur="1.3s" repeatCount="indefinite" path="M 486 85 L 458 85" /></circle>
            <circle r="3.5" fill="#10B981"><animateMotion dur="2s" repeatCount="indefinite" path="M 454 62 Q 582 0 706 62" /></circle>

            <g {...interactiveProps('usb')}>
              <rect x="10" y="18" width="195" height="135" rx="8" fill="#FAF9F6" stroke={activeNode === 'usb' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'usb' ? 2.2 : 1.5} />
              <text x="24" y="42" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">01 · POWER & USB</text>
              <text x="24" y="65" fontSize="12.5" fontWeight="700" fill="#111315">USB-B + CY7C65213</text>
              <text x="24" y="86" fontSize="10.5" fill="#4B5563">5 V Bus · Max 82 mA</text>
              <text x="24" y="106" fontSize="10.5" fill="#4B5563">UART 115,200 8N1</text>
              <text x="24" y="126" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#047857">BAT54S DTR Reset</text>
            </g>

            <g {...interactiveProps('mcu')}>
              <rect x="236" y="18" width="218" height="135" rx="8" fill="#111315" stroke={activeNode === 'mcu' ? '#38BDF8' : 'none'} strokeWidth={2} />
              <text x="252" y="42" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#93C5FD">02 · CORE MCU (16 MHZ)</text>
              <text x="252" y="65" fontSize="12.5" fontWeight="700" fill="#FAF9F6">ATmega328P-AU</text>
              <text x="252" y="86" fontSize="10.5" fill="#CBD5E1">{isFr ? 'FSM Non-Bloquante (C++)' : 'Non-Blocking C++ FSM'}</text>
              <text x="252" y="106" fontSize="10.5" fill="#CBD5E1">{isFr ? 'Chrono 1 ms · Quartz ABM7' : '1 ms Chrono · ABM7 Xtal'}</text>
              <text x="252" y="126" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#34D399">18 / 23 Direct GPIOs</text>
            </g>

            <g {...interactiveProps('inputs')}>
              <rect x="486" y="18" width="200" height="135" rx="8" fill="#EFF4FF" stroke={activeNode === 'inputs' ? '#1D4ED8' : '#BFDBFE'} strokeWidth={activeNode === 'inputs' ? 2.2 : 1.5} />
              <text x="500" y="42" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">03 · INPUTS (5×)</text>
              <text x="500" y="65" fontSize="12.5" fontWeight="700" fill="#111315">{isFr ? 'Boutons Tactiles' : 'Tactile Inputs'}</text>
              <text x="500" y="86" fontSize="10.5" fill="#4B5563">4× MCDTS6-1R (Stem)</text>
              <text x="500" y="106" fontSize="10.5" fill="#4B5563">1× MC32882 (Flush Rst)</text>
              <text x="500" y="126" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#1E40AF">INPUT_PULLUP + Debounce</text>
            </g>

            <g {...interactiveProps('actuators')}>
              <rect x="710" y="18" width="200" height="135" rx="8" fill="#FAF9F6" stroke={activeNode === 'actuators' ? '#1D4ED8' : '#CBD5E1'} strokeWidth={activeNode === 'actuators' ? 2.2 : 1.5} />
              <text x="724" y="42" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">04 · ACTUATORS</text>
              <text x="724" y="65" fontSize="12.5" fontWeight="700" fill="#111315">{isFr ? 'LEDs RGB & Buzzer' : 'RGB LEDs & Buzzer'}</text>
              <text x="724" y="86" fontSize="10.5" fill="#4B5563">4× ASMB RGB + 1× Status</text>
              <text x="724" y="106" fontSize="10.5" fill="#4B5563">PKMCS0909 Piezo (PWM)</text>
              <text x="724" y="126" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#047857">880 Hz Hit / 110 Hz Err</text>
            </g>

            <g {...interactiveProps('vv')}>
              <rect x="10" y="174" width="900" height="54" rx="8" fill="#ECFDF5" stroke={activeNode === 'vv' ? '#047857' : '#A7F3D0'} strokeWidth={activeNode === 'vv' ? 2.2 : 1.5} />
              <text x="26" y="197" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#047857">
                {isFr ? 'DÉRISQUAGE V&V AVANT GRAVURE (SIM01–SIM03) :' : 'PRE-FABRICATION V&V DE-RISKING (SIM01–SIM03):'}
              </text>
              <text x="26" y="216" fontSize="11" fill="#111315">
                {isFr
                  ? '496 461 911 cycles AVR simulés · 21/21 tests PASS · Latence 783,8 µs · Précision ±1 ms · 0 % BER UART à +2,12 % · Rejet 10 trames corrompues'
                  : '496,461,911 simulated AVR cycles · 21/21 PASS · 783.8 µs mean latency · ±1 ms chrono · 0% UART BER at +2.12% · 10 fuzz frames rejected'}
              </text>
            </g>
          </svg>
        )}
      </div>

      {/* Live Interactive Inspector Readout */}
      <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-hairline bg-paper px-3.5 py-2.5 text-xs text-muted">
        <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt-700">
          {activeNode === 'default' ? (isFr ? 'INFO' : 'TIP') : isFr ? 'INSPECTEUR' : 'INSPECTOR'}
        </span>
        <span className="leading-relaxed text-ink/90">{isFr ? currentDetail.fr : currentDetail.en}</span>
      </div>
    </div>
  );
};
