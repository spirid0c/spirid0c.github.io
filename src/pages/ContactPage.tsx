import React, { Suspense, lazy, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_LINKS, UI_COPY } from '../data/siteContent';

const ContactFurin3D = lazy(() => import('../components/ContactFurin3D'));

export const ContactPage: React.FC = () => {
  const { lang, t } = useLanguage();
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
    <div className="editorial-grid-bg relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 9 cols — Sharp Architectural Contact Plate */}
          <div className="hero-enter overflow-hidden rounded-sm border border-ink/20 bg-ink text-paper lg:col-span-9">
            <div className="grid grid-cols-1 items-center gap-8 p-8 sm:p-11 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-100">
                  {t(UI_COPY.contactSection.eyebrow)}
                </p>
                <h1 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl">
                  {t(UI_COPY.contactSection.title)}
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {t(UI_COPY.contactSection.subtitle)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE_LINKS.email}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cobalt-100"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{t(UI_COPY.contactSection.sendEmail)}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-4 py-3 font-mono text-xs text-paper transition-colors hover:border-white/60 hover:bg-white/10"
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
                <div className="mx-auto max-w-[220px] overflow-hidden rounded-sm border border-white/15 bg-white/5 p-1.5">
                  <img
                    src="/images/louison-portrait.webp"
                    alt="Louison Prévost-Bonnefille"
                    className="aspect-[3/4] w-full rounded-sm object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 3 cols — Unbounded Foreground 3D Furin (swings freely across the page & dark card) */}
          <div className="hero-enter relative z-20 flex flex-col items-center lg:col-span-3 lg:-mt-8">
            <div className="pointer-events-none relative h-[340px] w-full sm:h-[420px] lg:h-[470px]">
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[560px] -translate-x-1/2 sm:w-[640px] lg:w-[760px]">
                <Suspense fallback={<div className="h-full w-full" />}>
                  <ContactFurin3D />
                </Suspense>
              </div>
            </div>
            <p className="relative z-10 mt-1 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {lang === 'en' ? 'FŪRIN · SMOKED GLASS & WASHI' : 'FŪRIN · VERRE FUMÉ & WASHI'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
