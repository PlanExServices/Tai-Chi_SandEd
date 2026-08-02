import type { Metadata } from 'next';
import './globals.css';
import { ProgressProvider } from '@/lib/state/progress';
import { ThemeProvider } from '@/lib/state/theme';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export const runtime = 'nodejs';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Tai Chi in the Sand — Learn Tai Chi Slowly',
    template: '%s · Tai Chi in the Sand',
  },
  description:
    'A calm place to learn beginner Tai Chi moves — watch a slow animated figure, follow the steps, and breathe. Free, no account, no tracking.',
  keywords: [
    'tai chi',
    'beginner tai chi',
    'learn tai chi online',
    'relaxation',
    'mindful movement',
    'breathing exercise',
  ],
  applicationName: 'Tai Chi in the Sand',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Tai Chi in the Sand',
    title: 'Tai Chi in the Sand — Learn Tai Chi Slowly',
    description:
      'Watch a slow animated figure, follow the steps, and breathe. Beginner Tai Chi for relaxation — free, no account, no tracking.',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Tai Chi in the Sand — a stylized figure practicing by the sea',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tai Chi in the Sand',
    description: 'Learn beginner Tai Chi moves slowly, with animated figures and breathing cues.',
    images: ['/og.jpg'],
  },
  icons: {
    icon: '/icon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * Pre-paint theme bootstrap: applies the persisted/system theme before first paint
 * to avoid a flash of the wrong theme. Runs before hydration; mirrors ThemeProvider.
 */
const THEME_BOOTSTRAP = `(function(){try{var k='tcs.progress.v1';var s=JSON.parse(localStorage.getItem(k)||'null');var t=s&&s.settings&&s.settings.theme;var dark=t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',dark);r.style.colorScheme=dark?'dark':'light';}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <ProgressProvider>
          <ThemeProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </ThemeProvider>
        </ProgressProvider>
      </body>
    </html>
  );
}
