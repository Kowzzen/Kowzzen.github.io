import type { Locale } from '@/lib/content';

export function SubscriptionLinks({ locale }: { locale: Locale }) {
  const appleLocale = locale === 'fr' ? 'fr-fr' : 'en-us';
  return (
    <div className="subscription-links">
      <a href={`https://support.apple.com/${appleLocale}/118428`} rel="noreferrer">
        {locale === 'fr' ? 'Résilier via Apple' : 'Cancel through Apple'}
      </a>
      <a href={`https://support.google.com/googleplay/answer/7018481?hl=${locale}`} rel="noreferrer">
        {locale === 'fr' ? 'Résilier via Google Play' : 'Cancel through Google Play'}
      </a>
    </div>
  );
}
