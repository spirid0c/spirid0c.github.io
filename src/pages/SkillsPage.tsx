import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cog, Cpu, FlaskConical, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LAB_PROOFS, SKILL_PILLARS, UI_COPY } from '../data/siteContent';
import { Reveal } from '../components/Reveal';
import { ToolsMarquee } from '../components/ToolsMarquee';

const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

export const SkillsPage: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="hero-enter flex flex-col justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-700">
              {t(UI_COPY.competenciesSection.eyebrow)}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t(UI_COPY.competenciesSection.title)}
            </h1>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted sm:text-right">
            {lang === 'en'
              ? 'Grouped by systems engineering discipline—every tool below is backed by shipped hardware, RF measurements, or production code.'
              : 'Structurées par pôles d’ingénierie système — chaque outil ci-dessous est prouvé par un prototype, une mesure RF ou un déploiement réel.'}
          </p>
        </div>

        {/* 4 Engineering Pillar Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_PILLARS.map((pillar, idx) => {
            const PillarIcon =
              pillar.code === '01'
                ? Cpu
                : pillar.code === '02'
                  ? Code2
                  : pillar.code === '03'
                    ? Cog
                    : Layers;

            return (
              <Reveal key={pillar.code} delayMs={idx * 60}>
                <div
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card flex h-full flex-col rounded-xl border border-hairline bg-surface p-6 transition-all duration-200 hover:border-cobalt-600/45 hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt-50 text-cobalt-700 ring-1 ring-cobalt-600/15">
                      <PillarIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-muted">
                      {pillar.code}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-bold text-ink">
                    {t(pillar.title)}
                  </h2>
                  <div className="mt-0.5 font-mono text-[11px] font-medium text-cobalt-700">
                    {t(pillar.subtitle)}
                  </div>

                  <ul className="mt-5 flex-1 divide-y divide-hairline/70 border-t border-hairline/70 text-[13px]">
                    {pillar.groups[0].items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 py-2.5 leading-snug text-ink/85"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt-600/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Infinite Tools & Stack Marquee */}
        <ToolsMarquee />

        {/* Dedicated Supporting Metrology & Reliability Labs Grid */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-cobalt-50 text-cobalt-700 ring-1 ring-cobalt-600/20">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-lg font-bold text-ink">
              {lang === 'en'
                ? 'Supporting Metrology & Reliability Labs'
                : 'Travaux Complémentaires de Métrologie & Sûreté'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LAB_PROOFS.map((lab, idx) => (
              <Reveal key={idx} delayMs={idx * 50}>
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-hairline bg-surface p-5">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt-700">
                      {lab.tag}
                    </div>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-ink">
                      {t(lab.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{t(lab.detail)}</p>
                    {lab.image && (
                      <img
                        src={lab.image}
                        alt={lab.imageAlt ? t(lab.imageAlt) : t(lab.title)}
                        loading="lazy"
                        className="mt-3 h-28 w-full rounded-lg border border-hairline bg-paper object-contain p-1"
                      />
                    )}
                  </div>
                  <div className="mt-4 border-t border-hairline pt-2.5 font-mono text-[10.5px] text-muted">
                    {lab.tools}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Next Page Bridge */}
        <div className="mt-14 flex items-center justify-end border-t border-hairline pt-8">
          <Link
            to="/vision"
            className="group inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cobalt-600 hover:text-cobalt-700"
          >
            <span>{lang === 'en' ? 'Next: MSc Focus & Vision' : 'Suivant : Projet MSc & Vision'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
