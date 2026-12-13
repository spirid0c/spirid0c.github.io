import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  MapPin,
  Quote,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORG_LOGOS, TIMELINE_ENTRIES, UI_COPY } from '../data/siteContent';
import { OrgLogoList } from '../components/OrgLogoList';
import { Reveal } from '../components/Reveal';

export const BackgroundPage: React.FC = () => {
  const { lang, t } = useLanguage();

  const experienceItems = useMemo(
    () =>
      TIMELINE_ENTRIES.filter(
        (e) => e.kind === 'experience' || e.kind === 'exhibition' || e.kind === 'venture'
      ),
    []
  );

  const educationItems = useMemo(
    () => TIMELINE_ENTRIES.filter((e) => e.kind === 'education' || e.kind === 'leadership'),
    []
  );

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="hero-enter flex flex-col justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-700">
              {t(UI_COPY.trajectorySection.eyebrow)}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t(UI_COPY.trajectorySection.title)}
            </h1>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted sm:text-right">
            {lang === 'en'
              ? 'Chronological track across international research, entrepreneurship, engineering education, and safety leadership.'
              : 'Parcours chronologique reliant recherche internationale, entrepreneuriat, formation ingénieur et responsabilités terrain.'}
          </p>
        </div>

        {/* Structured 2-Column Visual Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-12">
          {/* Left Column: Industry, Research & Venture */}
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3.5">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-cobalt-50 text-cobalt-700 ring-1 ring-cobalt-600/20">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                  {t(UI_COPY.trajectorySection.colExperience)}
                </h2>
              </div>
              <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold text-muted ring-1 ring-hairline">
                0{experienceItems.length}
              </span>
            </div>

            <div className="relative space-y-4 border-l-2 border-hairline pl-6">
              {experienceItems.map((entry, idx) => (
                <Reveal key={idx} delayMs={idx * 55}>
                  <article className="group relative rounded-xl border border-hairline bg-surface p-5 transition-all duration-200 hover:border-cobalt-600/45 hover:shadow-sm">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-paper ${
                        entry.upcoming
                          ? 'bg-cobalt-600 ring-4 ring-cobalt-600/20'
                          : 'bg-ink/80 group-hover:bg-cobalt-700'
                      }`}
                    />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span
                            className={`rounded-md px-2 py-0.5 font-semibold ${
                              entry.upcoming
                                ? 'bg-cobalt-700 text-paper'
                                : 'bg-paper text-ink ring-1 ring-hairline'
                            }`}
                          >
                            {t(entry.period)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-muted">
                            <MapPin className="h-3 w-3 text-cobalt-700/70" aria-hidden="true" />
                            <span>{t(entry.location)}</span>
                          </span>
                        </div>

                        {entry.relatedSlug && (
                          <Link
                            to={`/projects/${entry.relatedSlug}`}
                            className="inline-flex items-center gap-1 rounded-md bg-cobalt-50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-cobalt-700 transition-colors hover:bg-cobalt-700 hover:text-paper"
                          >
                            <span>{t(UI_COPY.trajectorySection.viewRelated)}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-[1.05rem] font-bold leading-snug text-ink">
                        {t(entry.title)}
                      </h3>
                      <div className="mt-0.5 text-xs font-semibold text-cobalt-700">
                        {t(entry.organization)}
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {t(entry.summary)}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/80 pt-3.5">
                        {entry.logos && entry.logos.length > 0 ? (
                          <OrgLogoList logos={entry.logos} size="sm" />
                        ) : (
                          <span />
                        )}
                        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                          {t(entry.badge)}
                        </span>
                      </div>
                    </article>
                  </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certifications */}
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3.5">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-paper">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                  {t(UI_COPY.trajectorySection.colEducation)}
                </h2>
              </div>
              <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold text-muted ring-1 ring-hairline">
                0{educationItems.length}
              </span>
            </div>

            <div className="relative space-y-4 border-l-2 border-hairline pl-6">
              {educationItems.map((entry, idx) => (
                <Reveal key={idx} delayMs={idx * 55}>
                  <article className="group relative rounded-xl border border-hairline bg-surface p-5 transition-all duration-200 hover:border-cobalt-600/45 hover:shadow-sm">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-paper bg-ink/80 group-hover:bg-cobalt-700"
                    />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="rounded-md bg-paper px-2 py-0.5 font-semibold text-ink ring-1 ring-hairline">
                            {t(entry.period)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-muted">
                            <MapPin className="h-3 w-3 text-cobalt-700/70" aria-hidden="true" />
                            <span>{t(entry.location)}</span>
                          </span>
                        </div>

                        {entry.relatedSlug && (
                          <Link
                            to={`/projects/${entry.relatedSlug}`}
                            className="inline-flex items-center gap-1 rounded-md bg-cobalt-50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-cobalt-700 transition-colors hover:bg-cobalt-700 hover:text-paper"
                          >
                            <span>{t(UI_COPY.trajectorySection.viewRelated)}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-[1.05rem] font-bold leading-snug text-ink">
                        {t(entry.title)}
                      </h3>
                      <div className="mt-0.5 text-xs font-semibold text-cobalt-700">
                        {t(entry.organization)}
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {t(entry.summary)}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/80 pt-3.5">
                        {entry.logos && entry.logos.length > 0 ? (
                          <OrgLogoList logos={entry.logos} size="sm" />
                        ) : (
                          <span />
                        )}
                        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                          {t(entry.badge)}
                        </span>
                      </div>
                    </article>
                  </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Authoritative Verified Academic Evaluation Card */}
        <Reveal>
          <figure className="mt-12 rounded-xl border border-cobalt-600/20 bg-surface p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt-700">
                <Quote className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Verified Academic Evaluation · The University of Tokyo (IIS)'
                    : 'Évaluation Académique Vérifiée · Université de Tokyo (IIS)'}
                </span>
              </div>
              <OrgLogoList logos={[ORG_LOGOS.utokyo, ORG_LOGOS.dlx]} size="sm" />
            </div>

            <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <img
                src="/images/hyunjung-kim.jpg"
                alt="Dr. Hyunjung Kim — Lecturer & Project Lead, DLX Design Lab, The University of Tokyo"
                loading="lazy"
                className="h-20 w-20 shrink-0 rounded-xl object-cover object-top ring-1 ring-hairline shadow-sm sm:h-24 sm:w-24"
              />
              <div>
                <blockquote className="text-sm font-medium leading-relaxed text-ink sm:text-base">
                  {UI_COPY.trajectorySection.endorsementQuote}
                </blockquote>

                <figcaption className="mt-3 font-mono text-xs text-muted">
                  <strong className="font-semibold text-ink">
                    {UI_COPY.trajectorySection.endorsementAuthor}
                  </strong>{' '}
                  — {t(UI_COPY.trajectorySection.endorsementRole)}
                </figcaption>
              </div>
            </div>
          </figure>
        </Reveal>

        {/* Next Page Bridge */}
        <div className="mt-14 flex items-center justify-end border-t border-hairline pt-8">
          <Link
            to="/skills"
            className="group inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
          >
            <span>
              {lang === 'en' ? 'Next: Engineering Skills & Stack' : 'Suivant : Compétences & Outils'}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
