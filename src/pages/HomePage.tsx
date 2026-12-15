import React, { Suspense, lazy, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  INSTITUTION_STRIP_LOGOS,
  PROFILE_LINKS,
  UI_COPY,
} from '../data/siteContent';
import type { ProjectedBranchTip } from '../components/HeroMomiji3D';
import { MomijiLeafField } from '../components/MomijiLeafField';

const HeroMomiji3D = lazy(() => import('../components/HeroMomiji3D'));

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const cvPrimaryHref = lang === 'en' ? PROFILE_LINKS.cvEn : PROFILE_LINKS.cvFr;
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const emitTipsRef = useRef<ProjectedBranchTip[]>([]);
  const socleBoundsRef = useRef<{ left: number; right: number; y: number } | null>(null);

  const directoryCards = [
    {
      num: '01',
      to: '/projects',
      title: { en: 'Selected Projects & 3D Gallery', fr: 'Projets Phares & Galerie 3D' },
      desc: {
        en: 'Interactive 3D exhibition hall, system architectures, RF simulators & case studies.',
        fr: 'Salle d’exposition 3D interactive, architectures système, simulateurs RF & études de cas.',
      },
    },
    {
      num: '02',
      to: '/background',
      title: { en: 'Experience, Research & Academic Review', fr: 'Parcours, Recherche & Recommandation' },
      desc: {
        en: 'UTokyo DLX, VINCI 2026, AeroDIODE, Prospect’iA, BUT GEII & Dr. Hyunjung Kim evaluation.',
        fr: 'UTokyo DLX, VINCI 2026, AeroDIODE, Prospect’iA, BUT GEII & évaluation du Dr. Hyunjung Kim.',
      },
    },
    {
      num: '03',
      to: '/skills',
      title: { en: 'Engineering Skills & Metrology', fr: 'Compétences & Métrologie' },
      desc: {
        en: '4 systems engineering pillars, 16-tool hardware/software stack & VNA / RF proofs.',
        fr: '4 pôles d’ingénierie système, 16 outils matériel/logiciel & relevés VNA / RF.',
      },
    },
    {
      num: '04',
      to: '/vision',
      title: { en: 'MSc Focus & Direct Contact', fr: 'Projet MSc & Contact Direct' },
      desc: {
        en: '2027 European MSc alignment, downloadable EN/FR CVs & direct inquiries.',
        fr: 'Alignement MSc européens 2027, CV EN/FR téléchargeables & prise de contact.',
      },
    },
  ];

  return (
    <div ref={pageContainerRef} className="relative">
      {/* Page-wide foreground interactive Momiji leaf physics & DOM-ledge piles */}
      <MomijiLeafField
        pageContainerRef={pageContainerRef}
        emitTipsRef={emitTipsRef}
        socleBoundsRef={socleBoundsRef}
      />

      {/* ================================================================= */}
      {/* HERO — MONUMENTAL 3D JAPANESE MAPLE + CALM HIGH-SIGNAL INTRO      */}
      {/* ================================================================= */}
      <section className="editorial-grid-bg relative overflow-hidden border-b border-hairline">
        {/* Top Hero Stage: full-width 3D maple anchored right & foreground over spacious text */}
        <div className="relative">
          <div className="relative z-10 mx-auto max-w-editorial px-4 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:min-h-[580px] lg:px-8 lg:pb-12 lg:pt-20">
            <div className="hero-enter lg:max-w-[52%]">
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
                {t(UI_COPY.hero.headlinePrefix)}{' '}
                <span className="text-cobalt-700">{t(UI_COPY.hero.headlineAccent)}</span>
              </h1>

              <p
                data-leaf-ledge="paragraph"
                className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
              >
                {t(UI_COPY.hero.description)}
              </p>

              {/* Focused Primary CTAs */}
              <div
                data-leaf-ledge="cta"
                className="mt-8 inline-flex flex-wrap items-center gap-3"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-cobalt-700"
                >
                  <span>{t(UI_COPY.hero.ctaProjects)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={cvPrimaryHref}
                  download
                  className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <FileDown className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
                  <span>{t(UI_COPY.hero.ctaCv)}</span>
                </a>
              </div>

              {/* Quiet Inline Profile Links */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
                <a
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt-700"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt-700"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{PROFILE_LINKS.email}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Full-bleed Monumental 3D Japanese Maple (foreground on desktop, cleanly below on mobile) */}
          <div className="pointer-events-none relative h-[360px] w-full sm:absolute sm:inset-0 sm:z-[15] sm:h-full">
            <Suspense fallback={<div className="h-full w-full" />}>
              <HeroMomiji3D
                emitTipsRef={emitTipsRef}
                socleBoundsRef={socleBoundsRef}
                pageContainerRef={pageContainerRef}
              />
            </Suspense>
          </div>
        </div>

        {/* Lower Hero Proof Bands (acting as architectural ground ledges for falling leaves) */}
        <div className="relative z-10 mx-auto max-w-editorial px-4 pb-14 sm:px-6 lg:px-8 lg:pb-16">
          {/* Quiet Museum Label right above the architectural floor hairline */}
          <div className="flex items-center justify-end gap-4 pb-2 font-mono text-[10px] tracking-wider text-muted">
            <span className="hidden uppercase sm:inline">ACER PALMATUM · KOMABA / HANGZHOU</span>
            <span className="hidden text-hairline sm:inline">·</span>
            <Link
              to="/projects/moisture-commons"
              className="group inline-flex items-center gap-1 font-semibold text-ink/80 transition-colors hover:text-cobalt-700"
            >
              <span>ACM VINCI 2026</span>
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Clean 4-Column Hairline Key Proofs Strip */}
          <div
            data-leaf-ledge="hero-floor"
            className="grid grid-cols-2 gap-y-6 border-t border-hairline pt-8 lg:grid-cols-4 lg:gap-x-8"
          >
            {UI_COPY.impactStrip.map((item, idx) => (
              <div key={idx} className={idx > 0 ? 'lg:border-l lg:border-hairline lg:pl-6' : ''}>
                <div className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {item.value}
                </div>
                <div className="mt-1 text-xs text-muted">{t(item.label)}</div>
              </div>
            ))}
          </div>

          {/* Quiet Institutional & Industry Infinite Marquee */}
          <div data-leaf-ledge="logos-line" className="mt-10 border-t border-hairline pt-7">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted">
              {t(UI_COPY.hero.affiliationsLabel)}
            </p>
            <div className="logo-marquee-viewport mt-4 py-1.5">
              <div className="logo-marquee-track">
                {[0, 1].map((pass) => (
                  <div
                    key={pass}
                    aria-hidden={pass === 1}
                    className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
                  >
                    {INSTITUTION_STRIP_LOGOS.map((logo) => {
                      const altText = t(logo.alt);
                      const content = (
                        <span
                          className={
                            logo.darkBg
                              ? 'inline-flex items-center rounded-md bg-[#040911] px-3 py-1.5 shadow-sm'
                              : 'inline-flex items-center'
                          }
                        >
                          <img
                            src={logo.src}
                            alt={pass === 0 ? altText : ''}
                            title={altText}
                            loading="eager"
                            className={`${logo.heightClass ?? 'h-7'} w-auto max-w-[156px] object-contain opacity-90 transition-opacity hover:opacity-100 ${
                              logo.darkBg ? '' : 'mix-blend-multiply'
                            }`}
                          />
                        </span>
                      );

                      return logo.href ? (
                        <a
                          key={`${pass}-${logo.src}`}
                          href={logo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={pass === 1 ? -1 : undefined}
                          title={altText}
                          className="inline-flex shrink-0 items-center transition-transform hover:-translate-y-0.5"
                        >
                          {content}
                        </a>
                      ) : (
                        <span
                          key={`${pass}-${logo.src}`}
                          title={altText}
                          className="inline-flex shrink-0 items-center"
                        >
                          {content}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* QUICK-ACCESS PORTFOLIO DIRECTORY (1-CLICK TO EACH DEDICATED PAGE) */}
      {/* ================================================================= */}
      <section className="py-16">
        <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-700">
                {lang === 'en' ? 'EXPLORE THE PORTFOLIO' : 'EXPLORER LE PORTFOLIO'}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {lang === 'en'
                  ? 'Navigate Directly by Section'
                  : 'Accès Direct par Rubrique'}
              </h2>
            </div>
          </div>

          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {directoryCards.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                data-leaf-ledge="toc-row"
                className="group grid grid-cols-1 items-center gap-3 px-2 py-5 transition-colors hover:bg-surface sm:px-4 md:grid-cols-12 md:gap-6"
              >
                <div className="flex items-baseline gap-4 md:col-span-5">
                  <span className="font-mono text-xs font-semibold text-momiji-600 transition-colors group-hover:text-cobalt-700">
                    {card.num}
                  </span>
                  <h3 className="font-display text-base font-bold text-ink transition-colors group-hover:text-cobalt-700 sm:text-lg">
                    {t(card.title)}
                  </h3>
                </div>

                <p className="text-xs leading-relaxed text-muted md:col-span-5">
                  {t(card.desc)}
                </p>

                <div className="flex items-center justify-start gap-1.5 font-mono text-xs font-semibold text-cobalt-700 md:col-span-2 md:justify-end">
                  <span>{lang === 'en' ? 'Explore' : 'Explorer'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
