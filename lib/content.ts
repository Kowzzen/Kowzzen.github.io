export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const updatedAt = '21 décembre 2026';
export const updatedAtEn = 'December 21, 2026';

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
      intro: 'Vos fichiers audio et vidéo restent sur votre iPhone. À partir de la version 1.2.0, vous pouvez aussi utiliser un compte, sauvegarder des liens en privé ou en publier dans Explore. Ces fonctions sont facultatives.',
      updated: `Mise à jour le ${updatedAt}`,
      sections: [
        {
          title: '1. Votre bibliothèque sur l’iPhone',
          paragraphs: [
            'Vous pouvez créer et écouter des loops sans vous connecter. LoopPocket conserve vos fichiers, vos découpages et vos pochettes personnelles sur cet appareil. Vous choisissez les médias à importer depuis Photos, Fichiers ou le menu de partage. Avec votre autorisation, l’app peut aussi retrouver la dernière vidéo enregistrée après un partage.',
            'Pour coller un lien, LoopPocket lit le texte du presse-papiers à votre demande et en extrait le lien TikTok compatible. L’app peut reprendre un import que vous avez lancé depuis le menu de partage.',
          ],
        },
        {
          title: '2. Session et compte',
          paragraphs: [
            'Supabase héberge les données du service et gère les connexions. Même en mode invité, un identifiant technique nous permet de compter les imports, de gérer le bonus et de prévenir les abus.',
            'Vous pouvez associer votre session à Apple ou Google pour retrouver votre compte. Le fournisseur communique un identifiant et peut transmettre une adresse e-mail, y compris une adresse relais Apple. Google peut aussi fournir le nom et l’adresse de la photo de profil. Ces informations peuvent être conservées avec la connexion. Vos publications affichent votre pseudonyme LoopPocket. Votre adresse e-mail de connexion reste privée.',
          ],
        },
        {
          title: '3. Ce que vous partagez dans Explore',
          bullets: [
            'Un son publié affiche son lien TikTok, son titre, l’artiste renseigné et votre pseudonyme dans les communautés choisies. Pour une playlist, son nom et les sons partagés sont également publics. Ces sons peuvent apparaître séparément dans la communauté.',
            'Les aperçus utilisent des miniatures des sources publiques. La pochette de la playlist publique est composée à partir de ces miniatures. Votre pochette personnelle reste sur votre iPhone.',
            'Quand vous proposez une communauté, son nom, sa description éventuelle et l’image que vous sélectionnez sont envoyés pour modération. Après validation, la proposition et son image peuvent être visibles dans l’app. Une communauté ouverte peut reprendre cette image.',
            'Nous associons à votre compte les votes, suivis, blocages, signalements et actions d’import depuis Explore pour organiser votre fil, éviter les doublons et traiter les abus. Les modérateurs peuvent lire le motif d’un signalement.',
          ],
        },
        {
          title: '4. Notifications après un vote',
          paragraphs: [
            'Si vous maintenez votre vote, vous suivez automatiquement la communauté à son ouverture, sauf si vous avez atteint la limite de communautés suivies. Vous pouvez retirer votre vote avant l’ouverture ou vous désabonner ensuite.',
            'Si vous autorisez les notifications, nous associons à votre compte un jeton de notification et votre langue. Expo et Apple utilisent les informations nécessaires pour vous avertir de l’ouverture. Vous pouvez retirer cette autorisation dans les réglages de notifications de l’iPhone.',
          ],
        },
        {
          title: '5. Sauvegarde privée des liens',
          paragraphs: [
            'Avec Unlimited, vous pouvez sauvegarder vos liens TikTok compatibles manuellement ou automatiquement. Supabase conserve avec votre compte les liens, les titres, les favoris, la visibilité des sons dans la bibliothèque, les noms des playlists et les dates d’ajout. Cette sauvegarde reste privée. Elle ne contient ni fichier audio ou vidéo, ni pochette personnelle.',
            'Une restauration nécessite une connexion, un accès Unlimited actif et des sources encore disponibles. Désactiver la sauvegarde automatique, désinstaller l’app ou laisser expirer Unlimited ne supprime pas la copie existante. Vous pouvez l’effacer dans Compte → Sauvegarde des liens, même après expiration.',
          ],
        },
        {
          title: '6. Liens externes et reconnaissance musicale',
          paragraphs: [
            'Pour afficher un aperçu, importer, restaurer ou récupérer une miniature, LoopPocket peut communiquer le lien ou l’identifiant du contenu à TikTok, à TikWM et à leurs services de diffusion. Lors d’une connexion directe, ces services reçoivent aussi des données techniques, dont l’adresse IP. Leurs propres règles de confidentialité s’appliquent.',
            'Pour identifier un son, LoopPocket crée sur l’iPhone une empreinte acoustique et l’envoie à ShazamKit, le service de reconnaissance d’Apple. Le fichier audio reste sur l’appareil. L’app peut enregistrer localement le titre et l’artiste trouvés.',
          ],
        },
        {
          title: '7. Achats et assistance',
          paragraphs: [
            'Apple traite les paiements. Apple et RevenueCat traitent les identifiants d’achat, les produits, les justificatifs de transaction et l’état de l’abonnement. Nous associons le droit Unlimited à votre session ou à votre compte pour activer ou restaurer votre accès. LoopPocket ne reçoit pas votre numéro de carte.',
            'Si vous nous écrivez, nous utilisons votre adresse, votre message et les pièces jointes pour traiter votre demande. Évitez les fichiers personnels et ne communiquez jamais de mot de passe.',
          ],
        },
        {
          title: '8. Utilisation et diagnostics',
          paragraphs: [
            'Nous utilisons PostHog pour comprendre quelles étapes posent problème. La mesure est active par défaut dans les versions distribuées et respecte les refus déjà enregistrés. Les événements peuvent concerner l’ouverture de l’app, les étapes du démarrage, les imports, la lecture et les achats, avec un identifiant technique. Nous n’envoyons à PostHog ni le contenu de vos réponses, ni les liens, titres ou fichiers de votre bibliothèque. L’enregistrement de session est désactivé.',
            'Sentry reçoit des rapports de panne et des données techniques sur l’app, l’appareil et les erreurs pour nous aider à les corriger. LoopPocket ne vend pas vos données et ne les utilise pas pour vous suivre à des fins publicitaires sur d’autres apps ou sites.',
          ],
        },
        {
          title: '9. Pourquoi nous traitons ces données',
          paragraphs: [
            'Nous traitons les données nécessaires aux fonctions que vous demandez pour fournir le service et exécuter les achats. Nous nous appuyons sur notre intérêt légitime à protéger le service, modérer les abus, répondre aux demandes et améliorer la fiabilité et l’ergonomie de l’app, ainsi que sur les obligations légales applicables. Vous choisissez les accès à Photos et aux notifications dans iOS.',
            'Les prestataires mentionnés ici peuvent traiter des données en dehors de l’Espace économique européen. Écrivez-nous pour connaître les destinations et les garanties applicables à ces transferts.',
          ],
        },
        {
          title: '10. Conservation et suppression',
          bullets: [
            'Supprimez vos fichiers locaux dans la bibliothèque ou en désinstallant l’app. Pour retirer une publication, utilisez Mes publications. Supprimer le son sur votre iPhone ne retire pas sa publication. Les copies déjà importées par d’autres personnes restent sur leurs appareils.',
            'Dans Réglages → Compte, vous pouvez supprimer votre compte. Cette action retire votre profil, vos publications, vos propositions et leurs images associées, vos votes, vos suivis et votre sauvegarde privée. Les communautés ouvertes et les contributions des autres membres restent disponibles. Les fichiers locaux et l’abonnement Apple se gèrent séparément.',
            'Si vous utilisez Apple, l’app peut vous demander de confirmer votre identité pour révoquer l’autorisation. Si la révocation échoue, l’app vous indique comment la retirer dans les réglages Apple.',
            'Nous gardons les données nécessaires au compte jusqu’à leur retrait ou à sa suppression. Certaines traces techniques liées aux quotas et à la prévention des abus peuvent subsister. Les signalements, échanges d’assistance et justificatifs utiles peuvent être conservés le temps de résoudre un litige ou de respecter les obligations légales. Les délais des prestataires s’appliquent à leurs propres journaux. Les enregistrements techniques des événements d’achat et des tâches de notification terminées sont purgés après 30 jours lors des traitements suivants. Cela n’efface pas votre historique d’achats chez Apple.',
          ],
        },
        {
          title: '11. Ce site et vos droits',
          paragraphs: [
            'Ce site est hébergé par GitHub Pages. GitHub enregistre notamment l’adresse IP des visiteurs pour sécuriser le service. LoopPocket n’ajoute à ces pages ni publicité ni outil de mesure d’audience.',
            'LoopPocket est responsable des traitements décrits pour son service. Pour accéder à vos données, les rectifier, demander leur effacement, leur limitation ou leur portabilité, vous opposer à un traitement ou retirer un consentement lorsque ces droits s’appliquent, écrivez à looppocketapp@gmail.com. Vous pouvez aussi saisir votre autorité de contrôle, notamment la CNIL en France.',
            'Cette page indique la date de la dernière mise à jour. Si une fonction n’est pas disponible dans votre version, les traitements propres à cette fonction ne s’appliquent pas à votre utilisation.',
          ],
        },
      ],
    },
    terms: {
      title: 'Conditions d’utilisation',
      intro: 'LoopPocket vous permet de créer et d’écouter des loops sur votre iPhone. Les règles de partage et de sauvegarde s’appliquent si vous utilisez ces fonctions à partir de la version 1.2.0.',
      updated: `Mise à jour le ${updatedAt}`,
      sections: [
        {
          title: '1. Utilisation de LoopPocket',
          paragraphs: [
            'LoopPocket est une application indépendante. En utilisant l’app, vous acceptez ces conditions et les règles de licence applicables de l’App Store. Consultez la licence standard d’Apple.',
            'Vous pouvez utiliser l’app à titre personnel sur vos appareils Apple autorisés. Cette licence est limitée, non exclusive et non transférable, sous réserve des règles d’Apple et des droits que la loi vous garantit. Les éléments originaux de LoopPocket restent protégés.',
          ],
        },
        {
          title: '2. Médias et droits des créateurs',
          paragraphs: [
            'Importez, modifiez et partagez uniquement les contenus que vous possédez ou que vous êtes autorisé à utiliser de cette façon. Respectez le droit d’auteur, le droit à l’image, la vie privée et les règles des services sources. La présence d’un lien dans Explore ne vous donne aucun droit sur l’œuvre.',
            'Ne contournez pas les restrictions d’accès et ne diffusez pas de contenus sans autorisation. Les liens externes dépendent de leurs sources et peuvent cesser de fonctionner. LoopPocket n’est affilié ni à TikTok, ni à TikWM, ni à Apple.',
          ],
        },
        {
          title: '3. Compte et publications',
          paragraphs: [
            'La bibliothèque fonctionne en mode invité. Pour voter, proposer une communauté ou publier, connectez-vous avec Apple ou Google et choisissez un pseudonyme respectueux. Protégez votre compte et signalez-nous toute utilisation non autorisée.',
            'Avant de publier, vérifiez les titres, les liens et les communautés sélectionnées. Votre pseudonyme accompagne vos publications. Les sons d’une playlist publique peuvent aussi apparaître dans les sons de la communauté. Une image proposée pour une communauté peut être rendue publique après modération.',
            'Vous gardez vos droits sur vos contributions. Vous autorisez LoopPocket, sans exclusivité, à les héberger, à créer les miniatures nécessaires et à les afficher pour assurer le fonctionnement du service. Vous pouvez retirer vos publications dans Mes publications. Les copies déjà enregistrées par d’autres personnes peuvent subsister.',
          ],
        },
        {
          title: '4. Sécurité et modération',
          paragraphs: [
            'Le harcèlement, les menaces, les propos haineux, l’exploitation de mineurs, les contenus sexuels explicites, la violence graphique, le spam, l’usurpation d’identité et la divulgation de données privées sont interdits. Ces règles valent aussi pour les pseudonymes, les images et les liens.',
            'Nous examinons les propositions avant leur publication. Même lorsque le seuil de votes est atteint, l’ouverture de la communauté reste soumise à une décision de modération.',
            'Utilisez les options du contenu pour le signaler ou bloquer un membre. Pour signaler une atteinte à vos droits ou contester une décision, écrivez à looppocketapp@gmail.com en précisant la communauté, le lien ou le titre et le motif.',
            'Nous examinons les signalements et pouvons refuser une proposition, retirer une contribution ou restreindre l’accès aux communautés en cas de manquement.',
          ],
        },
        {
          title: '5. Imports et sauvegarde des liens',
          paragraphs: [
            'La formule gratuite inclut un nombre limité d’imports par semaine. Consultez le compteur dans l’app. Ne contournez pas les limites et n’automatisez pas des demandes qui perturbent le service.',
            'La sauvegarde facultative Unlimited conserve les liens compatibles et leur organisation. Les fichiers audio, vidéos et pochettes personnelles restent sur votre iPhone. Conservez une copie des fichiers importants. Une restauration nécessite un accès Unlimited actif et dépend de la disponibilité des sources.',
          ],
        },
        {
          title: '6. Achats et abonnements',
          paragraphs: [
            'Apple affiche le prix, la durée et les conditions de tout essai avant votre achat. Les abonnements se renouvellent automatiquement, sauf résiliation dans les réglages Abonnements de votre compte Apple avant le renouvellement. Apple gère la facturation et les demandes de remboursement.',
            'Si un achat à vie est proposé, il est facturé une seule fois et donne accès aux fonctions associées tant que le service reste disponible et compatible, sous réserve de vos droits légaux. Utilisez Restaurer les achats dans Réglages avec le compte Apple ayant effectué l’achat.',
          ],
        },
        {
          title: '7. Suppression et disponibilité',
          paragraphs: [
            'Vous pouvez supprimer votre compte dans Réglages → Compte. Cette action retire vos publications et votre sauvegarde privée. Vos fichiers locaux restent sur l’iPhone. Pour résilier un abonnement, utilisez également les réglages Apple.',
            'Certaines fonctions dépendent d’iOS et de services tiers. Elles peuvent évoluer ou être temporairement indisponibles. Ces conditions ne limitent aucune garantie ni aucun droit impératif du consommateur.',
            'Nous mettrons à jour cette page si les conditions changent. Pour toute question, contactez LoopPocket à looppocketapp@gmail.com.',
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
        { title: 'Où sont mes loops ?', paragraphs: ['Les fichiers restent sur votre iPhone. À partir de la version 1.2.0, Unlimited permet aussi de sauvegarder vos liens en privé depuis Compte. La restauration dépend de la disponibilité des sources.'] },
        { title: 'Comment supprimer mes données ?', paragraphs: ['Supprimez les fichiers dans la bibliothèque. Dans la version 1.2.0, utilisez Mes publications pour retirer un partage et Compte pour supprimer une sauvegarde ou votre compte. Les données en ligne subsistent après désinstallation.'] },
        { title: 'Comment signaler un abus ?', paragraphs: ['Dans Explore, ouvrez les options du contenu à signaler. Vous pouvez aussi écrire à looppocketapp@gmail.com en indiquant le titre et la communauté.'] },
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
      intro: 'Your audio and video files stay on your iPhone. Starting with version 1.2.0, you can also sign in, back up links privately or publish them in Explore. These features are optional.',
      updated: `Updated ${updatedAtEn}`,
      sections: [
        {
          title: '1. Your library on this iPhone',
          paragraphs: [
            'You can create and play loops without signing in. LoopPocket keeps your files, edits and personal covers on your device. You choose which media to import from Photos, Files or the share sheet. With your permission, the app can also find the most recent video saved after sharing.',
            'When you ask to paste a link, LoopPocket reads the clipboard text to extract a supported TikTok link. It can resume an import you started from the share sheet.',
          ],
        },
        {
          title: '2. Sessions and accounts',
          paragraphs: [
            'Supabase hosts service data and handles sign-in. Even as a guest, you have a technical identifier that lets us count imports, manage your bonus and prevent abuse.',
            'You can link your session to Apple or Google to access your account again. The provider sends an identifier and may share an email address, including an Apple relay address. Google may also share your name and profile picture URL. The sign-in service may store these details. Your posts show your LoopPocket username. Your sign-in email address stays private.',
          ],
        },
        {
          title: '3. What you share in Explore',
          bullets: [
            'When you publish a sound, its TikTok link, title, any artist you entered and your username appear in the communities you choose. When you publish a playlist, its name and the sounds you share are public too. Those sounds can appear separately in the community.',
            'Previews use thumbnails from public sources. Public playlist covers combine these thumbnails. Your personal cover stays on your iPhone.',
            'When you propose a community, its name, optional description and the image you select are uploaded for review. Once approved, the proposal and image may appear in the app. A community that opens can use that image.',
            'We associate votes, follows, blocks, reports and imports from Explore with your account to organize your feed, avoid duplicates and address abuse. Moderators can read the reasons given in reports.',
          ],
        },
        {
          title: '4. Notifications after you vote',
          paragraphs: [
            'If you keep your vote, you automatically follow the community when it opens unless you have reached the follow limit. You can withdraw your vote before it opens or unfollow it later.',
            'If you allow notifications, we associate a notification token and language with your account. Expo and Apple use the information needed to tell you when the community opens. You can turn notifications off in your iPhone settings.',
          ],
        },
        {
          title: '5. Private link backup',
          paragraphs: [
            'With Unlimited, you can back up supported TikTok links manually or automatically. Supabase stores links, titles, favorites, library visibility, playlist names and dates added with your account. This backup is private. It excludes audio, video and personal cover files.',
            'Restoring requires a connection, active Unlimited access and available sources. Turning off automatic backup, uninstalling the app or letting Unlimited expire leaves your existing backup in place. You can delete it under Account → Link backup, even after Unlimited expires.',
          ],
        },
        {
          title: '6. External links and music recognition',
          paragraphs: [
            'To show a preview, import or restore a sound, or retrieve a thumbnail, LoopPocket may send a link or content ID to TikTok, TikWM and their delivery services. When your device connects directly, those providers also receive technical information such as your IP address. Their own privacy policies apply.',
            'To identify a sound, LoopPocket creates an acoustic fingerprint on your iPhone and sends it to ShazamKit, Apple’s music recognition service. The audio file stays on your device. The app can store the matched title and artist locally.',
          ],
        },
        {
          title: '7. Purchases and support',
          paragraphs: [
            'Apple handles payments. Apple and RevenueCat process purchase identifiers, products, transaction records and subscription status. We associate Unlimited access with your session or account to activate or restore your purchases. LoopPocket never receives your card number.',
            'If you contact us, we use your address, message and attachments to handle your request. Please avoid sending personal files and never share your password.',
          ],
        },
        {
          title: '8. Usage and diagnostics',
          paragraphs: [
            'We use PostHog to understand where people encounter difficulties. Analytics are on by default in distributed versions and respect previously saved opt-outs. Events can include app launches, onboarding steps, imports, playback and purchases, along with a technical identifier. We exclude your answers, library links, titles and files from these events. Session recording is off.',
            'Sentry receives crash reports and technical details about the app, device and errors to help us fix problems. LoopPocket does not sell your data or use it to track you for advertising across other apps or websites.',
          ],
        },
        {
          title: '9. Why we process data',
          paragraphs: [
            'We process data needed to provide the features you request and fulfill purchases. We rely on our legitimate interests in securing the service, moderating abuse, responding to requests and improving the reliability and usability of the app, and we comply with applicable legal obligations. You control access to Photos and notifications in iOS.',
            'The providers named here may process data outside the European Economic Area. Contact us for details about destinations and the safeguards that apply to these transfers.',
          ],
        },
        {
          title: '10. Retention and deletion',
          bullets: [
            'Delete local files from your library or uninstall the app. To withdraw a post, use My posts. Removing a sound from your iPhone leaves its public post in place. Copies other people have imported remain on their devices.',
            'You can delete your account in Settings → Account. This removes your profile, posts, proposals and their associated images, votes, follows and private backup. Open communities and contributions from other members remain available. Your local files and Apple subscription are managed separately.',
            'If you use Apple, the app may ask you to confirm your identity to revoke access. If that fails, the app explains how to remove access in your Apple settings.',
            'We keep account data until you remove it or delete the account. Some technical records related to quotas and abuse prevention may remain. We may retain reports, support correspondence and relevant records for as long as needed to resolve a dispute or meet legal obligations. Providers apply their own retention periods to their logs. Technical records of purchase events and completed notification jobs are cleared after 30 days during subsequent processing. This leaves your Apple purchase history intact.',
          ],
        },
        {
          title: '11. This site and your rights',
          paragraphs: [
            'GitHub Pages hosts this website. GitHub logs visitors’ IP addresses for security. LoopPocket adds no advertising or analytics tools to these pages.',
            'LoopPocket is the controller for the processing described for its service. To access or correct your data, request deletion, restriction or portability, object to processing or withdraw consent where those rights apply, email looppocketapp@gmail.com. You can also contact your data protection authority, including the French CNIL.',
            'The date on this page shows when we last updated the policy. If your version does not include a feature, the processing specific to that feature does not apply to your use of the app.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      intro: 'LoopPocket lets you create and play loops on your iPhone. The sharing and backup rules apply if you use these features from version 1.2.0 onward.',
      updated: `Updated ${updatedAtEn}`,
      sections: [
        {
          title: '1. Using LoopPocket',
          paragraphs: [
            'LoopPocket is an independent app. By using it, you agree to these terms and the applicable App Store license terms. Read Apple’s standard license.',
            'You may use the app for personal purposes on authorized Apple devices. This license is limited, nonexclusive and nontransferable, subject to Apple’s rules and your legal rights. LoopPocket’s original materials remain protected.',
          ],
        },
        {
          title: '2. Media and creators’ rights',
          paragraphs: [
            'Only import, edit and share material you own or have permission to use in that way. Respect copyright, image rights, privacy and the rules of the source services. A link in Explore does not grant you rights to the underlying work.',
            'Do not bypass access restrictions or distribute content without permission. External links depend on their sources and can stop working. LoopPocket is independent of TikTok, TikWM and Apple.',
          ],
        },
        {
          title: '3. Accounts and posts',
          paragraphs: [
            'You can use the library as a guest. To vote, propose a community or publish, sign in with Apple or Google and choose a respectful username. Keep your account secure and let us know about unauthorized use.',
            'Check the titles, links and selected communities before publishing. Your username appears on your posts. Sounds from a public playlist can also appear in the community’s sounds. A proposed community image may become public after review.',
            'You retain your rights to your contributions. You give LoopPocket nonexclusive permission to host them, create necessary thumbnails and display them to operate the service. You can withdraw posts under My posts. Copies already saved by others may remain.',
          ],
        },
        {
          title: '4. Safety and moderation',
          paragraphs: [
            'We prohibit harassment, threats, hate speech, exploitation of minors, sexually explicit material, graphic violence, spam, impersonation and disclosure of private information. These rules also apply to usernames, images and links.',
            'We review proposals before publishing them. Even when a proposal reaches the voting threshold, a moderator still decides whether to open the community.',
            'Use the content menu to report an item or block a member. To report a violation of your rights or appeal a decision, email looppocketapp@gmail.com with the community, link or title and reason.',
            'We review reports and may reject a proposal, remove a contribution or restrict access to communities if someone breaks these rules.',
          ],
        },
        {
          title: '5. Imports and link backup',
          paragraphs: [
            'The free plan includes a limited number of weekly imports. Check the counter in the app. Do not bypass limits or automate requests in ways that disrupt the service.',
            'Optional Unlimited backup saves supported links and their organization. Audio, video and personal cover files remain on your iPhone. Keep your own copies of important files. Restoring requires active Unlimited access and depends on source availability.',
          ],
        },
        {
          title: '6. Purchases and subscriptions',
          paragraphs: [
            'Apple displays the price, duration and any trial terms before purchase. Subscriptions renew automatically unless canceled in your Apple account’s subscription settings before renewal. Apple handles billing and refund requests.',
            'A lifetime purchase, if offered, is a one-time payment for the associated features while the service remains available and compatible, subject to your legal rights. Use Restore Purchases in Settings with the Apple account used for the purchase.',
          ],
        },
        {
          title: '7. Deletion and availability',
          paragraphs: [
            'You can delete your account in Settings → Account. This removes your posts and private backup. Local files stay on your iPhone. To cancel a subscription, also use your Apple settings.',
            'Some features depend on iOS and third-party services. They may change or become temporarily unavailable. These terms do not limit any mandatory consumer rights or warranties.',
            'We will update this page if the terms change. For questions, contact LoopPocket at looppocketapp@gmail.com.',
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
        { title: 'Where are my loops?', paragraphs: ['Files stay on your iPhone. From version 1.2.0, Unlimited also lets you back up links privately under Account. Restoring depends on source availability.'] },
        { title: 'How do I delete my data?', paragraphs: ['Delete files from your library. In version 1.2.0, use My posts to remove a post and Account to delete a backup or your account. Uninstalling the app leaves online data in place.'] },
        { title: 'How do I report abuse?', paragraphs: ['In Explore, open the menu for the content you want to report. You can also email looppocketapp@gmail.com with the title and community.'] },
        { title: 'Why can a TikTok link fail?', paragraphs: ['The video may be private, deleted or restricted, or a third-party service may be temporarily unavailable.'] },
        { title: 'How do I manage my subscription?', paragraphs: ['Open LoopPocket Settings and choose “Manage subscription”, or use the Subscriptions settings of your Apple account.'] },
      ],
    },
    footer: 'LoopPocket is an independent app.',
  },
};

