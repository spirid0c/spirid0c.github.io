import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Compass,
  Cpu,
  FileDown,
  FolderKanban,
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

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const cvPrimaryHref = lang === 'en' ? PROFILE_LINKS.cvEn : PROFILE_LINKS.cvFr;

  const directoryCards = [
    {
      num: '01',
      to: '/projects',
      icon: FolderKanban,
      title: { en: 'Selected Projects (9)', fr: 'Projets Phares (9)' },
      desc: {
        en: 'Interactive 3D showcases, system architectures, RF simulators & case studies.',
        fr: 'Modèles 3D interactifs, architectures système, simulateurs RF & études de cas.',
      },
    },
    {
      num: '02',
      to: '/background',
      icon: Briefcase,
      title: { en: 'Background & Evaluation', fr: 'Parcours & Recommandation' },
      desc: {
        en: 'UTokyo DLX, VINCI 2026, AeroDIODE, Prospect’iA, H&L Web Design, BUT GEII, DU Robotics & Hyunjung Kim review.',
        fr: 'UTokyo DLX, VINCI 2026, AeroDIODE, Prospect’iA, H&L Web Design, BUT GEII, DU Robotique & avis Hyunjung Kim.',
      },
    },
    {
      num: '03',
      to: '/skills',
      icon: Cpu,
      title: { en: 'Engineering Skills & Stack', fr: 'Compétences & Outils' },
      desc: {
        en: '4 systems engineering pillars, 16-tool hardware/software stack & metrology labs.',
        fr: '4 pôles d’ingénierie système, 16 outils matériel/logiciel & travaux de métrologie.',
      },
    },
    {
      num: '04',
      to: '/vision',
      icon: Compass,
      title: { en: 'MSc Focus & Contact', fr: 'Projet MSc & Contact' },
      desc: {
        en: 'Alignment with IEM, SDM & TMI/EIT programs, languages, CVs & direct contact.',
        fr: 'Alignement IEM, SDM & TMI/EIT, langues, téléchargement CV et prise de contact.',
      },
    },
  ];

  return (
    <div>
      {/* ================================================================= */}
      {/* HERO — CALM, HIGH-SIGNAL 10-SECOND INTRODUCTION                   */}
      {/* ================================================================= */}
      <section className="editorial-grid-bg border-b border-hairline">
        <div className="mx-auto max-w-editorial px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left 7 cols */}
            <div className="hero-enter lg:col-span-7">
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                {t(UI_COPY.hero.headlinePrefix)}{' '}
                <span className="text-cobalt-700">{t(UI_COPY.hero.headlineAccent)}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {t(UI_COPY.hero.description)}
              </p>

              {/* Focused Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-cobalt-700"
                >
                  <span>{t(UI_COPY.hero.ctaProjects)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={cvPrimaryHref}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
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

            {/* Right 5 cols — Authentic VINCI 2026 Hangzhou Exhibition Proof */}
            <div className="hero-enter lg:col-span-5" style={{ animationDelay: '110ms' }}>
              <Link
                to="/projects/moisture-commons"
                className="group block overflow-hidden rounded-xl border border-hairline bg-surface shadow-sm transition-all hover:border-cobalt-600/50 hover:shadow-md"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-ink">
                  <img
                    src="/images/moisture-vinci-hangzhou.webp"
                    alt={
                      lang === 'en'
                        ? "Raindrop's Journey Across the Globe (#182) exhibited at VINCI 2026 Art & Media Gallery in Hangzhou"
                        : "Exposition Raindrop's Journey Across the Globe (#182) à VINCI 2026 Art & Media Gallery à Hangzhou"
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    fetchPriority="high"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded bg-ink/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-paper backdrop-blur-sm">
                    {t(UI_COPY.hero.showcaseTag)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 p-4">
                  <p className="text-xs leading-relaxed text-muted">
                    {t(UI_COPY.hero.showcaseCaption)}
                  </p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-cobalt-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </div>
          </div>

          {/* Clean 4-Column Hairline Key Proofs Strip */}
          <div className="mt-14 grid grid-cols-2 gap-y-6 border-t border-hairline pt-8 lg:grid-cols-4 lg:gap-x-8">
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
          <div className="mt-10 border-t border-hairline pt-7">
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

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {directoryCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 transition-all duration-200 hover:border-cobalt-600/50 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt-50 text-cobalt-700 ring-1 ring-cobalt-600/15 transition-colors group-hover:bg-cobalt-700 group-hover:text-paper">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-muted">
                        {card.num}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-ink transition-colors group-hover:text-cobalt-700">
                      {t(card.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{t(card.desc)}</p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt-700">
                    <span>{lang === 'en' ? 'Open section' : 'Ouvrir'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
