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
      "title": "Politique de confidentialité",
      "intro": "Vos sons restent sur votre iPhone. Cette politique explique les données utilisées pour faire fonctionner et améliorer LoopPocket.",
      "updated": "Dernière mise à jour : 1 décembre 2026",
      "sections": [
        {
          "title": "1. Votre bibliothèque",
          "paragraphs": [
            "Aucun compte à créer n’est nécessaire. Vos loops, fichiers audio, images, titres et playlists sont enregistrés sur votre iPhone. LoopPocket ne sauvegarde pas cette bibliothèque sur ses serveurs.",
            "Vous pouvez supprimer vos loops dans l’app. Désinstaller LoopPocket supprime les données locales de l’app."
          ]
        },
        {
          "title": "2. Données utilisées par l’app",
          "bullets": [
            "Un identifiant technique et les informations sur vos imports servent à gérer votre limite d’imports et votre bonus feedback.",
            "Les informations d’achat et votre statut Unlimited servent à activer et restaurer votre accès. Apple traite les paiements ; LoopPocket ne reçoit pas votre numéro de carte bancaire.",
            "Des événements d’usage, comme les étapes de découverte de l’app, les imports ou les lectures, nous aident à améliorer LoopPocket. Les diagnostics d’erreur et les informations techniques, notamment sur l’appareil et la connexion, nous aident à corriger les problèmes.",
            "Si vous nous contactez par e-mail, nous recevons votre adresse et le contenu de votre message pour traiter votre demande."
          ]
        },
        {
          "title": "3. Imports, permissions et prestataires",
          "paragraphs": [
            "Les liens que vous choisissez d’importer sont transmis aux services nécessaires pour récupérer leur contenu. La lecture de contenus externes peut également transmettre des informations de connexion à leur fournisseur. La reconnaissance d’un morceau utilise une signature audio envoyée au service Apple correspondant.",
            "L’accès à Photos et au presse-papiers intervient lorsque vous utilisez la fonction concernée, selon les permissions iOS.",
            "Nous utilisons des prestataires pour l’hébergement, les achats, les statistiques et les diagnostics. Selon le service, les données peuvent être traitées en dehors de votre pays, notamment en Europe ou aux États-Unis.",
            "Nous ne vendons pas vos données et ne les utilisons pas pour de la publicité ciblée ou du suivi publicitaire entre applications."
          ]
        },
        {
          "title": "4. Conservation et vos choix",
          "paragraphs": [
            "Votre bibliothèque locale reste disponible jusqu’à sa suppression. La durée de conservation des données traitées par nos services et prestataires dépend de leur utilité pour le fonctionnement, l’assistance et la correction des erreurs, ainsi que des obligations légales applicables.",
            "Vous pouvez gérer les permissions dans les réglages iOS. Pour demander l’accès, la correction ou la suppression de données vous concernant, ou vous opposer à leur utilisation lorsque ce droit s’applique, écrivez à looppocketapp@gmail.com. Une suppression ne résilie pas un abonnement Apple : celui-ci se gère dans les réglages de votre compte Apple."
          ]
        },
        {
          "title": "5. Contact et mises à jour",
          "paragraphs": [
            "LoopPocket est publié indépendamment. Pour toute question de confidentialité : looppocketapp@gmail.com. Vous pouvez également contacter votre autorité de protection des données, notamment la CNIL en France (cnil.fr).",
            "Ce site n’ajoute ni publicité ni outil de mesure d’audience. Son hébergeur peut traiter les données de connexion nécessaires à son fonctionnement. Cette politique est mise à jour lorsque nos pratiques évoluent."
          ]
        }
      ]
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
      "title": "Privacy Policy",
      "intro": "Your sounds stay on your iPhone. This policy explains the data used to operate and improve LoopPocket.",
      "updated": "Last updated: December 1, 2026",
      "sections": [
        {
          "title": "1. Your library",
          "paragraphs": [
            "You do not need to create an account. Your loops, audio files, images, titles and playlists are stored on your iPhone. LoopPocket does not back up this library on its servers.",
            "You can delete loops in the app. Uninstalling LoopPocket removes the app’s local data."
          ]
        },
        {
          "title": "2. Data used by the app",
          "bullets": [
            "A technical identifier and information about your imports are used to manage your import allowance and feedback bonus.",
            "Purchase information and your Unlimited status are used to activate and restore access. Apple processes payments; LoopPocket does not receive your payment card number.",
            "Usage events, such as onboarding steps, imports and playback, help us improve LoopPocket. Error diagnostics and technical information, including device and connection information, help us fix problems.",
            "If you contact us by email, we receive your address and message to handle your request."
          ]
        },
        {
          "title": "3. Imports, permissions and service providers",
          "paragraphs": [
            "Links you choose to import are sent to the services needed to retrieve their content. Playing external content may also send connection information to its provider. Track recognition uses an audio signature sent to the relevant Apple service.",
            "Photos and clipboard access occur when you use the relevant feature, subject to iOS permissions.",
            "We use service providers for hosting, purchases, analytics and diagnostics. Depending on the service, data may be processed outside your country, including in Europe or the United States.",
            "We do not sell your data or use it for targeted advertising or advertising tracking across apps."
          ]
        },
        {
          "title": "4. Retention and your choices",
          "paragraphs": [
            "Your local library remains available until you delete it. Retention of data processed by our services and providers depends on its purpose for operating the app, providing support and fixing errors, as well as applicable legal obligations.",
            "You can manage permissions in iOS Settings. To request access, correction or deletion of data about you, or object to its use where applicable, email looppocketapp@gmail.com. Deletion does not cancel an Apple subscription; manage it in your Apple account settings."
          ]
        },
        {
          "title": "5. Contact and updates",
          "paragraphs": [
            "LoopPocket is independently published. For privacy questions: looppocketapp@gmail.com. You can also contact your data protection authority, including the CNIL in France (cnil.fr).",
            "This website adds no advertising or audience analytics tools. Its hosting provider may process connection data needed to operate the site. We update this policy when our practices change."
          ]
        }
      ]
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

