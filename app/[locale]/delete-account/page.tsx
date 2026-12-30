import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { SubscriptionLinks } from '@/components/SubscriptionLinks';
import { copy, isLocale, retention } from '@/lib/content';

const deletion = {
  fr: {
    title: 'Supprimer mon compte ou mes données',
    intro: 'Vous pouvez demander la suppression de votre compte LoopPocket ou de certaines données par e-mail, même si vous avez désinstallé l’app.',
    instructions: 'Précisez ce que vous souhaitez supprimer et indiquez votre pseudo LoopPocket si vous en avez un. Nous pourrons vous demander de confirmer que le compte vous appartient.',
    subject: 'LoopPocket – Demande de suppression',
    safety: 'N’envoyez jamais de mot de passe ni de code de connexion.',
    accountTitle: 'Supprimer tout le compte',
    account: 'Vous pouvez aussi le faire dans l’app depuis Réglages → Compte. La suppression retire votre profil, vos publications, vos propositions et leurs images, vos votes, vos suivis et votre sauvegarde privée.',
    kept: 'Les communautés déjà ouvertes et les contributions des autres membres restent disponibles. Les fichiers stockés sur votre appareil et les copies enregistrées par d’autres personnes restent sur leurs appareils respectifs.',
    partialTitle: 'Garder le compte et supprimer certaines données',
    partial: [
      'Pour retirer un son ou une playlist d’Explore, ouvrez Mes publications.',
      'Pour effacer la sauvegarde privée de vos liens, ouvrez la rubrique de sauvegarde dans Compte, même si votre accès Unlimited a expiré.',
      'Pour effacer un fichier local, supprimez-le de votre bibliothèque sur l’appareil concerné. Cela ne retire pas sa publication.',
    ],
    billingTitle: 'Abonnement Unlimited',
    billing: 'La suppression du compte ou de l’app ne résilie pas votre abonnement. Pour arrêter le renouvellement, utilisez la boutique où vous avez souscrit.',
    retentionTitle: 'Données conservées après la suppression',
  },
  en: {
    title: 'Delete my account or data',
    intro: 'You can request deletion of your LoopPocket account or specific data by email, even if you have uninstalled the app.',
    instructions: 'Tell us what you want to delete and include your LoopPocket username if you have one. We may ask you to verify that the account belongs to you.',
    subject: 'LoopPocket – Deletion request',
    safety: 'Never send a password or a sign-in code.',
    accountTitle: 'Delete your entire account',
    account: 'You can also do this in the app under Settings → Account. Deletion removes your profile, posts, proposals and their images, votes, community follows and private backup.',
    kept: 'Existing communities and other members’ contributions stay available. Files stored on your device and copies saved by others remain on those devices.',
    partialTitle: 'Keep your account and delete selected data',
    partial: [
      'To remove a sound or playlist from Explore, open My posts.',
      'To delete your private link backup, open the backup section under Account. You can do this even after Unlimited expires.',
      'To delete a local file, remove it from the library on that device. Its public post stays online.',
    ],
    billingTitle: 'Unlimited subscriptions',
    billing: 'Deleting your account or uninstalling the app does not cancel your subscription. To stop renewal, use the store where you subscribed.',
    retentionTitle: 'Data kept after deletion',
  },
};

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, intro } = deletion[locale];
  return { title, description: intro };
}

export default async function DeleteAccountPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = deletion[locale];
  const email = 'looppocketapp@gmail.com';

  return (
    <article className="legal-page deletion-page">
      <header className="legal-hero">
        <p className="eyebrow">LoopPocket</p>
        <h1>{content.title}</h1>
        <p className="legal-intro">{content.intro}</p>
        <a className="primary-button" href={`mailto:${email}?subject=${encodeURIComponent(content.subject)}`}>
          {email}
        </a>
        <p className="request-instructions">{content.instructions}</p>
        <p className="request-safety">{content.safety}</p>
      </header>
      <div className="legal-content">
        <section>
          <h2>{content.accountTitle}</h2>
          <p>{content.account}</p>
          <p>{content.kept}</p>
        </section>
        <section id="data">
          <h2>{content.partialTitle}</h2>
          <ul>{content.partial.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h2>{content.billingTitle}</h2>
          <p>{content.billing}</p>
          <SubscriptionLinks locale={locale} />
        </section>
        <section>
          <h2>{content.retentionTitle}</h2>
          <p>{retention[locale]}</p>
          <Link href={`/${locale}/privacy`}>{copy[locale].privacy.title}</Link>
        </section>
      </div>
    </article>
  );
}
