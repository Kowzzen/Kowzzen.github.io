export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const updatedAt = '16 juillet 2026';
export const updatedAtEn = 'July 16, 2026';

type Section = { title: string; paragraphs?: string[]; bullets?: string[] };

type SiteCopy = {
  languageName: string;
  nav: { home: string; privacy: string; terms: string; support: string };
  privacy: { title: string; intro: string; updated: string; sections: Section[] };
  terms: { title: string; intro: string; updated: string; sections: Section[] };
  support: {
    title: string;
    intro: string;
    emailLabel: string;
    emailHelp: string;
    tipsTitle: string;
    tips: string[];
    faqTitle: string;
    faq: Section[];
  };
  footer: string;
};
export const copy: Record<Locale, SiteCopy> = {
  fr: {
    languageName: 'Français',
    nav: { home: 'Accueil', privacy: 'Confidentialité', terms: 'Conditions', support: 'Assistance' },
    privacy: {
      title: 'Politique de confidentialité',
      intro: 'Cette politique explique simplement les données utilisées par LoopPocket et les choix disponibles.',
      updated: `Dernière mise à jour : ${updatedAt}`,
      sections: [
        {
          title: '1. Éditeur et contact',
          paragraphs: [
            'LoopPocket est publié indépendamment.',
            'Pour toute question relative à la confidentialité : looppocketapp@gmail.com.',
          ],
        },
        {
          title: '2. Données conservées sur l’iPhone',
          bullets: [
            'Aucun compte utilisateur n’est nécessaire.',
            'Vos loops, fichiers audio, images, titres et playlists sont conservés localement sur votre iPhone.',
            'LoopPocket ne propose pas de sauvegarde cloud de ces médias.',
            'Vous pouvez supprimer vos loops dans l’app ou supprimer toutes les données locales en désinstallant LoopPocket.',
          ],
        },
        {
          title: '3. Services externes et permissions',
          paragraphs: [
            'Selon la fonction utilisée, LoopPocket peut transmettre un lien TikTok au service nécessaire à l’import, une signature audio à ShazamKit pour rechercher un morceau, ou les informations d’achat nécessaires à Apple et RevenueCat.',
            'LoopPocket accède à Photos ou au presse-papiers seulement lorsque vous utilisez la fonction correspondante et selon les autorisations proposées par iOS.',
            'LoopPocket ne vend pas vos données et n’utilise pas ces services pour la publicité ou le suivi entre applications.',
          ],
        },
        {
          title: '4. Achats et assistance',
          paragraphs: [
            'Les achats sont facturés par Apple. LoopPocket ne reçoit jamais votre numéro de carte bancaire. RevenueCat traite uniquement les informations nécessaires à la validation et à la restauration des achats.',
            'Si vous écrivez à looppocketapp@gmail.com, votre adresse email et votre message sont utilisés uniquement pour répondre à votre demande.',
          ],
        },
        {
          title: '5. Vos choix et vos droits',
          paragraphs: [
            'Vous pouvez retirer les permissions de LoopPocket dans les réglages iOS.',
            'Vous pouvez demander l’accès, la correction ou la suppression de données liées au support ou aux achats en écrivant à looppocketapp@gmail.com.',
            'Si vous résidez en France, vous pouvez également contacter la CNIL sur cnil.fr.',
          ],
        },
        {
          title: '6. Site et mises à jour',
          paragraphs: [
            'Ce site n’utilise ni publicité, ni analytics, ni formulaire de suivi.',
            'Cette politique peut évoluer avec LoopPocket. Sa date de mise à jour sera modifiée lorsque cela sera nécessaire.',
          ],
        },
      ],
    },
    terms: {
      title: 'Conditions d’utilisation',
      intro: 'Ces conditions présentent les règles essentielles d’utilisation de LoopPocket.',
      updated: `Dernière mise à jour : ${updatedAt}`,
      sections: [
        {
          title: '1. Éditeur et acceptation',
          paragraphs: [
            'LoopPocket est publié indépendamment. Contact : looppocketapp@gmail.com.',
            'En utilisant LoopPocket, vous acceptez ces conditions.',
          ],
        },
        {
          title: '2. Utilisation personnelle',
          paragraphs: [
            'Utilisez uniquement des médias que vous possédez ou que vous êtes autorisé à utiliser.',
            'Vous restez responsable du respect du droit d’auteur, du droit à l’image et des conditions des services tiers.',
            'LoopPocket ne doit pas être utilisé pour partager illégalement, contourner une restriction ou republier le contenu d’autrui sans autorisation.',
          ],
        },
        {
          title: '3. Licence',
          paragraphs: [
            'Vous recevez une licence personnelle, limitée, non exclusive et non transférable pour utiliser LoopPocket sur vos appareils Apple autorisés.',
            'Le nom, le code, le design et les éléments originaux de LoopPocket restent protégés.',
          ],
        },
        {
          title: '4. Achats',
          paragraphs: [
            'Les offres, prix, durées et éventuels essais sont ceux affichés par Apple au moment de l’achat.',
            'Les abonnements se renouvellent automatiquement sauf annulation dans votre compte Apple. La restauration des achats est disponible dans LoopPocket.',
          ],
        },
        {
          title: '5. Disponibilité et contact',
          paragraphs: [
            'Certaines fonctions dépendent d’Apple ou de services tiers et peuvent être temporairement indisponibles. Les droits impératifs des consommateurs restent applicables.',
            'LoopPocket n’est pas affilié à TikTok. Pour toute question : looppocketapp@gmail.com.',
            'Les conditions standard de licence Apple sont disponibles sur apple.com/legal/internet-services/itunes/dev/stdeula/.',
          ],
        },
      ],
    },
    support: {
      title: 'Assistance LoopPocket',
      intro: 'Une question sur un import, un achat ou vos données locales ? Écrivez-nous directement.',
      emailLabel: 'Contacter le support',
      emailHelp: 'Réponse visée sous 5 jours ouvrés. N’envoyez pas de média personnel sauf demande explicite du support.',
      tipsTitle: 'Pour nous aider à répondre',
      tips: [
        'Indiquez le modèle d’iPhone et la version d’iOS.',
        'Indiquez la version de LoopPocket visible dans Réglages.',
        'Décrivez les étapes et le message affiché, sans joindre votre vidéo ou audio.',
        'Pour un achat, utilisez d’abord « Restaurer les achats » dans Réglages.',
      ],
      faqTitle: 'Questions fréquentes',
      faq: [
        { title: 'Où sont mes loops ?', paragraphs: ['Ils sont stockés dans l’espace privé de LoopPocket sur cet iPhone. LoopPocket ne possède pas de sauvegarde cloud.'] },
        { title: 'Comment supprimer mes données ?', paragraphs: ['Supprimez individuellement les loops dans l’app. Pour supprimer toutes les données locales, supprimez LoopPocket depuis iOS.'] },
        { title: 'Pourquoi un lien TikTok peut échouer ?', paragraphs: ['La vidéo peut être privée, supprimée ou restreinte, ou un service tiers peut être temporairement indisponible.'] },
        { title: 'Comment gérer mon abonnement ?', paragraphs: ['Ouvrez Réglages dans LoopPocket puis « Gérer l’abonnement », ou utilisez les réglages Abonnements de votre compte Apple.'] },
      ],
    },
    footer: 'LoopPocket est une application indépendante.',
  },
  en: {
    languageName: 'English',
    nav: { home: 'Home', privacy: 'Privacy', terms: 'Terms', support: 'Support' },
    privacy: {
      title: 'Privacy Policy',
      intro: 'This policy simply explains the data used by LoopPocket and the choices available to you.',
      updated: `Last updated: ${updatedAtEn}`,
      sections: [
        {
          title: '1. Publisher and contact',
          paragraphs: [
            'LoopPocket is independently published.',
            'For privacy questions or requests: looppocketapp@gmail.com.',
          ],
        },
        {
          title: '2. Data stored on your iPhone',
          bullets: [
            'No user account is required.',
            'Your loops, audio files, images, titles and playlists are stored locally on your iPhone.',
            'LoopPocket does not provide cloud backup for this media.',
            'You can delete loops in the app or remove all local data by uninstalling LoopPocket.',
          ],
        },
        {
          title: '3. External services and permissions',
          paragraphs: [
            'Depending on the feature you use, LoopPocket may send a TikTok link to the service needed for import, an audio signature to ShazamKit to identify a track, or purchase information required by Apple and RevenueCat.',
            'LoopPocket accesses Photos or clipboard content only when you use the related feature and according to the permissions offered by iOS.',
            'LoopPocket does not sell your data or use these services for advertising or cross-app tracking.',
          ],
        },
        {
          title: '4. Purchases and support',
          paragraphs: [
            'Apple processes payments. LoopPocket never receives your payment card number. RevenueCat processes only the information needed to validate and restore purchases.',
            'If you email looppocketapp@gmail.com, your email address and message are used only to answer your request.',
          ],
        },
        {
          title: '5. Your choices and rights',
          paragraphs: [
            'You can withdraw LoopPocket permissions in iOS Settings.',
            'You may request access, correction or deletion of data related to support or purchases by emailing looppocketapp@gmail.com.',
            'If you are in France, you may also contact the CNIL at cnil.fr.',
          ],
        },
        {
          title: '6. Website and updates',
          paragraphs: [
            'This website uses no advertising, analytics or tracking forms.',
            'This policy may change with LoopPocket. The update date will be revised whenever necessary.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      intro: 'These terms set out the essential rules for using LoopPocket.',
      updated: `Last updated: ${updatedAtEn}`,
      sections: [
        {
          title: '1. Publisher and acceptance',
          paragraphs: [
            'LoopPocket is independently published. Contact: looppocketapp@gmail.com.',
            'By using LoopPocket, you agree to these terms.',
          ],
        },
        {
          title: '2. Personal use',
          paragraphs: [
            'Use only media that you own or are authorized to use.',
            'You remain responsible for copyright, image rights and the terms of third-party services.',
            'LoopPocket must not be used for illegal sharing, bypassing restrictions or reposting another person’s content without permission.',
          ],
        },
        {
          title: '3. Licence',
          paragraphs: [
            'You receive a personal, limited, non-exclusive and non-transferable licence to use LoopPocket on your authorized Apple devices.',
            'The LoopPocket name, code, design and original app elements remain protected.',
          ],
        },
        {
          title: '4. Purchases',
          paragraphs: [
            'Products, prices, durations and any trial eligibility are those displayed by Apple at the time of purchase.',
            'Subscriptions renew automatically unless cancelled through your Apple account. Purchase restoration is available in LoopPocket.',
          ],
        },
        {
          title: '5. Availability and contact',
          paragraphs: [
            'Some features depend on Apple or third-party services and may occasionally be unavailable. Mandatory consumer rights continue to apply.',
            'LoopPocket is not affiliated with TikTok. Questions: looppocketapp@gmail.com.',
            'Apple’s standard licence terms are available at apple.com/legal/internet-services/itunes/dev/stdeula/.',
          ],
        },
      ],
    },
    support: {
      title: 'LoopPocket Support',
      intro: 'Questions about an import, purchase or local data? Email us directly.',
      emailLabel: 'Contact support',
      emailHelp: 'Target response time: 5 business days. Do not send personal media unless support explicitly requests it.',
      tipsTitle: 'Help us answer',
      tips: [
        'Include your iPhone model and iOS version.',
        'Include the LoopPocket version shown in Settings.',
        'Describe the steps and displayed message without attaching video or audio.',
        'For purchase issues, try “Restore Purchases” in Settings first.',
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { title: 'Where are my loops?', paragraphs: ['They are stored in LoopPocket’s private space on this iPhone. LoopPocket has no cloud backup.'] },
        { title: 'How do I delete my data?', paragraphs: ['Delete individual loops in the app. To remove all local data, delete LoopPocket from iOS.'] },
        { title: 'Why can a TikTok link fail?', paragraphs: ['The video may be private, deleted or restricted, or a third-party service may be temporarily unavailable.'] },
        { title: 'How do I manage my subscription?', paragraphs: ['Open LoopPocket Settings and choose “Manage subscription”, or use the Subscriptions settings of your Apple account.'] },
      ],
    },
    footer: 'LoopPocket is an independent app.',
  },
};
