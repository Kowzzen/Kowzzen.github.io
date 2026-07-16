import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { isLocale } from '@/lib/content';

const homeCopy = {
  en: {
    eyebrow: 'LoopPocket for iPhone',
    title: 'Keep the sounds you want to hear again.',
    lead: 'Personal audio loops, always close.',
    availability: 'Coming soon on the App Store',
    features: [
      { label: 'Personal', title: 'Your loops, in one place.' },
      { label: 'Instant', title: 'Replay them anytime.' },
      { label: 'Private', title: 'Designed for your iPhone.' },
    ],
  },
  fr: {
    eyebrow: 'LoopPocket pour iPhone',
    title: 'Gardez les sons que vous voulez réécouter.',
    lead: 'Vos loops audio personnelles, toujours à portée de main.',
    availability: 'Bientôt sur l’App Store',
    features: [
      { label: 'Personnel', title: 'Vos loops au même endroit.' },
      { label: 'Instantané', title: 'Réécoutez-les quand vous voulez.' },
      { label: 'Privé', title: 'Pensé pour votre iPhone.' },
    ],
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === 'fr' ? 'Vos loops audio' : 'Personal audio loops',
    description: homeCopy[locale].lead,
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = homeCopy[locale];

  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p className="hero-lead">{content.lead}</p>
          <span className="store-badge"><span aria-hidden="true">●</span>{content.availability}</span>
        </div>
        <div className="preview-wrap" aria-label={locale === 'fr' ? 'Aperçu de LoopPocket' : 'LoopPocket preview'}>
          <div className="preview-glow" />
          <div className="app-preview">
            <img alt={locale === 'fr' ? 'Écran principal de LoopPocket' : 'LoopPocket main screen'} src="/app-preview.png" />
          </div>
        </div>
      </section>
      <section className="feature-strip" aria-label={locale === 'fr' ? 'Points forts' : 'Highlights'}>
        {content.features.map((feature) => (
          <article key={feature.label}>
            <p>{feature.label}</p>
            <h2>{feature.title}</h2>
          </article>
        ))}
      </section>
    </>
  );
}
