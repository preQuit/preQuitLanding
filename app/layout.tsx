import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import './globals.css';

const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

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
  themeColor: '#07080a',
  colorScheme: 'dark',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" className={sans.variable} data-theme="dark">
    <body>{children}</body>
  </html>
);

export default RootLayout;
