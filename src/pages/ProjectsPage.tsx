import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES } from '../data/projects';
import type { ShowroomCarouselItem } from '../components/Showroom3DCarousel';
import type { DoorPortalSpec } from '../components/ShowroomDoorsHall';
import type { BilingualText, Model3dId } from '../types';

const ShowroomDoorsHall = lazy(() => import('../components/ShowroomDoorsHall'));
const Showroom3DCarousel = lazy(() => import('../components/Showroom3DCarousel'));

type ShowroomPoleId = 'research-elec' | 'rf-telecom' | 'robotics' | 'personal';

interface ShowroomPole {
  id: ShowroomPoleId;
  rank: string;
  label: BilingualText;
  shortLabel: BilingualText;
  coverModel: Model3dId;
  accentHex: string;
  projectSlugs: string[];
}

const SHOWROOM_POLES: ShowroomPole[] = [
  {
    id: 'research-elec',
    rank: '01',
    label: { en: 'Research & Elec', fr: 'Recherche & Élec' },
    shortLabel: { en: 'Research & Elec', fr: 'Recherche & Élec' },
    coverModel: 'moisture',
    accentHex: '#1d4ed8',
    projectSlugs: ['moisture-commons', 'jrc-module-joueur'],
  },
  {
    id: 'rf-telecom',
    rank: '02',
    label: { en: 'RF & Telecom', fr: 'RF & Télécoms' },
    shortLabel: { en: 'RF & Telecom', fr: 'RF & Télécoms' },
    coverModel: 'graves',
    accentHex: '#2563eb',
    projectSlugs: ['seap-graves-radar', 'hb9cv-144mhz-antenna', 'hackrf-433mhz-bench'],
  },
  {
    id: 'robotics',
    rank: '03',
    label: { en: 'Robotics', fr: 'Robotique' },
    shortLabel: { en: 'Robotics', fr: 'Robotique' },
    coverModel: 'hand',
    accentHex: '#0284c7',
    projectSlugs: ['autonomous-robotics', 'robotic-hand-5dof'],
  },
  {
    id: 'personal',
    rank: '04',
    label: { en: 'Personal Ventures', fr: 'Projets Perso' },
    shortLabel: { en: 'Personal', fr: 'Projets Perso' },
    coverModel: 'prospectia',
    accentHex: '#1e40af',
    projectSlugs: ['prospectia-solvia', 'hl-web-design'],
  },
];

const SHOWROOM_SHORT_LABELS: Record<string, string> = {
  'moisture-commons': 'Moisture',
  'prospectia-solvia': "Prospect'iA",
  'seap-graves-radar': 'GRAVES',
  'jrc-module-joueur': 'JRC PCB',
  'hb9cv-144mhz-antenna': 'HB9CV',
  'hackrf-433mhz-bench': 'HackRF',
  'autonomous-robotics': 'Mini-Sumo',
  'robotic-hand-5dof': 'Hand 5-DOF',
  'hl-web-design': 'H&L Web',
};

const SHOWROOM_PILL_TITLES: Record<string, BilingualText> = {
  'moisture-commons': { en: 'Moisture Commons', fr: 'Moisture Commons' },
  'prospectia-solvia': { en: "Prospect'iA / Solvia", fr: "Prospect'iA / Solvia" },
  'seap-graves-radar': { en: 'SEAP-GRAVES Radar', fr: 'Radar Passif GRAVES' },
  'jrc-module-joueur': { en: 'JRC Player Module', fr: 'Module Joueur JRC' },
  'hb9cv-144mhz-antenna': { en: '144 MHz HB9CV Antenna', fr: 'Antenne HB9CV 144 MHz' },
  'hackrf-433mhz-bench': { en: '433 MHz HackRF Bench', fr: 'Banc HackRF 433 MHz' },
  'autonomous-robotics': { en: 'Autonomous Robotics', fr: 'Robotique Autonome' },
  'robotic-hand-5dof': { en: '5-DOF Robotic Hand', fr: 'Main Robotisée 5 DOF' },
  'hl-web-design': { en: 'H&L Web Design', fr: 'H&L Web Design' },
};

