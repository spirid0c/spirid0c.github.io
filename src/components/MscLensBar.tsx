import React, { useMemo } from 'react';
import { Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMscLens } from '../context/MscLensContext';
import { UI_COPY } from '../data/siteContent';

export const MscLensBar: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { t } = useLanguage();
  const { activeLens, setActiveLens } = useMscLens();

  const activeLensMeta = useMemo(
    () => UI_COPY.projectsSection.juryLenses.find((l) => l.id === activeLens),
    [activeLens]
  );

  return (
    <div className={`rounded-xl border border-hairline bg-surface p-3.5 sm:p-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
          <Compass className="h-3.5 w-3.5 text-cobalt-700" aria-hidden="true" />
          <span>{t(UI_COPY.projectsSection.juryLensLabel)}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="MSc Admissions Lens">
          {UI_COPY.projectsSection.juryLenses.map((lens) => {
            const isActive = activeLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveLens(lens.id)}
                aria-pressed={isActive}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                  isActive
                    ? 'bg-cobalt-700 text-paper shadow-sm'
                    : 'border border-hairline bg-paper text-muted hover:border-cobalt-600/50 hover:text-ink'
                }`}
              >
                {t(lens.code)}
              </button>
            );
          })}
        </div>
      </div>

      {activeLens !== 'all' && activeLensMeta && (
        <p className="mt-3 border-t border-hairline pt-2.5 text-xs leading-relaxed text-cobalt-700">
          {t(activeLensMeta.headline)}
        </p>
      )}
    </div>
  );
};
