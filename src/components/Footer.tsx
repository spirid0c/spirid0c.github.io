import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_LINKS, UI_COPY } from '../data/siteContent';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto flex max-w-editorial flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <span className="font-display text-sm font-semibold text-ink">
            Louison Prévost-Bonnefille
          </span>
          <span className="mx-2 text-hairline">·</span>
          <span className="text-xs text-muted">{t(UI_COPY.footer.tagline)}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${PROFILE_LINKS.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-cobalt-700"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-cobalt-700"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-cobalt-700"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-1 inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-2.5 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
          >
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            <span>{t(UI_COPY.footer.backToTop)}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
