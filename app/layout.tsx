import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PhantomBot.PL | Nowoczesny bot Discord — Tickety',
  description:
    'PhantomBot — nowoczesny bot Discord stworzony w Polsce. System ticketów (Tickety) dla Twojej społeczności. Szybki, niezawodny, z polskim wsparciem.',
  keywords: [
    'bot discord',
    'tickety',
    'discord ticket bot',
    'phantombot',
    'polski bot discord',
    'jakub owca',
    'discord',
    'ticket system',
  ],
  openGraph: {
    title: 'PhantomBot.PL | Nowoczesny bot Discord',
    description:
      'System ticketów (Tickety) dla Twojej społeczności Discord. Stworzony w Polsce.',
    type: 'website',
    locale: 'pl_PL',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/png" href="/phantom-bot-logo-transparent-bg.png" />
        <link rel="preload" href="/fonts/FatFrank-Heavy.otf" as="font" type="font/otf" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="page-shell">{children}</div>
      </body>
    </html>
  );
}

