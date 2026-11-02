import type { Metadata, Viewport } from 'next';
import { Inter, Newsreader } from 'next/font/google';

import './globals.css';
import { ThemeScript } from './theme/ThemeScript';

const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

const serif = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  weight: ['400', '500'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'PreQuit — the interest graph, not the follower count',
  description:
    'PreQuit is a social platform organised around what you are actually interested in. A ranked feed built from your interests, a search that answers a problem with the people who have solved it, and messages that only open between mutuals.',
  openGraph: {
    title: 'PreQuit — the interest graph, not the follower count',
    description:
      'A ranked feed built from your interests, a search that answers a problem with the people who have solved it, and messages that only open between mutuals.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#aeb2f0' },
    { media: '(prefers-color-scheme: dark)', color: '#232a54' },
  ],
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
    <head>
      <ThemeScript />
    </head>
    <body>{children}</body>
  </html>
);

export default RootLayout;
