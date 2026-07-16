import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: { default: 'LoopPocket | Personal audio loops', template: '%s · LoopPocket' },
  description: 'Keep your favorite sounds close with personal audio loops for iPhone.',
  icons: { icon: '/icon.png', apple: '/icon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
