import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES } from '../data/projects';
import type { ShowroomCarouselItem } from '../components/Showroom3DCarousel';
import type { BilingualText, Model3dId } from '../types';

const Showroom3DCarousel = lazy(() => import('../components/Showroom3DCarousel'));

const SHOWROOM_SHORT_LABELS: Record<string, string> = {
  'moisture-commons': 'Moisture',
  'prospectia-solvia': "Prospect'iA",
  'seap-graves-radar': 'GRAVES',
  'jrc-module-joueur': 'JRC PCB',
  'hb9cv-144mhz-antenna': 'HB9CV',
  'hackrf-433mhz-bench': 'HackRF',
  'autonomous-robotics': 'Mini-Sumo',
};

const SHOWROOM_PILL_TITLES: Record<string, BilingualText> = {
  'moisture-commons': { en: 'Moisture Commons', fr: 'Moisture Commons' },
  'prospectia-solvia': { en: "Prospect'iA / Solvia", fr: "Prospect'iA / Solvia" },
  'seap-graves-radar': { en: 'SEAP-GRAVES Radar', fr: 'Radar Passif GRAVES' },
  'jrc-module-joueur': { en: 'JRC Player Module', fr: 'Module Joueur JRC' },
  'hb9cv-144mhz-antenna': { en: '144 MHz HB9CV Antenna', fr: 'Antenne HB9CV 144 MHz' },
  'hackrf-433mhz-bench': { en: '433 MHz HackRF Bench', fr: 'Banc HackRF 433 MHz' },
  'autonomous-robotics': { en: 'Autonomous Robotics', fr: 'Robotique Autonome' },
};

// Module-level stable list so the unified 3D circular Showroom mounts once and
// rotates smoothly between all 7 hardware twins without re-initializing WebGL.
const SHOWROOM_ITEMS: ShowroomCarouselItem[] = CASE_STUDIES.filter(
  (p): p is typeof p & { model3d: Model3dId } => Boolean(p.model3d)
).map((p) => ({
  slug: p.slug,
  rank: p.rank,
  model3d: p.model3d,
  shortLabel: SHOWROOM_SHORT_LABELS[p.slug] ?? p.shortTitle.en.split('(')[0].trim(),
}));

export const ProjectsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const isFr = lang === 'fr';
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSlug = SHOWROOM_ITEMS[activeIdx]?.slug ?? CASE_STUDIES[0].slug;
  const activeProject =
    CASE_STUDIES.find((p) => p.slug === activeSlug) ?? CASE_STUDIES[0];

  const pillTitle = SHOWROOM_PILL_TITLES[activeProject.slug]
    ? t(SHOWROOM_PILL_TITLES[activeProject.slug])
    : t(activeProject.shortTitle);

  const handleSelectIndex = (nextIdx: number) => {
    const normalized =
      ((nextIdx % SHOWROOM_ITEMS.length) + SHOWROOM_ITEMS.length) % SHOWROOM_ITEMS.length;
    setActiveIdx(normalized);
    tabRefs.current[normalized]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  };

  // Support left/right keyboard navigation through the circular Showroom
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev + 1) % SHOWROOM_ITEMS.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev - 1 + SHOWROOM_ITEMS.length) % SHOWROOM_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      aria-label={
        isFr
          ? 'Showroom 3D interactif des projets'
          : 'Interactive 3D Projects Showroom'
      }
      className="relative h-[calc(100vh-4rem)] min-h-[560px] w-full overflow-hidden border-b border-hairline bg-[#060910]"
    >
      {/* Full-Screen Edge-to-Edge 3D Circular Automotive Showroom */}
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-[#060910] font-mono text-xs text-sky-300/80">
            {isFr ? 'Chargement du showroom 3D…' : 'Loading 3D Showroom…'}
          </div>
        }
      >
        <Showroom3DCarousel
          items={SHOWROOM_ITEMS}
          activeIndex={activeIdx}
          onSelectIndex={handleSelectIndex}
          showTelemetry={false}
          showHint={false}
        />
      </Suspense>

      {/* Top-Center Floating 01 -> 07 Glass Selector Pill */}
      <div className="pointer-events-none absolute inset-x-3 top-4 z-30 flex justify-center sm:inset-x-6">
        <div
          role="tablist"
          aria-label={isFr ? 'Sélecteur du showroom 3D' : '3D Showroom Selector'}
          className="no-scrollbar pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-ink/75 p-1 shadow-xl backdrop-blur-md ring-1 ring-white/15"
        >
          {SHOWROOM_ITEMS.map((item, idx) => {
            const isActive = idx === activeIdx;

            return (
              <button
                key={item.slug}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectIndex(idx)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 ${
                  isActive
                    ? 'bg-cobalt-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold ${
                    isActive ? 'text-sky-200' : 'text-sky-400/75'
                  }`}
                >
                  {item.rank}
                </span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom-Center Compact Floating Project Name Pill */}
      <div className="pointer-events-none absolute inset-x-4 bottom-6 z-30 flex justify-center">
        <div className="pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-full bg-ink/80 py-1.5 pl-4 pr-1.5 shadow-2xl backdrop-blur-xl ring-1 ring-white/15">
          <Link
            to={`/projects/${activeProject.slug}`}
            className="flex min-w-0 items-center gap-2 transition-colors hover:text-sky-300"
          >
            <span className="shrink-0 font-mono text-xs font-semibold text-sky-300 tabular-nums">
              {activeProject.rank}
            </span>
            <span className="shrink-0 text-white/25" aria-hidden="true">
              ·
            </span>
            <h1 className="truncate font-display text-sm font-bold tracking-tight text-white sm:text-base">
              {pillTitle}
            </h1>
          </Link>

          <span className="h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />

          <Link
            to={`/projects/${activeProject.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper/95 px-3.5 py-1.5 font-mono text-xs font-semibold text-ink shadow-sm transition-all hover:bg-white hover:text-cobalt-700 active:scale-[0.98]"
          >
            <span>{isFr ? 'Ouvrir' : 'Open'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
