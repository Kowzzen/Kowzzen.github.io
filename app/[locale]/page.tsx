import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { HomeParallax } from '@/components/HomeParallax';
import { copy, isLocale, type Locale } from '@/lib/content';

const APP_STORE_URL = 'https://apps.apple.com/fr/app/looppocket-save-your-sounds/id6790957200?uo=4';

const homeCopy = {
  en: {
    skip: 'Skip to content',
    nav: { process: 'How it works', proof: 'Inside the app', download: 'App Store' },
    hero: {
      title: ['Keep the moment.', 'Lose the scroll.'],
      lead: 'Turn your audio files, videos and TikTok links into loops. Keep your favorite parts together and listen offline.',
    },
    process: {
      title: 'Make a loop in three steps.',
      lead: 'The sound you saved stops being buried in a feed. It becomes yours to replay.',
      steps: [
        { title: 'Bring it in', body: 'Choose an audio file or video, or paste a TikTok link.' },
        { title: 'Pick the moment', body: 'Trim a local file or keep the full sound from a link.' },
        { title: 'Press replay', body: 'Your loop is ready offline and in the background.' },
      ],
    },
    proof: [
      {
        title: 'The moment stays close.',
        body: 'Play it again and again without searching through the original video or returning to the feed.',
      },
      {
        title: 'A place for every mood.',
        body: 'Group loops into visual playlists, keep favorites close, and move between the sounds that fit right now.',
      },
    ],
    privacy: {
      title: 'Your sounds stay yours.',
      body: 'Listen without an account or ads. Your audio files stay on your device. You choose which links to share in Explore or back up privately.',
    },
    close: {
      title: 'That sound you keep looking for? Keep it once.',
      body: 'Import audio files for free, with no limit. You also get 10 free imports a week across videos and TikTok links.',
    },
    store: 'Download on the App Store',
  },
  fr: {
    skip: 'Aller au contenu',
    nav: { process: 'Comment ça marche', proof: 'Dans l’app', download: 'App Store' },
    hero: {
      title: ['Gardez le moment.', 'Oubliez le scroll.'],
      lead: 'Transformez vos fichiers audio, vidéos et liens TikTok en boucles. Retrouvez vos passages préférés et écoutez-les hors ligne.',
    },
    process: {
      title: 'Une boucle en trois gestes.',
      lead: 'Retrouvez le son que vous aimez sans parcourir tout votre fil.',
      steps: [
        { title: 'Importez', body: 'Choisissez un fichier audio, une vidéo ou collez un lien TikTok.' },
        { title: 'Gardez le moment', body: 'Découpez un fichier local ou gardez le son complet d’un lien.' },
        { title: 'Relancez', body: 'Écoutez votre boucle hors ligne, même en arrière-plan.' },
      ],
    },
    proof: [
      {
        title: 'Le bon moment reste proche.',
        body: 'Réécoutez-le encore et encore sans chercher la vidéo d’origine ni retourner dans le fil.',
      },
      {
        title: 'Une place pour chaque humeur.',
        body: 'Classez vos loops dans des playlists visuelles, gardez vos favoris proches et passez d’une ambiance à l’autre.',
      },
    ],
    privacy: {
      title: 'Vos sons restent à vous.',
      body: 'Écoutez sans compte et sans publicité. Vos fichiers audio restent sur votre appareil. Vous choisissez les liens à partager dans Explore ou à sauvegarder en privé.',
    },
    close: {
      title: 'Ce son que vous cherchez toujours ? Gardez-le une fois.',
      body: 'Importez gratuitement autant de fichiers audio que vous voulez. Vous avez aussi droit à 10 imports gratuits par semaine pour les vidéos et les liens TikTok réunis.',
    },
    store: 'Télécharger dans l’App Store',
  },
} as const;

const screenshotCards = [
  { file: '01-your-videos-your-loops.jpg', code: 'LP_01_LIBRARY.JPG', altEn: 'LoopPocket library with saved audio loops', altFr: 'Bibliothèque LoopPocket avec des loops audio sauvegardées' },
  { file: '02-copy-paste-play-on-repeat.jpg', code: 'LP_02_IMPORT.JPG', altEn: 'LoopPocket video and TikTok import screen', altFr: 'Écran d’import vidéo et TikTok de LoopPocket' },
  { file: '03-keep-the-best-part.jpg', code: 'LP_03_TRIM.JPG', altEn: 'LoopPocket screen for choosing the best part of a video', altFr: 'Écran LoopPocket pour choisir le meilleur passage d’une vidéo' },
] as const;

