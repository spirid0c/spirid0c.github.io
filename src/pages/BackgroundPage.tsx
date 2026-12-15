import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  GraduationCap,
  MapPin,
  Quote,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORG_LOGOS, TIMELINE_ENTRIES, UI_COPY } from '../data/siteContent';
import { OrgLogoList } from '../components/OrgLogoList';
import { Reveal } from '../components/Reveal';
import type { BilingualText, Lang, TimelineEntry } from '../types';

interface TimelineAccordionRowProps {
  entry: TimelineEntry;
  entryKey: string;
  isOpen: boolean;
  onToggle: (key: string) => void;
  t: (text: BilingualText) => string;
  lang: Lang;
  delayMs: number;
}

const TimelineAccordionRow: React.FC<TimelineAccordionRowProps> = ({
  entry,
  entryKey,
  isOpen,
  onToggle,
  t,
  lang,
  delayMs,
}) => {
  return (
    <Reveal delayMs={delayMs}>
      <article className="group relative rounded-sm border border-hairline bg-surface transition-colors duration-200 hover:border-cobalt-600/50">
        <span
          aria-hidden="true"
          className={`absolute -left-[27px] top-6 h-2.5 w-2.5 rounded-full border-2 border-paper transition-colors ${
            entry.upcoming
              ? 'bg-cobalt-600 ring-4 ring-cobalt-600/20'
              : isOpen
                ? 'bg-momiji-600'
                : 'bg-ink/75 group-hover:bg-cobalt-700'
          }`}
        />

        <button
          type="button"
          onClick={() => onToggle(entryKey)}
          aria-expanded={isOpen}
          className="flex w-full items-start justify-between gap-4 p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 sm:p-5"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span
                className={`rounded-sm px-2 py-0.5 font-semibold ${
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

            <h3 className="mt-2.5 font-display text-[1.02rem] font-bold leading-snug text-ink transition-colors group-hover:text-cobalt-700">
              {t(entry.title)}
            </h3>
            <div className="mt-0.5 text-xs font-semibold text-cobalt-700">
              {t(entry.organization)}
            </div>

            {entry.logos && entry.logos.length > 0 && (
              <div className="mt-3">
                <OrgLogoList logos={entry.logos} size="sm" />
              </div>
            )}
          </div>

          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] font-medium text-muted transition-colors group-hover:text-ink">
            <span className="hidden sm:inline">
              {isOpen
                ? lang === 'en'
                  ? 'Less'
                  : 'Réduire'
                : lang === 'en'
                  ? 'Details'
                  : 'Détails'}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-cobalt-700' : ''
              }`}
              aria-hidden="true"
            />
          </span>
        </button>

        <div className="accordion-grid" data-open={isOpen}>
          <div className="accordion-inner">
            <div className="border-t border-hairline/80 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5">
              <p className="text-sm leading-relaxed text-muted">{t(entry.summary)}</p>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                  {t(entry.badge)}
                </span>

                {entry.relatedSlug && (
                  <Link
                    to={`/projects/${entry.relatedSlug}`}
                    className="inline-flex items-center gap-1 rounded-sm bg-cobalt-50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-cobalt-700 transition-colors hover:bg-cobalt-700 hover:text-paper"
                  >
                    <span>{t(UI_COPY.trajectorySection.viewRelated)}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export const BackgroundPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [openKeys, setOpenKeys] = useState<Set<string>>(() => new Set());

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

  const allKeys = useMemo(
    () => [
      ...experienceItems.map((_, idx) => `exp-${idx}`),
      ...educationItems.map((_, idx) => `edu-${idx}`),
    ],
    [experienceItems, educationItems]
  );

  const allExpanded = openKeys.size === allKeys.length && allKeys.length > 0;

  const toggleKey = (key: string) => {
    setOpenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleAll = () => {
    setOpenKeys((prev) =>
      prev.size === allKeys.length ? new Set() : new Set(allKeys)
    );
  };

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="hero-enter flex flex-col justify-between gap-4 border-b border-ink/20 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-700">
              {t(UI_COPY.trajectorySection.eyebrow)}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t(UI_COPY.trajectorySection.title)}
            </h1>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-sm text-xs leading-relaxed text-muted sm:text-right">
              {lang === 'en'
                ? 'Select any milestone to reveal responsibilities, metrics, and case studies.'
                : 'Sélectionnez une étape pour afficher les responsabilités, métriques et études de cas.'}
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
            >
              <span>
                {allExpanded
                  ? lang === 'en'
                    ? 'Collapse all'
                    : 'Tout replier'
                  : lang === 'en'
                    ? 'Expand all (9)'
                    : 'Tout déplier (9)'}
              </span>
            </button>
          </div>
        </div>

        {/* Structured 2-Column Visual Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-12">
          {/* Left Column: Industry, Research & Venture */}
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3.5">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-cobalt-50 text-cobalt-700 ring-1 ring-cobalt-600/20">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                  {t(UI_COPY.trajectorySection.colExperience)}
                </h2>
              </div>
              <span className="rounded-sm bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold text-muted ring-1 ring-hairline">
                0{experienceItems.length}
              </span>
            </div>

            <div className="relative space-y-3 border-l-2 border-hairline pl-5">
              {experienceItems.map((entry, idx) => (
                <TimelineAccordionRow
                  key={`exp-${idx}`}
                  entry={entry}
                  entryKey={`exp-${idx}`}
                  isOpen={openKeys.has(`exp-${idx}`)}
                  onToggle={toggleKey}
                  t={t}
                  lang={lang}
                  delayMs={idx * 45}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certifications */}
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3.5">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-ink text-paper">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                  {t(UI_COPY.trajectorySection.colEducation)}
                </h2>
              </div>
              <span className="rounded-sm bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold text-muted ring-1 ring-hairline">
                0{educationItems.length}
              </span>
            </div>

            <div className="relative space-y-3 border-l-2 border-hairline pl-5">
              {educationItems.map((entry, idx) => (
                <TimelineAccordionRow
                  key={`edu-${idx}`}
                  entry={entry}
                  entryKey={`edu-${idx}`}
                  isOpen={openKeys.has(`edu-${idx}`)}
                  onToggle={toggleKey}
                  t={t}
                  lang={lang}
                  delayMs={idx * 45}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Authoritative Verified Academic Evaluation Card */}
        <Reveal>
          <figure className="mt-12 rounded-sm border border-ink/20 bg-surface p-6 sm:p-8">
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
                className="h-20 w-20 shrink-0 rounded-sm object-cover object-top ring-1 ring-hairline sm:h-24 sm:w-24"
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
            className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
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
