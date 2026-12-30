import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { SubscriptionLinks } from '@/components/SubscriptionLinks';
import { copy, isLocale } from '@/lib/content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, intro } = copy[locale].support;
  return { title, description: intro };
}

export default async function SupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = copy[locale].support;
  return (
    <article className="legal-page support-page">
      <header className="legal-hero">
        <p className="eyebrow">LoopPocket</p>
        <h1>{content.title}</h1>
        <p className="legal-intro">{content.intro}</p>
        <div className="support-actions">
          <a className="primary-button" href="mailto:looppocketapp@gmail.com">{content.emailLabel}</a>
          <Link className="account-link" href={`/${locale}/delete-account`}>{copy[locale].nav.deletion}</Link>
        </div>
        <p className="updated">{content.emailHelp}</p>
      </header>
      <div className="support-columns">
        <section className="support-panel">
          <h2>{content.tipsTitle}</h2>
          <ul>{content.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </section>
        <section className="faq-list">
          <h2>{content.faqTitle}</h2>
          <details>
            <summary>{locale === 'fr' ? 'LoopPocket est-elle disponible sur Android ?' : 'Is LoopPocket available on Android?'}</summary>
            <p>{copy[locale].availability}</p>
          </details>
          {content.faq.map((item) => (
            <details key={item.title}>
              <summary>{item.title}</summary>
              {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {item.action === 'subscriptions' && <SubscriptionLinks locale={locale} />}
              {item.action === 'deletion' && <Link className="account-link" href={`/${locale}/delete-account`}>{copy[locale].nav.deletion}</Link>}
            </details>
          ))}
        </section>
      </div>
    </article>
  );
}