// Stable Level-1 Portal Specs (4 balanced architectural doors)
const DOOR_PORTAL_SPECS: DoorPortalSpec[] = SHOWROOM_POLES.map((pole) => ({
  id: pole.id,
  rank: pole.rank,
  label: pole.label,
  projectCount: pole.projectSlugs.length,
  projectTitles: pole.projectSlugs.map(
    (slug) =>
      SHOWROOM_PILL_TITLES[slug] ?? {
        en: SHOWROOM_SHORT_LABELS[slug] ?? slug,
        fr: SHOWROOM_SHORT_LABELS[slug] ?? slug,
      }
  ),
  coverModel: pole.coverModel,
  accentHex: pole.accentHex,
}));

function buildPoleItems(slugs: string[]): ShowroomCarouselItem[] {
  return slugs
    .map((slug, idx) => {
      const p = CASE_STUDIES.find((c) => c.slug === slug);
      if (!p || !p.model3d) return null;
      return {
        slug: p.slug,
        rank: `0${idx + 1}`,
        model3d: p.model3d,
        shortLabel: SHOWROOM_SHORT_LABELS[p.slug] ?? p.shortTitle.en.split('(')[0].trim(),
      };
    })
    .filter((x): x is ShowroomCarouselItem => x !== null);
}

// Prebuilt stable Level-2 items per pole so WebGL never re-initializes on tab switches
const POLE_ITEMS_MAP: Record<ShowroomPoleId, ShowroomCarouselItem[]> = {
  'research-elec': buildPoleItems(SHOWROOM_POLES[0].projectSlugs),
  'rf-telecom': buildPoleItems(SHOWROOM_POLES[1].projectSlugs),
  robotics: buildPoleItems(SHOWROOM_POLES[2].projectSlugs),
  personal: buildPoleItems(SHOWROOM_POLES[3].projectSlugs),
};

function isPoleId(value: string | null): value is ShowroomPoleId {
  return (
    value === 'research-elec' ||
    value === 'rf-telecom' ||
    value === 'robotics' ||
    value === 'personal'
  );
}

