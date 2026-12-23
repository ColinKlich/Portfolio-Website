import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Colin Klich — Software Engineer, Writer, Creator',
  description:
    'Software engineer building Alignlee and twostrokemix. Writing books. Making content on tech, AI and personal finance. Available for custom SaaS builds.',
};

export const viewport = {
  themeColor: '#fbfcfe',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
  var t;
  try { t = localStorage.getItem('theme'); } catch(e){}
  if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
})();`,
          }}
        />
      </head>
      <body className={`${inter.variable} font-swan antialiased text-ink bg-paper selection:bg-blue-bright/28 overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
