import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['500', '600', '700'],
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.colinklich.com'),
  title: {
    default: 'Colin Klich | Software Engineer, Writer, Creator',
    template: '%s | Colin Klich',
  },
  description:
    'Software engineer building Alignlee and twostrokemix. Author of The Legacy Trilogy, This Is Fine, and Worth More When You\'re Gone. Making content on tech, AI, and personal finance.',
  authors: [{ name: 'Colin Klich', url: 'https://www.colinklich.com/books' }],
  creator: 'Colin Klich',
  publisher: 'Colin Klich',
  openGraph: {
    siteName: 'Colin Klich',
    title: 'Colin Klich | Software Engineer, Writer, Creator',
    description:
      'Software engineer building Alignlee and twostrokemix. Author of epic fantasy and nonfiction, making content on tech, AI and money.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Colin Klich | Software Engineer, Writer, Creator',
    description:
      'Software engineer building Alignlee and twostrokemix. Author of The Legacy Trilogy, This Is Fine, and Worth More When You\'re Gone.',
  },
  // icon.svg, favicon.ico and apple-icon.png in src/app are picked up automatically
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#04060c' },
  ],
};

/* Runs before paint: sets theme (no flash) and flags JS so reveals can hide content safely. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.setAttribute('data-theme',t);})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" as="image" href="/images/r1.webp" type="image/webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
