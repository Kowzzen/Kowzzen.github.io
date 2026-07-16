import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { copy, isLocale } from '@/lib/content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: copy[locale].support.title };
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
        <a className="primary-button" href="mailto:looppocketapp@gmail.com">{content.emailLabel}</a>
        <p className="updated">{content.emailHelp}</p>
      </header>
      <div className="support-columns">
        <section className="support-panel">
          <h2>{content.tipsTitle}</h2>
          <ul>{content.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </section>
        <section className="faq-list">
          <h2>{content.faqTitle}</h2>
          {content.faq.map((item) => (
            <details key={item.title}>
              <summary>{item.title}</summary>
              {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </details>
          ))}
        </section>
      </div>
    </article>
  );
}
