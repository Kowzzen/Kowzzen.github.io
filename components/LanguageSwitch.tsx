'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

import type { Locale } from '@/lib/content';

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const page = useSelectedLayoutSegment();
  const path = page ? `/${page}` : '';

  return (
    <nav className="language-switch" aria-label={locale === 'fr' ? 'Langue' : 'Language'}>
      {(['fr', 'en'] as const).map((lang) => (
        <Link key={lang} className={locale === lang ? 'active' : ''}
          href={`/${lang}${path}`} hrefLang={lang} lang={lang}
          aria-current={locale === lang ? 'page' : undefined}>
          {lang.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
