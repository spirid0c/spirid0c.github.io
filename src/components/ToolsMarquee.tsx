import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ToolBadge {
  name: string;
  category: { en: string; fr: string };
  color: string;
  icon: React.ReactNode;
}

const TOOLS: ToolBadge[] = [
  {
    name: 'Python',
    category: { en: 'DSP · AI · SCPI', fr: 'DSP · IA · SCPI' },
    color: '#3776AB',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path d="M12 2c-3.3 0-3.1 1.4-3.1 1.4v1.5h3.2v.5H7.6S5.5 5.1 5.5 8.5s1.8 3.3 1.8 3.3h1.1v-1.6s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V3.8S15.3 2 12 2zm-1.7 1.1a.6.6 0 110 1.2.6.6 0 010-1.2z" fill="#3776AB" />
        <path d="M12 22c3.3 0 3.1-1.4 3.1-1.4v-1.5h-3.2v-.5h4.5s2.1.3 2.1-3.1-1.8-3.3-1.8-3.3h-1.1v1.6s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v2.9S8.7 22 12 22zm1.7-1.1a.6.6 0 110-1.2.6.6 0 010 1.2z" fill="#EAB308" />
      </svg>
    ),
  },
  {
    name: 'KiCad',
    category: { en: '2-Layer SMD PCB', fr: 'PCB CMS 2 Couches' },
    color: '#314CB0',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#314CB0" />
        <path d="M6.5 7v10M6.5 12l4.5-5M9 10l2.8 7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16.5" cy="8" r="1.4" fill="#F97316" />
        <path d="M16.5 11.2V17" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Three.js',
    category: { en: 'WebGL 3D · 60 FPS', fr: 'WebGL 3D · 60 FPS' },
    color: '#111315',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#111315" strokeWidth="1.6" strokeLinejoin="round">
        <polygon points="12,3 21,19 3,19" />
        <polygon points="12,9 16.5,17 7.5,17" stroke="#1D4ED8" />
        <line x1="12" y1="3" x2="12" y2="9" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    category: { en: 'Web & Extensions', fr: 'Web & Extensions' },
    color: '#3178C6',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
        <text x="12" y="16.5" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="800" fontFamily="monospace">TS</text>
      </svg>
    ),
  },
  {
    name: 'React',
    category: { en: 'UI & SaaS', fr: 'UI & SaaS' },
    color: '#0EA5E9',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#0EA5E9" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2" fill="#0EA5E9" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'C / C++',
    category: { en: 'Embedded FSM', fr: 'Embarqué FSM' },
    color: '#00599C',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
        <text x="12" y="15.5" textAnchor="middle" fill="#FFF" fontSize="8.5" fontWeight="800" fontFamily="monospace">C++</text>
      </svg>
    ),
  },
  {
    name: 'STM32',
    category: { en: 'CubeMX · LoRa', fr: 'CubeMX · LoRa' },
    color: '#03234B',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect x="6" y="6" width="12" height="12" rx="2" fill="#03234B" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
        <text x="12" y="14.5" textAnchor="middle" fill="#FFF" fontSize="6.5" fontWeight="700" fontFamily="monospace">ST</text>
      </svg>
    ),
  },
  {
    name: 'ATmega328P',
    category: { en: 'AVR · Arduino', fr: 'AVR · Arduino' },
    color: '#00979D',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#00979D" strokeWidth="2.1">
        <circle cx="8" cy="12" r="4.2" />
        <circle cx="16" cy="12" r="4.2" />
        <path d="M6.5 12h3M16 10.5v3M14.5 12h3" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'GNU Radio',
    category: { en: 'SDR · 143/433 MHz', fr: 'SDR · 143/433 MHz' },
    color: '#EA580C',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round">
        <path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0" />
      </svg>
    ),
  },
  {
    name: 'Onshape CAD',
    category: { en: '3D · Laser · FDM', fr: '3D · Laser · FDM' },
    color: '#16A34A',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" strokeLinejoin="round">
        <polygon points="12,3 20,7.5 12,12 4,7.5" fill="#16A34A" />
        <polygon points="4,7.5 12,12 12,21 4,16.5" fill="#1D4ED8" />
        <polygon points="20,7.5 12,12 12,21 20,16.5" fill="#0EA5E9" />
      </svg>
    ),
  },
  {
    name: 'KrakenSDR',
    category: { en: '5-Ch PDOA Array', fr: 'Réseau PDOA 5 Voies' },
    color: '#0D9488',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#0D9488" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="2.2" fill="#0D9488" />
        <path d="M12 3v5M4.5 8l4 2.5M19.5 8l-4 2.5M6.5 19l3.2-4.2M17.5 19l-3.2-4.2" />
      </svg>
    ),
  },
  {
    name: 'HackRF One',
    category: { en: 'RF Security Bench', fr: 'Banc Sécurité RF' },
    color: '#DC2626',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect x="3" y="6" width="18" height="12" rx="2.5" fill="#181C22" />
        <path d="M6 12c1.5-3.5 3-3.5 4.5 0s3 3.5 4.5 0 2-2.5 3 0" stroke="#F8FAFC" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="20.5" cy="9.5" r="1.4" fill="#DC2626" />
        <circle cx="20.5" cy="14.5" r="1.4" fill="#DC2626" />
      </svg>
    ),
  },
  {
    name: 'PyTorch',
    category: { en: 'Deep Learning', fr: 'Deep Learning' },
    color: '#EE4C2C',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path d="M16.5 7.5a6.5 6.5 0 11-9.2 0L12 2.8" stroke="#EE4C2C" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="15" cy="6" r="1.3" fill="#EE4C2C" />
      </svg>
    ),
  },
  {
    name: 'RoboDK',
    category: { en: '6-Axis Kinematics', fr: 'Cinématique 6 Axes' },
    color: '#2563EB',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 19h14M8 19l3-7 5-5 3 2" />
        <circle cx="11" cy="12" r="1.5" fill="#2563EB" />
        <circle cx="16" cy="7" r="1.5" fill="#2563EB" />
      </svg>
    ),
  },
  {
    name: 'MATLAB / VNA',
    category: { en: 'S11/S21 · Smith', fr: 'S11/S21 · Smith' },
    color: '#D97706',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path d="M3 16l5-4 4-8 9 11-7 4-4-3-7 0z" fill="#D97706" fillOpacity="0.22" stroke="#D97706" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Vercel & Git',
    category: { en: 'CI/CD · Production', fr: 'CI/CD · Production' },
    color: '#111315',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <polygon points="12,4 21,19 3,19" fill="#111315" />
      </svg>
    ),
  },
];

export const ToolsMarquee: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="mt-10 rounded-xl border border-hairline bg-surface/80 py-4">
      <div className="flex items-center justify-between px-5 pb-3">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted">
          {lang === 'en'
            ? 'Daily Hardware, RF & Software Stack'
            : 'Environnement Matériel, RF & Logiciel'}
        </span>
        <span className="font-mono text-[10px] text-muted">
          {TOOLS.length} {lang === 'en' ? 'tools' : 'outils'}
        </span>
      </div>

      <div className="logo-marquee-viewport py-1">
        <div className="tools-marquee-track">
          {[0, 1].map((pass) => (
            <div
              key={pass}
              aria-hidden={pass === 1}
              className="flex shrink-0 items-center gap-3 pr-3"
            >
              {TOOLS.map((tool) => (
                <div
                  key={`${pass}-${tool.name}`}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-lg border border-hairline bg-paper px-3.5 py-2 transition-colors hover:border-cobalt-600/50"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-surface ring-1 ring-hairline/80">
                    {tool.icon}
                  </span>
                  <div className="leading-tight">
                    <div className="font-display text-xs font-bold text-ink">{tool.name}</div>
                    <div className="font-mono text-[9.5px] text-muted">{t(tool.category)}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
