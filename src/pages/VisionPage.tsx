import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileDown, Globe2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_LINKS, UI_COPY } from '../data/siteContent';
import { Reveal } from '../components/Reveal';

export const VisionPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const isFr = lang === 'fr';

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        {/* ================================================================= */}
        {/* EDITORIAL HEADER & MONOGRAPH STATEMENT                            */}
        {/* ================================================================= */}
        <div className="hero-enter grid grid-cols-1 items-start gap-12 border-b border-hairline pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-700">
              {t(UI_COPY.visionSection.eyebrow)}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              {t(UI_COPY.visionSection.title)}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.04rem]">
              {t(UI_COPY.visionSection.paragraph)}
            </p>

            {/* Quiet Languages & Mobility Bar */}
            <div className="mt-8 flex items-start gap-3 border-t border-hairline pt-6 font-mono text-xs leading-relaxed text-ink/80">
              <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-700" aria-hidden="true" />
              <span>{t(UI_COPY.visionSection.languagesInline)}</span>
            </div>
          </div>

          {/* Right 5 cols — Exhibition Plate Photo */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden border border-hairline bg-surface">
              <img
                src="/images/louison-utokyo.webp"
                alt={t(UI_COPY.visionSection.photoCaption)}
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="flex items-center justify-between gap-3 border-t border-hairline px-4 py-3 font-mono text-[11px] text-muted">
                <span>{t(UI_COPY.visionSection.photoCaption)}</span>
                <span className="shrink-0 font-semibold text-ink">TOKYO · JP</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* ================================================================= */}
        {/* THREE TARGET EUROPEAN MSC AXES (HAIRLINE ARCHITECTURAL GRID)      */}
        {/* ================================================================= */}
        <section className="py-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt-700">
                {isFr ? 'ALIGNEMENT ACADÉMIQUE · 3 AXES' : 'ACADEMIC ALIGNMENT · 3 AXES'}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
                {isFr
                  ? 'Comment mon parcours répond aux attentes des jurys'
                  : 'How My Track Record Maps to European MSc Programmes'}
              </h2>
            </div>
            <p className="max-w-xs font-mono text-[11px] text-muted sm:text-right">
              {isFr
                ? 'Chaque axe renvoie directement aux preuves concrètes du portfolio.'
                : 'Each axis links directly to verified project evidence.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-y-10 border-t border-ink/20 pt-8 lg:grid-cols-3 lg:gap-x-10 lg:divide-x lg:divide-hairline">
            {UI_COPY.visionSection.targetTracks.map((track, idx) => (
              <Reveal key={track.num} delayMs={idx * 70}>
                <div className={idx > 0 ? 'lg:pl-10' : ''}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-2xl font-bold tracking-tight text-ink">
                      {track.num}
                    </span>
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-cobalt-700">
                      MSc 2027
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
                    {t(track.code)}
                  </h3>

                  <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-muted">
                    {track.programs}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-ink/80">
                    {t(track.fit)}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-4">
                    {track.proofs.map((proof) => (
                      <Link
                        key={proof.slug}
                        to={`/projects/${proof.slug}`}
                        className="inline-flex items-center gap-1 border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
                      >
                        <span>{t(proof.label)}</span>
                        <ArrowUpRight className="h-3 w-3 text-cobalt-700" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================================================================= */}
        {/* DIRECT APPLICATION DOSSIER FOOTER (CVS + CONTACT)                 */}
        {/* ================================================================= */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE_LINKS.cvEn}
              download
              className="inline-flex items-center gap-2 border border-hairline bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              <FileDown className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
              <span>{isFr ? 'CV Anglais (PDF)' : 'Resume EN (PDF)'}</span>
            </a>
            <a
              href={PROFILE_LINKS.cvFr}
              download
              className="inline-flex items-center gap-2 border border-hairline bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              <FileDown className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
              <span>{isFr ? 'CV Français (PDF)' : 'Resume FR (PDF)'}</span>
            </a>
          </div>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-cobalt-700"
          >
            <span>{isFr ? 'Suivant : Contact & CV' : 'Next: Contact & CVs'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