function AppleMark() {
  return (
    <svg aria-hidden="true" className="apple-mark" viewBox="0 0 24 24">
      <path d="M17.05 12.54c.02-2.25 1.84-3.33 1.92-3.38a4.1 4.1 0 0 0-3.23-1.75c-1.36-.14-2.68.82-3.37.82-.7 0-1.76-.81-2.9-.79a4.28 4.28 0 0 0-3.6 2.2c-1.57 2.72-.4 6.72 1.1 8.92.75 1.07 1.63 2.27 2.76 2.23 1.1-.05 1.52-.72 2.86-.72 1.32 0 1.7.72 2.85.69 1.19-.02 1.93-1.08 2.65-2.16a8.9 8.9 0 0 0 1.21-2.48 3.88 3.88 0 0 1-2.25-3.58Zm-2.2-6.57a3.93 3.93 0 0 0 .9-2.82 4 4 0 0 0-2.6 1.34 3.73 3.73 0 0 0-.92 2.71 3.3 3.3 0 0 0 2.62-1.23Z" />
    </svg>
  );
}

function StoreButton({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <a aria-label={label} className={`app-store-button${compact ? ' app-store-button--compact' : ''}`} href={APP_STORE_URL} rel="noreferrer" target="_blank">
      <AppleMark />
      <span>{label}</span>
      <svg aria-hidden="true" className="arrow-mark" viewBox="0 0 18 18">
        <path d="M4 9h9M9.5 4.5 14 9l-4.5 4.5" />
      </svg>
    </a>
  );
}

