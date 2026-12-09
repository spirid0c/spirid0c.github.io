import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/siteContent';
import { CASE_STUDIES } from '../data/projects';
import { Reveal } from '../components/Reveal';

const HardwareModel3D = lazy(() => import('../components/HardwareModel3D'));

const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

export const ProjectsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const flagshipProject = CASE_STUDIES.find((p) => p.featured);
  const gridProjects = flagshipProject
    ? CASE_STUDIES.filter((p) => p.slug !== flagshipProject.slug)
    : CASE_STUDIES;

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        {/* Clean Page Header */}
        <div className="hero-enter border-b border-hairline pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-700">
            {t(UI_COPY.projectsSection.eyebrow)}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t(UI_COPY.projectsSection.title)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {t(UI_COPY.projectsSection.subtitle)}
          </p>
        </div>

        {/* Flagship Project #01 — Horizontal Editorial Card */}
        {flagshipProject && (
          <Reveal>
            <Link
              to={`/projects/${flagshipProject.slug}`}
              onMouseMove={handleSpotlightMove}
              className="spotlight-card group mt-8 block overflow-hidden rounded-xl border border-hairline bg-surface transition-all duration-300 hover:border-cobalt-600/50 hover:shadow-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0B101B] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]">
                  {flagshipProject.model3d ? (
                    <Suspense
                      fallback={
                        <div className="flex h-full w-full items-center justify-center bg-[#0B101B] font-mono text-[11px] text-sky-300/80">
                          Loading 3D...
                        </div>
                      }
                    >
                      <HardwareModel3D model={flagshipProject.model3d} compact />
                    </Suspense>
                  ) : (
                    <img
                      src={flagshipProject.coverImage}
                      alt={t(flagshipProject.coverAlt)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                  <span className="absolute right-4 top-4 z-10 rounded bg-ink/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-paper backdrop-blur-sm">
                    {flagshipProject.rank} · {t(UI_COPY.projectsSection.featuredLabel)}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                      <span className="font-semibold uppercase tracking-wider text-cobalt-700">
                        {t(flagshipProject.categoryLabel)}
                      </span>
                      <span>{flagshipProject.year}</span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-cobalt-700 sm:text-[1.75rem]">
                      {t(flagshipProject.title)}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {t(flagshipProject.cardSummary)}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                    <span className="font-mono text-xs font-medium text-ink">
                      {t(flagshipProject.cardHighlights[0])}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt-700">
                      <span>{t(UI_COPY.projectsSection.readCaseStudy)}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Clean 2-Column 3D Project Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {gridProjects.map((project, idx) => {
            const isDiagramCover =
              project.slug === 'jrc-module-joueur' ||
              project.slug === 'seap-graves-radar' ||
              project.slug === 'hackrf-433mhz-bench';

            return (
              <Reveal key={project.slug} delayMs={(idx % 2) * 70}>
                <Link
                  to={`/projects/${project.slug}`}
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card group flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-surface transition-all duration-300 hover:border-cobalt-600/50 hover:shadow-md"
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border-b border-hairline ${
                      project.model3d
                        ? 'bg-[#0B101B]'
                        : isDiagramCover
                          ? 'bg-paper p-4'
                          : 'bg-subtle'
                    }`}
                  >
                    {project.model3d ? (
                      <Suspense
                        fallback={
                          <div className="flex h-full w-full items-center justify-center bg-[#0B101B] font-mono text-[11px] text-sky-300/80">
                            Loading 3D...
                          </div>
                        }
                      >
                        <HardwareModel3D model={project.model3d} compact />
                      </Suspense>
                    ) : (
                      <img
                        src={project.coverImage}
                        alt={t(project.coverAlt)}
                        loading="lazy"
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                          isDiagramCover ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                        <span className="font-semibold uppercase tracking-wider text-cobalt-700">
                          {project.rank} · {t(project.categoryLabel).split('·')[0].trim()}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <h2 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-cobalt-700">
                        {t(project.shortTitle)}
                      </h2>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {t(project.cardSummary)}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-hairline pt-4">
                      <span className="truncate font-mono text-[11.5px] font-medium text-ink">
                        {t(project.cardHighlights[0])}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-cobalt-700">
                        <span>{t(UI_COPY.projectsSection.readCaseStudy)}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Clean Next Page Bridge */}
        <div className="mt-14 flex items-center justify-end border-t border-hairline pt-8">
          <Link
            to="/background"
            className="group inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
          >
            <span>
              {lang === 'en' ? 'Next: Experience & Education' : 'Suivant : Parcours & Formation'}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
