import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk, DM_Mono } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://collins-os.pages.dev'),
  title: {
    default: 'CollinS OS — Experience computing differently',
    template: '%s — CollinS OS',
  },
  description: 'CollinS is an independently developed Linux-based operating system built around freedom, efficiency, flexibility, and personality.',
  verification: {
    google: 'k1PJ9-LrNyH-OwMtNL8kFohmLEk8iKA97iKjGgd4LQU',
  },
  icons: { icon: '/Logo.png', shortcut: '/Logo.png', apple: '/Logo.png' },
  openGraph: {
    title: 'CollinS OS — Experience computing differently',
    description: 'A different experience. A different perspective.',
    images: [{ url: '/wallpaper_1.png', width: 1536, height: 1024, alt: 'CollinS OS project artwork' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CollinS OS — Experience computing differently',
    description: 'A different experience. A different perspective.',
    images: ['/wallpaper_1.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${spaceGrotesk.variable} ${dmMono.variable}`}>{children}</body></html>;
}
