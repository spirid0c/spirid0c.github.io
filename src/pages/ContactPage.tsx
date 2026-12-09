import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_LINKS, UI_COPY } from '../data/siteContent';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_LINKS.email}`;
    }
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="hero-enter overflow-hidden rounded-2xl bg-ink text-paper shadow-md">
          <div className="grid grid-cols-1 items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-100">
                {t(UI_COPY.contactSection.eyebrow)}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl">
                {t(UI_COPY.contactSection.title)}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                {t(UI_COPY.contactSection.subtitle)}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE_LINKS.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cobalt-100"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.contactSection.sendEmail)}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-3 font-mono text-xs text-paper transition-colors hover:border-white/60 hover:bg-white/10"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {copied ? t(UI_COPY.contactSection.copied) : PROFILE_LINKS.email}
                  </span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 font-mono text-xs text-white/80">
                <a
                  href={PROFILE_LINKS.cvEn}
                  download
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>{t(UI_COPY.contactSection.downloadEn)}</span>
                </a>
                <a
                  href={PROFILE_LINKS.cvFr}
                  download
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>{t(UI_COPY.contactSection.downloadFr)}</span>
                </a>
                <a
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[230px] overflow-hidden rounded-xl border border-white/15 bg-white/5 p-1.5">
                <img
                  src="/images/louison-portrait.webp"
                  alt="Louison Prévost-Bonnefille"
                  className="aspect-[3/4] w-full rounded-lg object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
