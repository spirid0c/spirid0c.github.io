import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LAB_PROOFS, SKILL_PILLARS, UI_COPY } from '../data/siteContent';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { ToolsMarquee } from '../components/ToolsMarquee';

export const SkillsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const isFr = lang === 'fr';
  const [vnaLightboxOpen, setVnaLightboxOpen] = useState(false);
  const [openPillars, setOpenPillars] = useState<Set<string>>(() => new Set());
  const [labsOpen, setLabsOpen] = useState(false);

  const vnaLab = LAB_PROOFS.find((l) => l.image);

  const allExpanded = openPillars.size === SKILL_PILLARS.length && labsOpen;

  const togglePillar = (code: string) => {
    setOpenPillars((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenPillars(new Set());
      setLabsOpen(false);
    } else {
      setOpenPillars(new Set(SKILL_PILLARS.map((p) => p.code)));
      setLabsOpen(true);
    }
  };

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        {/* ================================================================= */}
        {/* ARCHITECTURAL PAGE HEADER                                         */}
        {/* ================================================================= */}
        <div className="hero-enter flex flex-col justify-between gap-4 border-b border-ink/20 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-700">
              {t(UI_COPY.competenciesSection.eyebrow)}
            </p>
            <h1 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t(UI_COPY.competenciesSection.title)}
            </h1>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-md text-xs leading-relaxed text-muted sm:text-right">
              {isFr
                ? 'Chaque pôle technique est synthétisé — dépliez pour accéder aux spécifications et relevés métrologiques complets.'
                : 'Each engineering pillar is summarized upfront—expand any discipline to inspect full technical details and metrology labs.'}
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
            >
              <span>
                {allExpanded
                  ? isFr
                    ? 'Tout replier'
                    : 'Collapse all'
                  : isFr
                    ? 'Tout déplier'
                    : 'Expand all'}
              </span>
            </button>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 4 PROOF-BACKED HORIZONTAL ARCHITECTURAL BANDS (SWISS CATALOGUE)   */}
        {/* ================================================================= */}
        <div className="divide-y divide-hairline border-b border-hairline">
          {SKILL_PILLARS.map((pillar, idx) => {
            const items = pillar.groups[0].items;
            const previewItems = items.slice(0, 2);
            const extraItems = items.slice(2);
            const isOpen = openPillars.has(pillar.code);

            return (
              <Reveal key={pillar.code} delayMs={idx * 55}>
                <section className="grid grid-cols-1 gap-8 py-9 lg:grid-cols-12 lg:gap-10">
                  {/* Col 1–4: Exhibition Index & Discipline Title */}
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-2xl font-bold tracking-tight text-ink">
                        {pillar.code}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-cobalt-700">
                        {t(pillar.subtitle)}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
                      {t(pillar.title)}
                    </h2>
                  </div>

                  {/* Col 5–9: Concise Preview + Progressive Technical Disclosure */}
                  <div className="lg:col-span-5">
                    <ul className="divide-y divide-hairline/70 border-t border-hairline/70 text-[13.5px] lg:border-t-0">
                      {previewItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 py-2.5 first:pt-0 leading-snug text-ink/90"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-2.5 shrink-0 bg-cobalt-700/75"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {extraItems.length > 0 && (
                      <>
                        <div className="accordion-grid" data-open={isOpen}>
                          <div className="accordion-inner">
                            <ul className="divide-y divide-hairline/70 border-t border-hairline/70 text-[13.5px]">
                              {extraItems.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 py-2.5 last:pb-0 leading-snug text-ink/90"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-2.5 shrink-0 bg-momiji-500/80"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => togglePillar(pillar.code)}
                          aria-expanded={isOpen}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
                        >
                          <span>
                            {isOpen
                              ? isFr
                                ? 'Masquer le stack complet'
                                : 'Hide full stack'
                              : isFr
                                ? `+ Stack technique complet (${items.length})`
                                : `+ Full technical stack (${items.length})`}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-cobalt-700' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Col 10–12: Verified Clickable Project Evidence */}
                  <div className="lg:col-span-3">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {isFr ? 'Preuves vérifiées' : 'Verified Evidence'}
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {pillar.proofs?.map((proof) => (
                        <Link
                          key={proof.slug}
                          to={`/projects/${proof.slug}`}
                          className="group flex items-start justify-between gap-2 rounded-sm border border-hairline bg-surface px-3.5 py-2.5 transition-colors hover:border-cobalt-600/60"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-display text-xs font-bold text-ink transition-colors group-hover:text-cobalt-700">
                              {t(proof.label)}
                            </div>
                            <div className="mt-0.5 font-mono text-[10.5px] text-muted">
                              {proof.metric}
                            </div>
                          </div>
                          <ArrowUpRight
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt-700"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>

        {/* ================================================================= */}
        {/* TOOLS & STACK MARQUEE                                             */}
        {/* ================================================================= */}
        <ToolsMarquee />

        {/* ================================================================= */}
        {/* QUANTITATIVE METROLOGY & RELIABILITY LAB INDEX (COLLAPSIBLE)      */}
        {/* ================================================================= */}
        <section className="mt-14">
          <button
            type="button"
            onClick={() => setLabsOpen((prev) => !prev)}
            aria-expanded={labsOpen}
            className="group flex w-full flex-col justify-between gap-3 border-b border-ink/20 pb-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 sm:flex-row sm:items-end"
          >
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt-700">
                {isFr ? 'LABORATOIRE & MÉTROLOGIE' : 'LABORATORY & METROLOGY'}
              </p>
              <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-cobalt-700 sm:text-2xl">
                {isFr
                  ? 'Travaux Complémentaires de Sûreté, Instrumentation & RF'
                  : 'Supporting Reliability, Instrumentation & RF Lab Work'}
              </h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors group-hover:border-cobalt-600 group-hover:text-cobalt-700">
              <span>
                {labsOpen
                  ? isFr
                    ? `Masquer les 0${LAB_PROOFS.length} études`
                    : `Hide 0${LAB_PROOFS.length} lab proofs`
                  : isFr
                    ? `Afficher 0${LAB_PROOFS.length} relevés & études labo`
                    : `Inspect 0${LAB_PROOFS.length} verified lab proofs`}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  labsOpen ? 'rotate-180 text-cobalt-700' : ''
                }`}
                aria-hidden="true"
              />
            </span>
          </button>

          <div className="accordion-grid" data-open={labsOpen}>
            <div className="accordion-inner">
              <div className="divide-y divide-hairline border-b border-hairline">
                {LAB_PROOFS.map((lab, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 items-start gap-4 py-6 lg:grid-cols-12 lg:gap-8"
                  >
                    <div className="lg:col-span-3">
                      <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-cobalt-700">
                        0{idx + 1} · {lab.tag}
                      </div>
                      <h3 className="mt-1 font-display text-sm font-bold leading-snug text-ink">
                        {t(lab.title)}
                      </h3>
                    </div>

                    <p className="text-xs leading-relaxed text-muted sm:text-[13px] lg:col-span-5">
                      {t(lab.detail)}
                    </p>

                    <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center lg:col-span-4 lg:flex-col lg:items-end">
                      <div className="font-mono text-[11px] text-ink/80 lg:text-right">
                        {lab.tools}
                      </div>
                      {lab.image && (
                        <button
                          type="button"
                          onClick={() => setVnaLightboxOpen(true)}
                          className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[10.5px] font-medium text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
                        >
                          <Maximize2 className="h-3 w-3 text-cobalt-700" aria-hidden="true" />
                          <span>
                            {isFr ? 'Voir relevé VNA / Smith' : 'View VNA / Smith Plot'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Next Page Bridge */}
        <div className="mt-14 flex items-center justify-end border-t border-hairline pt-8">
          <Link
            to="/vision"
            className="group inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-cobalt-700"
          >
            <span>
              {isFr ? 'Suivant : Projet MSc & Alignement' : 'Next: MSc Focus & Alignment'}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Clean Lightbox for the VNA / Smith Chart plot */}
      {vnaLightboxOpen && vnaLab?.image && (
        <Lightbox
          images={[
            {
              src: vnaLab.image,
              alt: vnaLab.imageAlt ? t(vnaLab.imageAlt) : t(vnaLab.title),
              caption: `${t(vnaLab.title)} — ${vnaLab.tools}`,
            },
          ]}
          index={0}
          onClose={() => setVnaLightboxOpen(false)}
          onNavigate={() => {}}
        />
      )}
    </div>
  );
};
