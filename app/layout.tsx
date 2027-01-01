import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, DM_Mono } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://collins-os.pages.dev'),
  applicationName: 'CollinS OS',
  title: {
    default: 'CollinS OS — Experience computing differently',
    template: '%s — CollinS OS',
  },
  description: 'CollinS is an independently developed Linux-based operating system built around freedom, efficiency, flexibility, and personality.',
  verification: {
    google: 'k1PJ9-LrNyH-OwMtNL8kFohmLEk8iKA97iKjGgd4LQU',
  },
  icons: { icon: '/Logo.png', shortcut: '/Logo.png', apple: '/Logo.png' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'CollinS OS',
    title: 'CollinS OS — Experience computing differently',
    description: 'A different experience. A different perspective.',
    images: [{ url: '/wallpaper_1.png', width: 1672, height: 941, alt: 'CollinS OS project artwork' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CollinS OS — Experience computing differently',
    description: 'A different experience. A different perspective.',
    images: ['/wallpaper_1.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b0c0e',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${dmMono.variable}`}>{children}</body>
    </html>
  );
}
