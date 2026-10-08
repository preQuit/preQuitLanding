import type { Metadata, Viewport } from 'next';

import './globals.css';
import { ThemeScript } from './theme/ThemeScript';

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
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" suppressHydrationWarning>
    <head>
      <ThemeScript />
    </head>
    <body>{children}</body>
  </html>
);

export default RootLayout;
