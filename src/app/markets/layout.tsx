import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Markets | MyDexBot',
  description:
    'Browse bot-ready DEX pairs, compare liquidity and volume, and launch Grid Bot strategies from the MyDexBot native market dashboard.',
};

export default function MarketsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
