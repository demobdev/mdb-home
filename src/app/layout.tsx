import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Invest in Stocks & Crypto | MyDexBot',
  description:
    'From stock tokens to crypto – buy, sell, and manage it all in one place with MyDexBot. Start investing today.',
  icons: {
    icon: '/images/logo.png',
  },
  openGraph: {
    title: 'Invest in Stocks & Crypto | MyDexBot',
    description:
      'From stock tokens to crypto – buy, sell, and manage it all in one place with MyDexBot.',
    siteName: 'MyDexBot',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@MyDexBot',
    title: 'Invest in Stocks & Crypto | MyDexBot',
    description:
      'From stock tokens to crypto – buy, sell, and manage it all in one place with MyDexBot.',
  },
};

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TickerTape from '@/components/TickerTape';
import { Web3Provider } from '@/components/Providers/Web3Provider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Web3Provider>
          <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}>
            <TickerTape />
            <Navbar />
          </header>
          <main style={{ paddingTop: 'calc(var(--ticker-height) + var(--nav-height))' }}>
            {children}
          </main>
          <Footer />
        </Web3Provider>
      </body>
    </html>
  );
}