export const ProjectsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const isFr = lang === 'fr';
  const [searchParams, setSearchParams] = useSearchParams();

  const poleParam = searchParams.get('pole');
  const activePoleId: ShowroomPoleId | null = isPoleId(poleParam) ? poleParam : null;
  const activePole = useMemo(
    () => (activePoleId ? SHOWROOM_POLES.find((p) => p.id === activePoleId) ?? null : null),
    [activePoleId]
  );

  const [projectIdx, setProjectIdx] = useState(0);
  const [exitingPoleId, setExitingPoleId] = useState<ShowroomPoleId | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Reset sub-showroom index when entering a room
  useEffect(() => {
    setProjectIdx(0);
  }, [activePoleId]);

  const currentItems = activePoleId ? POLE_ITEMS_MAP[activePoleId] : [];

  const handleSelectProject = (nextIdx: number) => {
    if (!activePoleId || currentItems.length === 0) return;
    const len = currentItems.length;
    const normalized = ((nextIdx % len) + len) % len;
    setProjectIdx(normalized);
    tabRefs.current[normalized]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  };

  const handleEnterPortal = (portalId: string) => {
    if (!isPoleId(portalId)) return;
    setExitingPoleId(null);
    setProjectIdx(0);
    setSearchParams({ pole: portalId });
  };

  const exitToGallery = () => {
    if (activePoleId) {
      setExitingPoleId(activePoleId);
    }
    setSearchParams({});
  };

  // Level 2 keyboard navigation: Left/Right rotates room; Escape returns to the 4 doors
  useEffect(() => {
    if (!activePoleId) return;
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
      const len = POLE_ITEMS_MAP[activePoleId].length;
      if (e.key === 'ArrowRight') {
        setProjectIdx((prev) => (prev + 1) % len);
      } else if (e.key === 'ArrowLeft') {
        setProjectIdx((prev) => (prev - 1 + len) % len);
      } else if (e.key === 'Escape') {
        setExitingPoleId(activePoleId);
        setSearchParams({});
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePoleId, setSearchParams]);

  const focusedItem = activePoleId ? currentItems[projectIdx] ?? currentItems[0] : null;
  const focusedProject =
    activePoleId && focusedItem
      ? CASE_STUDIES.find((p) => p.slug === focusedItem.slug) ?? CASE_STUDIES[0]
      : null;

  const focusedProjectTitle = focusedProject
    ? SHOWROOM_PILL_TITLES[focusedProject.slug]
      ? t(SHOWROOM_PILL_TITLES[focusedProject.slug])
      : t(focusedProject.shortTitle)
    : '';

  return (
    <section
      aria-label={
        isFr
          ? 'Galerie 3D interactive des projets'
          : 'Interactive 3D Projects Gallery'
      }
      className={`relative h-[calc(100vh-4rem)] min-h-[560px] w-full overflow-hidden border-b border-hairline ${
        activePole ? 'bg-[#060910]' : 'bg-[#B2B7BF]'
      }`}
    >
      {activePole && focusedItem && focusedProject ? (
        <>
          {/* Level 2: Dedicated Category 3D Showroom */}
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-[#060910] font-mono text-xs text-sky-300/80">
                {isFr ? 'Ouverture du showroom 3D…' : 'Opening 3D Showroom…'}
              </div>
            }
          >
            <Showroom3DCarousel
              key={activePole.id}
              items={currentItems}
              activeIndex={projectIdx}
              onSelectIndex={handleSelectProject}
              roomTheme={activePole.id}
              showTelemetry={false}
              showHint={false}
            />
          </Suspense>

          {/* Top-Left Return Pill to the 4 Architectural Doors */}
          <div className="pointer-events-auto absolute left-3 top-4 z-30 sm:left-4">
            <button
              type="button"
              onClick={exitToGallery}
              className="inline-flex h-9 items-center gap-2 rounded-xl bg-ink/75 px-3 font-mono text-[11px] text-slate-300 shadow-lg backdrop-blur-md ring-1 ring-white/15 transition-colors hover:bg-ink/90 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <span className="font-semibold text-sky-300">
                {isFr ? 'Galerie' : 'Gallery'}
              </span>
              <span className="hidden text-white/25 lg:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden font-display text-xs font-semibold text-white lg:inline">
                {t(activePole.shortLabel)}
              </span>
            </button>
          </div>

          {/* Top-Center Floating Selector Pill (2 or 3 Projects in the Room) */}
          <div className="pointer-events-none absolute inset-x-3 top-16 z-30 flex justify-center sm:inset-x-6 md:top-4">
            <div
              role="tablist"
              aria-label={isFr ? 'Projets de la salle' : 'Room Projects'}
              className="no-scrollbar pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-ink/75 p-1 shadow-xl backdrop-blur-md ring-1 ring-white/15"
            >
              {currentItems.map((item, idx) => {
                const isActive = idx === projectIdx;
                return (
                  <button
                    key={item.slug}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectProject(idx)}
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

          {/* Bottom-Center Compact Floating Pill */}
          <div className="pointer-events-none absolute inset-x-4 bottom-6 z-30 flex justify-center">
            <div className="pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-full bg-ink/80 py-1.5 pl-4 pr-1.5 shadow-2xl backdrop-blur-xl ring-1 ring-white/15">
              <Link
                to={`/projects/${focusedProject.slug}`}
                className="flex min-w-0 items-center gap-2 transition-colors hover:text-sky-300"
              >
                <span className="shrink-0 font-mono text-xs font-semibold text-sky-300 tabular-nums">
                  {focusedItem.rank}
                </span>
                <span className="shrink-0 text-white/25" aria-hidden="true">
                  ·
                </span>
                <h1 className="truncate font-display text-sm font-bold tracking-tight text-white sm:text-base">
                  {focusedProjectTitle}
                </h1>
              </Link>

              <span className="h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />

              <Link
                to={`/projects/${focusedProject.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper/95 px-3.5 py-1.5 font-mono text-xs font-semibold text-ink shadow-sm transition-all hover:bg-white hover:text-cobalt-700 active:scale-[0.98]"
              >
                <span>{isFr ? 'Ouvrir' : 'Open'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Level 1: 3D Architectural Light Gallery Hall with 4 Balanced Doors */}
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-[#F4F3EE] font-mono text-xs text-cobalt-700">
                {isFr ? 'Chargement de la galerie 3D…' : 'Loading 3D Gallery…'}
              </div>
            }
          >
            <ShowroomDoorsHall
              portals={DOOR_PORTAL_SPECS}
              lang={lang}
              onEnterPortal={handleEnterPortal}
              exitingFromPortalId={exitingPoleId}
              onExitComplete={() => setExitingPoleId(null)}
            />
          </Suspense>

          {/* Whisper-clean top architectural eyebrow harmonized with gallery */}
          <div className="pointer-events-none absolute inset-x-4 top-5 z-30 flex justify-center">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-paper/85 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.2em] text-ink uppercase shadow-sm backdrop-blur-md ring-1 ring-hairline">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt-700" aria-hidden="true" />
              <span>
                {isFr ? 'Showroom · 4 salles' : 'Showroom · 4 Galleries'}
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