function LocaleLinks({ locale }: { locale: Locale }) {
  return (
    <div aria-label={locale === 'fr' ? 'Langue' : 'Language'} className="marketing-locales">
      <Link aria-current={locale === 'fr' ? 'page' : undefined} href="/fr" hrefLang="fr" lang="fr">FR</Link>
      <Link aria-current={locale === 'en' ? 'page' : undefined} href="/en" hrefLang="en" lang="en">EN</Link>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const content = homeCopy[locale];
  return {
    title: locale === 'fr' ? 'Gardez vos sons préférés' : 'Keep your favorite sounds',
    description: `${content.hero.lead} ${copy[locale].availability}`,
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = homeCopy[locale];

  return (
    <div className="home-page">
      <HomeParallax />
      <a className="skip-link" href="#main-content">{content.skip}</a>

      <nav aria-label={locale === 'fr' ? 'Navigation de la vitrine' : 'Showcase navigation'} className="marketing-nav">
        <Link className="marketing-brand" href={`/${locale}`}>
          <img alt="" height={36} src="/icon.png" width={36} />
          <span>LoopPocket</span>
        </Link>
        <div className="marketing-nav-links">
          <a href="#how-it-works">{content.nav.process}</a>
          <a href="#inside-the-app">{content.nav.proof}</a>
        </div>
        <div className="marketing-nav-actions">
          <LocaleLinks locale={locale} />
          <StoreButton compact label={content.nav.download} />
        </div>
      </nav>

      <div>
        <section className="marketing-hero">
          <div className="hero-message">
            <h1>{content.hero.title.map((line) => <span key={line}>{line}</span>)}</h1>
            <p>{content.hero.lead}</p>
            <StoreButton label={content.store} />
            <span className="availability"><i aria-hidden="true" />{copy[locale].availability}</span>
          </div>

          <div aria-label={locale === 'fr' ? 'Captures de LoopPocket sur iPhone' : 'LoopPocket screenshots on iPhone'} className="contact-sheet">
            {screenshotCards.map((card, index) => (
              <figure className={`contact-print contact-print--${index + 1}`} key={card.file}>
                <figcaption><span>{card.code}</span><span>0{index + 1} / 05</span></figcaption>
                <span aria-hidden="true" className="frame-edge">LOOPPOCKET / FRAME 0{index + 1} / 2026</span>
                <i aria-hidden="true" className="crop-triangle crop-triangle--top" />
                <i aria-hidden="true" className="crop-triangle crop-triangle--bottom" />
                <img
                  alt={locale === 'fr' ? card.altFr : card.altEn}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  height={2796}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  src={`/screenshots/${card.file}`}
                  width={1290}
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="process-section" id="how-it-works">
          <div className="section-heading">
            <h2>{content.process.title}</h2>
            <p>{content.process.lead}</p>
          </div>
          <div className="process-line" aria-hidden="true">
            <svg preserveAspectRatio="none" viewBox="0 0 1200 100">
              <path className="wave-shadow" d="M0 53C80 53 85 26 160 26s76 54 152 54 80-65 158-65 74 48 150 48 78-38 155-38 79 63 158 63 79-48 157-48 81 24 160 24" />
              <path className="wave-main" d="M0 53C80 53 85 26 160 26s76 54 152 54 80-65 158-65 74 48 150 48 78-38 155-38 79 63 158 63 79-48 157-48 81 24 160 24" />
            </svg>
          </div>
          <div className="process-steps">
            {content.process.steps.map((step, index) => (
              <article key={step.title}>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="proof-section" id="inside-the-app">
          <article className="proof-story proof-story--player">
            <figure className="proof-image proof-image--player">
              <figcaption><span>LP_04_PLAYER.JPG</span><span>04 / 05</span></figcaption>
              <span aria-hidden="true" className="frame-edge">LOOPPOCKET / FRAME 04 / 2026</span>
              <i aria-hidden="true" className="crop-triangle crop-triangle--top" />
              <i aria-hidden="true" className="crop-triangle crop-triangle--bottom" />
              <img alt={locale === 'fr' ? 'Lecteur LoopPocket en boucle' : 'LoopPocket repeat player'} height={2796} loading="lazy" src="/screenshots/04-play-it-again-and-again.jpg" width={1290} />
            </figure>
            <div className="proof-copy">
              <h2>{content.proof[0].title}</h2>
              <p>{content.proof[0].body}</p>
            </div>
          </article>

          <article className="proof-story proof-story--playlists">
            <div className="proof-copy">
              <h2>{content.proof[1].title}</h2>
              <p>{content.proof[1].body}</p>
            </div>
            <figure className="proof-image proof-image--playlists">
              <figcaption><span>LP_05_PLAYLISTS.JPG</span><span>05 / 05</span></figcaption>
              <span aria-hidden="true" className="frame-edge">LOOPPOCKET / FRAME 05 / 2026</span>
              <i aria-hidden="true" className="crop-triangle crop-triangle--top" />
              <i aria-hidden="true" className="crop-triangle crop-triangle--bottom" />
              <img alt={locale === 'fr' ? 'Playlists visuelles dans LoopPocket' : 'Visual playlists in LoopPocket'} height={2796} loading="lazy" src="/screenshots/05-one-mood-one-playlist.jpg" width={1290} />
            </figure>
          </article>
        </section>

        <section className="privacy-statement">
          <div className="privacy-mark" aria-hidden="true">
            <span />
            <span />
          </div>
          <h2>{content.privacy.title}</h2>
          <p>{content.privacy.body}</p>
        </section>

        <section className="final-cta">
          <div>
            <h2>{content.close.title}</h2>
            <p>{content.close.body}</p>
          </div>
          <StoreButton label={content.store} />
        </section>
      </div>

      <footer className="marketing-footer">
        <div>
          <strong>LoopPocket</strong>
          <span>{copy[locale].footer}</span>
        </div>
        <div>
          <Link href={`/${locale}/privacy`}>{locale === 'fr' ? 'Confidentialité' : 'Privacy'}</Link>
          <Link href={`/${locale}/terms`}>{locale === 'fr' ? 'Conditions' : 'Terms'}</Link>
          <Link href={`/${locale}/support`}>{copy[locale].nav.support}</Link>
          <Link href={`/${locale}/delete-account`}>{copy[locale].nav.deletion}</Link>
        </div>
      </footer>
    </div>
  );
}
