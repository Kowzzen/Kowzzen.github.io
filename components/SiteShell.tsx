import Link from 'next/link';

import { copy, type Locale } from '@/lib/content';
import { LanguageSwitch } from './LanguageSwitch';

type SiteShellProps = { children: React.ReactNode; locale: Locale };

export function SiteShell({ children, locale }: SiteShellProps) {
  const content = copy[locale];

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="brand" href={`/${locale}`}>
          <img alt="" className="brand-icon" height={42} src="/icon.png" width={42} />
          <span>LoopPocket</span>
        </Link>
        <nav aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'} className="nav-links">
          <Link href={`/${locale}`}>{content.nav.home}</Link>
          <Link href={`/${locale}/privacy`}>{content.nav.privacy}</Link>
          <Link href={`/${locale}/terms`}>{content.nav.terms}</Link>
          <Link href={`/${locale}/support`}>{content.nav.support}</Link>
        </nav>
        <LanguageSwitch locale={locale} />
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div>
          <strong>LoopPocket</strong>
          <p>{locale === 'fr' ? 'Vos loops audio personnelles sur iPhone.' : 'Personal audio loops for iPhone.'}</p>
        </div>
        <div className="footer-links">
          <Link href={`/${locale}/privacy`}>{content.nav.privacy}</Link>
          <Link href={`/${locale}/terms`}>{content.nav.terms}</Link>
          <Link href={`/${locale}/support`}>{content.nav.support}</Link>
          <a href="mailto:looppocketapp@gmail.com">looppocketapp@gmail.com</a>
        </div>
      </footer>
    </div>
  );
}
