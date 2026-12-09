import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { OrgLogo } from '../types';

interface OrgLogoListProps {
  logos: OrgLogo[];
  size?: 'sm' | 'md';
  className?: string;
}

export const OrgLogoList: React.FC<OrgLogoListProps> = ({
  logos,
  size = 'sm',
  className = '',
}) => {
  const { t } = useLanguage();

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {logos.map((logo) => {
        const altText = t(logo.alt);
        const heightCls =
          size === 'md'
            ? logo.heightClass ?? 'h-7'
            : logo.darkBg
              ? 'h-5'
              : 'h-6';

        const frameCls = logo.darkBg
          ? 'inline-flex items-center rounded-md bg-[#040911] px-2.5 py-1.5 ring-1 ring-ink/10'
          : 'inline-flex items-center rounded-md bg-white px-2 py-1 ring-1 ring-hairline/80';

        const imgEl = (
          <img
            src={logo.src}
            alt={altText}
            title={altText}
            loading="lazy"
            className={`${heightCls} w-auto max-w-[140px] object-contain`}
          />
        );

        if (logo.href) {
          return (
            <a
              key={logo.src}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              title={altText}
              className={`${frameCls} transition-all hover:ring-cobalt-600/50 hover:shadow-sm`}
            >
              {imgEl}
            </a>
          );
        }

        return (
          <span key={logo.src} title={altText} className={frameCls}>
            {imgEl}
          </span>
        );
      })}
    </div>
  );
};
