import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LegalPage } from '@/components/LegalPage';
import { copy, isLocale } from '@/lib/content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, intro } = copy[locale].privacy;
  return { title, description: intro };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalPage locale={locale} {...copy[locale].privacy} />;
}
