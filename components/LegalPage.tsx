import Link from 'next/link';

import { copy, type Locale } from '@/lib/content';

type Section = { title: string; paragraphs?: string[]; bullets?: string[] };

export function LegalPage({ locale, intro, sections, title, updated }: { locale: Locale; intro: string; sections: Section[]; title: string; updated: string }) {
  return (
    <article className="legal-page">
      <header className="legal-hero">
        <p className="eyebrow">LoopPocket</p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="updated">{updated}</p>
        <Link className="account-link" href={`/${locale}/delete-account`}>{copy[locale].nav.deletion}</Link>
      </header>
      <div className="legal-content">
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{linkify(paragraph)}</p>)}
            {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{linkify(bullet)}</li>)}</ul> : null}
          </section>
        ))}
      </div>
    </article>
  );
}

const legalLinks: Record<string, string> = {
  'looppocketapp@gmail.com': 'mailto:looppocketapp@gmail.com',
  'licence standard d’Apple': 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  'Apple’s standard license': 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  'conditions de Google Play': 'https://play.google.com/intl/fr_fr/about/play-terms/',
  'Google Play Terms of Service': 'https://play.google.com/intl/en_us/about/play-terms/',
  'Firebase Cloud Messaging': 'https://firebase.google.com/support/privacy',
  'CNIL': 'https://www.cnil.fr/',
  'GitHub Pages': 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  'ShazamKit': 'https://developer.apple.com/shazamkit/',
  'Supabase': 'https://supabase.com/privacy',
  'RevenueCat': 'https://www.revenuecat.com/privacy/',
  'PostHog': 'https://posthog.com/privacy',
  'Sentry': 'https://sentry.io/privacy/',
  'TikWM': 'https://www.tikwm.com/privacy.html',
  'Expo': 'https://expo.dev/privacy',
};

const linkPattern = new RegExp('(' + Object.keys(legalLinks)
  .map(label => label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  .join('|') + ')', 'g');

function linkify(text: string) {
  const tokens = text.split(linkPattern);
  return tokens.map((token, index) => index % 2 === 0
    ? token
    : <a href={legalLinks[token]} key={index} rel="noreferrer">{token}</a>
  );
}
