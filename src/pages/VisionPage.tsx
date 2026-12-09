import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/siteContent';

export const VisionPage: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="hero-enter lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-700">
              {t(UI_COPY.visionSection.eyebrow)}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {t(UI_COPY.visionSection.title)}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted">
              {t(UI_COPY.visionSection.paragraph)}
            </p>

            {/* Clean 3-Column Target MSc Tracks */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-3">
              {UI_COPY.visionSection.targetTracks.map((track) => (
                <div
                  key={track.code}
                  className="rounded-xl border border-hairline bg-surface p-4"
                >
                  <div className="font-mono text-xs font-bold text-cobalt-700">
                    MSc {track.code}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{t(track.fit)}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-hairline bg-surface px-4 py-3 font-mono text-xs text-muted">
              <Globe2 className="h-4 w-4 shrink-0 text-cobalt-700" aria-hidden="true" />
              <span>{t(UI_COPY.visionSection.languagesInline)}</span>
            </div>
          </div>

          <div className="hero-enter lg:col-span-5" style={{ animationDelay: '90ms' }}>
            <figure className="overflow-hidden rounded-xl border border-hairline bg-surface shadow-sm">
              <img
                src="/images/louison-utokyo.webp"
                alt={t(UI_COPY.visionSection.photoCaption)}
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="border-t border-hairline px-4 py-3 font-mono text-[11px] text-muted">
                {t(UI_COPY.visionSection.photoCaption)}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Next Page Bridge */}
        <div className="mt-14 flex items-center justify-end border-t border-hairline pt-8">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-cobalt-700"
          >
            <span>{lang === 'en' ? 'Next: Contact & CVs' : 'Suivant : Contact & CV'}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
