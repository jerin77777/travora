import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://travora.anythingventures.in'),
  title: {
    default: 'Travora — Fleet Operations Management Software',
    template: '%s | Travora',
  },
  description: 'Travora helps tour operators and charter businesses manage vehicles, drivers, trips, expenses, maintenance and operational reports.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Travora',
    title: 'Travora — Fleet Operations Management Software',
    description: 'Centralize fleet, driver, trip, expense and maintenance operations for touring and charter businesses.',
    images: [{ url: '/login-hero.jpg', width: 1200, height: 630, alt: 'Travora fleet operations' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travora — Fleet Operations Management Software',
    description: 'Centralize fleet, driver, trip, expense and maintenance operations.',
    images: ['/login-hero.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo-icon.png', type: 'image/png', sizes: '560x560' },
    ],
    apple: '/logo-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-main)]">
        {children}
      </body>
    </html>
  );
}
