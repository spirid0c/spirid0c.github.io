import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FileDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_LINKS, UI_COPY } from '../data/siteContent';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t(UI_COPY.nav.home), end: true },
    { to: '/projects', label: t(UI_COPY.nav.projects), end: false },
    { to: '/background', label: t(UI_COPY.nav.trajectory), end: false },
    { to: '/skills', label: t(UI_COPY.nav.competencies), end: false },
    { to: '/vision', label: t(UI_COPY.nav.vision), end: false },
    { to: '/contact', label: t(UI_COPY.nav.contact), end: false },
  ];

  const cvHref = lang === 'en' ? PROFILE_LINKS.cvEn : PROFILE_LINKS.cvFr;

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-editorial items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-ink font-mono text-xs font-semibold text-paper transition-colors group-hover:bg-cobalt-700">
            LP
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            Louison Prévost-Bonnefille
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-sm px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-cobalt-50 font-semibold text-cobalt-700'
                    : 'text-muted hover:bg-subtle/60 hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-sm border border-hairline bg-surface p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded px-2 py-1 font-medium transition-colors ${
                lang === 'en' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`rounded px-2 py-1 font-medium transition-colors ${
                lang === 'fr' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              FR
            </button>
          </div>

          <a
            href={cvHref}
            download
            className="hidden items-center gap-1.5 rounded-sm bg-ink px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-cobalt-700 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_COPY.nav.downloadCv)}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-hairline bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-paper px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cobalt-50 font-semibold text-cobalt-700'
                      : 'text-ink hover:bg-subtle'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex gap-2 border-t border-hairline pt-3">
              <a
                href={PROFILE_LINKS.cvEn}
                download
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-ink px-3 py-2 text-xs font-medium text-paper"
              >
                <FileDown className="h-3.5 w-3.5" />
                CV (EN)
              </a>
              <a
                href={PROFILE_LINKS.cvFr}
                download
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink"
              >
                <FileDown className="h-3.5 w-3.5" />
                CV (FR)
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
