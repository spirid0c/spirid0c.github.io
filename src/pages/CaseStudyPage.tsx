import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ChevronDown,
  Cpu,
  FileText,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES, getCaseStudyBySlug } from '../data/projects';
import { PROJECT_COMPONENTS } from '../data/projectComponents';
import { UI_COPY } from '../data/siteContent';
import { ArchitectureDiagram } from '../components/ArchitectureDiagrams';
import { Lightbox, type LightboxImage } from '../components/Lightbox';
import { OrgLogoList } from '../components/OrgLogoList';
import { RfRadarSim } from '../components/RfRadarSim';
import { Reveal } from '../components/Reveal';

const HardwareModel3D = lazy(() => import('../components/HardwareModel3D'));

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const isFr = lang === 'fr';

  const project = slug ? getCaseStudyBySlug(slug) : undefined;
  const hotspots = useMemo(
    () => (project?.model3d ? PROJECT_COMPONENTS[project.model3d] ?? [] : []),
    [project]
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [heroMode, setHeroMode] = useState<'3d' | 'photo'>('3d');
  const [showHotspots, setShowHotspots] = useState<boolean>(true);
  // Start closed so the 3D scene is 100% unobstructed on load; opens on arrow-number click or "Composants" button!
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);

  useEffect(() => {
    setHeroMode('3d');
    setShowHotspots(true);
    setDrawerOpen(false);
    setSelectedHotspotId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const handleSelectHotspot = (id: string | null) => {
    setSelectedHotspotId(id);
    if (id !== null) {
      setDrawerOpen(true);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  const lightboxImages: LightboxImage[] = useMemo(() => {
    if (!project) return [];
    const list: LightboxImage[] = [];
    const seen = new Set<string>();
    const addImg = (src: string, alt: string, caption: string) => {
      if (seen.has(src)) return;
      seen.add(src);
      list.push({ src, alt, caption });
    };
    addImg(project.coverImage, t(project.coverAlt), t(project.title));
    project.gallery
      .filter((item) => item.type === 'image')
      .forEach((item) => addImg(item.src, t(item.alt), t(item.caption)));
    hotspots.forEach((hs) => addImg(hs.image, t(hs.name), t(hs.imageCaption)));
    return list;
  }, [project, hotspots, t]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIdx = CASE_STUDIES.findIndex((p) => p.slug === project.slug);
  const prevProject = CASE_STUDIES[(currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextProject = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  const openImageInLightbox = (src: string) => {
    const idx = lightboxImages.findIndex((img) => img.src === src);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const scrollToStory = () => {
    document.getElementById('project-story')?.scrollIntoView({ behavior: 'smooth' });
  };

  const isDiagramHero =
    project.slug === 'jrc-module-joueur' ||
    project.slug === 'seap-graves-radar' ||
    project.slug === 'hackrf-433mhz-bench';

  const jumpLinks = [
    { id: 'sec-01', label: t(UI_COPY.caseStudy.sec01) },
    { id: 'sec-02', label: t(UI_COPY.caseStudy.sec02) },
    { id: 'sec-03', label: t(UI_COPY.caseStudy.sec03) },
    { id: 'sec-04', label: t(UI_COPY.caseStudy.sec04) },
  ];

  const getSectionMedia = (sec: '01' | '02' | '03' | '04') =>
    project.gallery.filter((m) => (m.storySection ?? '04') === sec);

  const renderStoryMedia = (sec: '01' | '02' | '03' | '04') => {
    const items = getSectionMedia(sec);
    if (items.length === 0) return null;

    return (
      <Reveal>
        <div
          className={`mt-8 grid grid-cols-1 gap-5 ${
            items.length >= 2 ? 'sm:grid-cols-2' : ''
          }`}
        >
          {items.map((media, idx) => {
            const spanFull =
              items.length === 1 ||
              media.aspect === 'wide' ||
              (items.length === 3 && idx === 0);

            return (
              <figure
                key={`${sec}-${media.src}`}
                className={`overflow-hidden rounded-xl border border-hairline bg-surface shadow-sm ${
                  spanFull && items.length >= 2 ? 'sm:col-span-2' : ''
                }`}
              >
                {media.type === 'image' ? (
                  <button
                    type="button"
                    onClick={() => openImageInLightbox(media.src)}
                    className="group relative block w-full overflow-hidden bg-paper text-left"
                  >
                    <img
                      src={media.src}
                      alt={t(media.alt)}
                      loading="lazy"
                      className={`w-full bg-subtle/25 transition-transform duration-500 group-hover:scale-[1.015] ${
                        media.src.includes('schematic') ||
                        media.src.includes('tolerance') ||
                        media.src.includes('iq-analysis') ||
                        media.src.includes('mmana') ||
                        media.src.includes('smith') ||
                        media.src.includes('waveform') ||
                        media.src.includes('signal-burst')
                          ? 'max-h-[420px] object-contain p-3'
                          : spanFull
                            ? 'max-h-[440px] object-cover'
                            : 'h-64 object-cover'
                      }`}
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-ink/80 px-2 py-1 font-mono text-[10px] text-paper opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>{t(UI_COPY.caseStudy.clickToExpand)}</span>
                    </span>
                  </button>
                ) : (
                  <div className="bg-ink">
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      className="max-h-[400px] w-full object-contain"
                    >
                      <source src={media.src} type="video/mp4" />
                    </video>
                  </div>
                )}
                <figcaption className="border-t border-hairline px-4 py-3 text-xs leading-relaxed text-muted">
                  {t(media.caption)}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Reveal>
    );
  };

  const scrollButtonSlot = (
    <button
      type="button"
      onClick={scrollToStory}
      className="inline-flex items-center gap-2 rounded-lg bg-paper/95 px-3.5 py-2 font-mono text-[11px] font-semibold text-ink shadow-lg backdrop-blur-md ring-1 ring-white/25 transition-all hover:bg-white hover:text-cobalt-700 active:scale-95"
    >
      <ArrowDown className="h-3.5 w-3.5 animate-bounce text-cobalt-700" aria-hidden="true" />
      <span>{isFr ? 'Lire l’histoire & photos' : 'Read Story & Photos'}</span>
    </button>
  );

  return (
    <article className="pb-20">
      {/* =================================================================== */}
      {/* FULL-SCREEN EDGE-TO-EDGE INTERACTIVE 3D STAGE (100% VIEWPORT)       */}
      {/* =================================================================== */}
      <section
        aria-label={isFr ? 'Simulation 3D interactive du projet' : 'Interactive 3D Project Stage'}
        className="relative h-[calc(100vh-4rem)] min-h-[540px] w-full overflow-hidden border-b border-hairline bg-[#060910]"
      >
        {project.model3d && heroMode === '3d' ? (
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-[#0B101B] font-mono text-xs text-sky-300">
                {isFr ? 'Chargement de la simulation 3D…' : 'Loading 3D engineering model…'}
              </div>
            }
          >
            <HardwareModel3D
              model={project.model3d}
              hotspots={hotspots}
              selectedHotspotId={selectedHotspotId}
              onSelectHotspot={handleSelectHotspot}
              showHotspots={showHotspots}
              onToggleHotspots={() => setShowHotspots((v) => !v)}
              centerTelemetry
              bottomLeftSlot={scrollButtonSlot}
            />
          </Suspense>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-[#0B101B]">
            <button
              type="button"
              onClick={() => openImageInLightbox(project.coverImage)}
              className={`group relative flex h-full w-full items-center justify-center overflow-hidden ${
                isDiagramHero ? 'bg-paper p-10' : 'bg-[#0B101B]'
              }`}
            >
              <img
                src={project.coverImage}
                alt={t(project.coverAlt)}
                className={`max-h-full max-w-full transition-transform duration-500 group-hover:scale-[1.015] ${
                  isDiagramHero ? 'object-contain' : 'h-full w-full object-contain'
                }`}
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-paper backdrop-blur-sm">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.caseStudy.clickToExpand)}</span>
              </span>
            </button>
            <div className="absolute bottom-4 left-4 z-20">{scrollButtonSlot}</div>
          </div>
        )}

        {/* Top-Left Compact Frosted Project Overlay */}
        <div className="pointer-events-auto absolute left-4 top-3 z-30 max-w-[62vw] rounded-lg bg-ink/75 px-3.5 py-2.5 backdrop-blur-md ring-1 ring-white/15 sm:max-w-md">
          <div className="flex items-center gap-2 font-mono text-[10.5px] text-slate-300">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-sky-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>{isFr ? 'Projets' : 'Projects'}</span>
            </Link>
            <span className="text-white/25">/</span>
            <span>
              #{project.rank} · {project.year}
            </span>
          </div>
          <h1 className="mt-0.5 truncate font-display text-sm font-bold text-white sm:text-base">
            {t(project.shortTitle)}
          </h1>
        </div>

        {/* Top-Right Components Accordion Trigger + 3D | Real Photo Switch */}
        {project.model3d && (
          <div className="absolute right-3 top-3 z-30 flex items-center gap-2">
            {heroMode === '3d' && hotspots.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (drawerOpen) {
                    setDrawerOpen(false);
                  } else {
                    setDrawerOpen(true);
                    if (!selectedHotspotId && hotspots[0]) {
                      setSelectedHotspotId(hotspots[0].id);
                    }
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[10.5px] font-semibold backdrop-blur-md ring-1 transition-colors ${
                  drawerOpen
                    ? 'bg-cobalt-600 text-white ring-sky-300/60'
                    : 'bg-ink/85 text-sky-200 ring-white/15 hover:bg-cobalt-600 hover:text-white'
                }`}
              >
                <Cpu className="h-3 w-3" aria-hidden="true" />
                <span>
                  {isFr ? `Composants (${hotspots.length})` : `Parts (${hotspots.length})`}
                </span>
              </button>
            )}

            <div className="inline-flex items-center rounded-md bg-ink/85 p-0.5 font-mono text-[10.5px] backdrop-blur-md ring-1 ring-white/15">
              <button
                type="button"
                onClick={() => setHeroMode('3d')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-medium transition-colors ${
                  heroMode === '3d'
                    ? 'bg-cobalt-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Box className="h-3 w-3" aria-hidden="true" />
                <span>3D</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setHeroMode('photo');
                  setDrawerOpen(false);
                  setSelectedHotspotId(null);
                }}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-medium transition-colors ${
                  heroMode === 'photo'
                    ? 'bg-cobalt-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <ImageIcon className="h-3 w-3" aria-hidden="true" />
                <span>Photo</span>
              </button>
            </div>
          </div>
        )}

        {/* Collapsible Accordion Component Inspector Drawer (opens on arrow number click or "Composants" button!) */}
        {heroMode === '3d' && drawerOpen && hotspots.length > 0 && (
          <aside
            aria-label={isFr ? 'Panneau déroulant des composants 3D' : '3D Component Accordion Inspector'}
            className="absolute right-14 top-14 z-30 flex max-h-[calc(100%-8.5rem)] w-[calc(100vw-4.5rem)] max-w-[380px] flex-col overflow-hidden rounded-xl border border-hairline bg-paper/96 shadow-2xl backdrop-blur-md"
          >
            {/* Sticky Drawer Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-hairline bg-surface px-4 py-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt-700">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isFr
                    ? `Composants & Sous-systèmes (${hotspots.length})`
                    : `Components & Subsystems (${hotspots.length})`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setSelectedHotspotId(null);
                }}
                aria-label={isFr ? 'Fermer le panneau composants' : 'Close components drawer'}
                className="rounded-md p-1 text-muted transition-colors hover:bg-subtle hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Collapsible Accordion List of All Project Components */}
            <div className="divide-y divide-hairline overflow-y-auto">
              {hotspots.map((hs) => {
                const isExpanded = selectedHotspotId === hs.id;
                return (
                  <div key={hs.id} className={isExpanded ? 'bg-paper' : 'bg-surface/60'}>
                    <button
                      type="button"
                      onClick={() => setSelectedHotspotId(isExpanded ? null : hs.id)}
                      className="flex w-full items-center justify-between gap-2.5 px-4 py-3 text-left transition-colors hover:bg-subtle/50"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold transition-colors ${
                            isExpanded
                              ? 'bg-cobalt-600 text-white'
                              : 'border border-hairline bg-surface text-cobalt-700'
                          }`}
                        >
                          {hs.code}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-display text-xs font-bold text-ink sm:text-[13px]">
                            {t(hs.name)}
                          </div>
                          <div className="truncate font-mono text-[10px] text-muted">
                            {hs.docTag} · {hs.partNumber}
                          </div>
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-cobalt-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Expanded Ergonomic Component Sheet: Real Photo + Specs + Datasheet */}
                    {isExpanded && (
                      <div className="space-y-3 px-4 pb-4 pt-1">
                        {/* Real Component Photo (well-framed & clickable to zoom!) */}
                        <figure className="overflow-hidden rounded-lg border border-hairline bg-surface">
                          <button
                            type="button"
                            onClick={() => openImageInLightbox(hs.image)}
                            className="group relative block h-36 w-full overflow-hidden bg-paper text-left"
                          >
                            <img
                              src={hs.image}
                              alt={t(hs.imageCaption)}
                              loading="lazy"
                              className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                                hs.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                              }`}
                            />
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-ink/80 px-2 py-0.5 font-mono text-[9.5px] text-paper opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                              <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                              <span>{isFr ? 'Agrandir' : 'Zoom'}</span>
                            </span>
                          </button>
                          <figcaption className="border-t border-hairline bg-surface px-2.5 py-1.5 font-mono text-[10px] text-muted">
                            {t(hs.imageCaption)}
                          </figcaption>
                        </figure>

                        {/* Role Description */}
                        <p className="text-xs leading-relaxed text-muted">{t(hs.role)}</p>

                        {/* Verified Quantitative Specs from CDC / DDC / DDF / DDV */}
                        <dl className="divide-y divide-hairline rounded-lg border border-hairline bg-surface">
                          {hs.specs.map((sp, i) => (
                            <div
                              key={i}
                              className="flex items-baseline justify-between gap-2 px-3 py-1.5 text-xs"
                            >
                              <dt className="font-mono text-[10px] text-muted">{t(sp.label)}</dt>
                              <dd className="text-right font-mono text-[10.5px] font-semibold text-ink">
                                {sp.value}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        {/* Engineering Rationale */}
                        <div className="rounded-lg border-l-2 border-signal-700 bg-surface px-3 py-2">
                          <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-signal-700">
                            {isFr ? 'Arbitrage d’ingénierie' : 'Engineering Rationale'}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-ink/90">
                            {t(hs.decision)}
                          </p>
                        </div>

                        {/* Official Manufacturer / Datasheet Link */}
                        <a
                          href={hs.datasheetUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-between rounded-lg border border-hairline bg-surface px-3 py-2 font-mono text-[11px] font-semibold text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <FileText className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
                            <span>{t(hs.datasheetLabel)}</span>
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}
      </section>

      {/* =================================================================== */}
      {/* BELOW THE 3D STAGE: FULL PROJECT PRESENTATION, STORY & PHOTOS       */}
      {/* =================================================================== */}
      <header id="project-story" className="scroll-mt-16 editorial-grid-bg border-b border-hairline">
        <div className="mx-auto max-w-editorial px-4 pb-10 pt-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold text-cobalt-700">
                #{project.rank} · {t(project.categoryLabel)} · {project.year}
              </span>
              {project.logos && project.logos.length > 0 && (
                <OrgLogoList logos={project.logos} size="md" />
              )}
            </div>

            {project.externalLinks && project.externalLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {project.externalLinks.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
                  >
                    <span>{t(lnk.label)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <h2 className="mt-4 max-w-4xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t(project.title)}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {t(project.subtitle)}
          </p>

          {/* Compact Metadata Grid */}
          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-hairline pt-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {t(UI_COPY.caseStudy.organization)}
              </dt>
              <dd className="mt-1 text-xs font-semibold text-ink">{t(project.organization)}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {t(UI_COPY.caseStudy.role)}
              </dt>
              <dd className="mt-1 text-xs font-semibold text-ink">{t(project.role)}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {t(UI_COPY.caseStudy.timeframe)}
              </dt>
              <dd className="mt-1 text-xs font-semibold text-ink">{t(project.duration)}</dd>
            </div>
          </dl>

          {/* Clean 4-Metric Hairline Strip */}
          <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-xl border border-hairline bg-surface sm:grid-cols-4">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className={`p-4 ${
                  idx % 2 === 1 ? 'border-l border-hairline' : ''
                } ${idx >= 2 ? 'border-t border-hairline sm:border-t-0 sm:border-l' : ''}`}
              >
                <div className="font-display text-lg font-bold text-ink tabular-nums sm:text-xl">
                  {m.value}
                </div>
                <div className="mt-0.5 font-mono text-[10.5px] text-muted">{t(m.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Sticky Horizontal Jump Bar + Live Reading Progress Hairline */}
      <nav
        aria-label="Case study sections"
        className="sticky top-16 z-30 border-b border-hairline bg-paper/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-4xl items-center gap-6 overflow-x-auto px-4 py-3 font-mono text-xs text-muted sm:px-6">
          {jumpLinks.map((lnk) => (
            <a
              key={lnk.id}
              href={`#${lnk.id}`}
              className="whitespace-nowrap transition-colors hover:text-cobalt-700"
            >
              {lnk.label}
            </a>
          ))}
        </div>
        <div className="h-[2px] w-full bg-hairline/50">
          <div
            className="h-full bg-cobalt-700 transition-[width] duration-75"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </nav>

      {/* Centered Single-Column Illustrated Story (EXACTLY like before!) */}
      <div className="mx-auto max-w-4xl space-y-16 px-4 pt-12 sm:px-6">
        {/* 01. Context & Problem */}
        <section id="sec-01" className="scroll-mt-32">
          <h2 className="font-display text-2xl font-bold text-ink">
            {t(UI_COPY.caseStudy.sec01Full)}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
            {project.sections.contextAndProblem.map((para, i) => (
              <p key={i}>{t(para)}</p>
            ))}
          </div>
          {renderStoryMedia('01')}
        </section>

        {/* 02. System Approach & Architecture */}
        <section id="sec-02" className="scroll-mt-32 border-t border-hairline pt-12">
          <h2 className="font-display text-2xl font-bold text-ink">
            {t(UI_COPY.caseStudy.sec02Full)}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
            {project.sections.systemArchitecture.map((para, i) => (
              <p key={i}>{t(para)}</p>
            ))}
          </div>

          {project.diagramId && <ArchitectureDiagram id={project.diagramId} />}

          {project.rfSimMode && (
            <Reveal>
              <RfRadarSim mode={project.rfSimMode} />
            </Reveal>
          )}

          {renderStoryMedia('02')}

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {project.sections.architecturePillars.map((pillar, i) => (
              <div key={i} className="border-t border-hairline pt-3.5">
                <div className="font-mono text-xs font-semibold text-cobalt-700">
                  {String(i + 1).padStart(2, '0')} · {t(pillar.layer)}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{t(pillar.detail)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03. Role & Key Engineering Decisions */}
        <section id="sec-03" className="scroll-mt-32 border-t border-hairline pt-12">
          <h2 className="font-display text-2xl font-bold text-ink">
            {t(UI_COPY.caseStudy.sec03Full)}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t(project.sections.roleIntro)}
          </p>

          <div className="mt-5 font-mono text-xs text-muted">
            <span className="font-semibold text-ink">{t(UI_COPY.caseStudy.techStack)}:</span>{' '}
            {project.stack.join(' · ')}
          </div>

          {renderStoryMedia('03')}

          <div className="mt-8 divide-y divide-hairline border-t border-hairline">
            {project.sections.decisions.map((dec, i) => (
              <div key={i} className="py-6">
                <h3 className="font-display text-lg font-bold text-ink">{t(dec.title)}</h3>
                <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                      {t(UI_COPY.caseStudy.tradeoffLabel)}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{t(dec.tradeoff)}</p>
                  </div>
                  <div className="border-l-2 border-signal-700/40 pl-4">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-signal-700">
                      {t(UI_COPY.caseStudy.outcomeLabel)}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink">{t(dec.outcome)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04. Results, Impact & MSc Relevance */}
        <section id="sec-04" className="scroll-mt-32 border-t border-hairline pt-12">
          <h2 className="font-display text-2xl font-bold text-ink">
            {t(UI_COPY.caseStudy.sec04Full)}
          </h2>

          <ul className="mt-5 space-y-3">
            {project.sections.resultsAndImpact.map((res, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
              >
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-signal-700"
                  aria-hidden="true"
                />
                <span>{t(res)}</span>
              </li>
            ))}
          </ul>

          {renderStoryMedia('04')}

          {project.quote && (
            <figure className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-cobalt-600/20 bg-surface p-5 sm:flex-row sm:items-center">
              {project.quote.avatar && (
                <img
                  src={project.quote.avatar}
                  alt={project.quote.author}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-xl object-cover object-top ring-1 ring-hairline sm:h-20 sm:w-20"
                />
              )}
              <div>
                <blockquote className="text-sm font-medium leading-relaxed text-ink sm:text-base">
                  “{project.quote.text}”
                </blockquote>
                <figcaption className="mt-2 font-mono text-xs text-muted">
                  <strong className="font-semibold text-ink">{project.quote.author}</strong> —{' '}
                  {t(project.quote.affiliation)}
                </figcaption>
              </div>
            </figure>
          )}

          <div className="mt-8 rounded-xl border border-hairline bg-surface p-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt-700">
              {t(UI_COPY.caseStudy.transferableTitle)}
            </div>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {project.sections.transferableMscSkills.map((sk, i) => (
                <li key={i} className="leading-relaxed text-ink/90">
                  — {t(sk)}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next / Previous Case Study Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="grid grid-cols-1 gap-4 border-t border-hairline pt-10 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group rounded-xl border border-hairline bg-surface p-5 transition-colors hover:border-cobalt-600/50"
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t(UI_COPY.caseStudy.prevProject)}</span>
            </div>
            <div className="mt-1.5 font-display text-base font-bold text-ink transition-colors group-hover:text-cobalt-700">
              {prevProject.rank} · {t(prevProject.shortTitle)}
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group rounded-xl border border-hairline bg-surface p-5 text-left transition-colors hover:border-cobalt-600/50 sm:text-right"
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>{t(UI_COPY.caseStudy.nextProject)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
            <div className="mt-1.5 font-display text-base font-bold text-ink transition-colors group-hover:text-cobalt-700">
              {nextProject.rank} · {t(nextProject.shortTitle)}
            </div>
          </Link>
        </nav>
      </div>

      <Lightbox
        images={lightboxImages}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </article>
  );
};
