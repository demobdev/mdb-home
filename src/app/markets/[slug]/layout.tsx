import type { Metadata } from 'next';

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [base, quote] = params.slug.split('-');
  const pair = base && quote
    ? `${base.toUpperCase()}/${quote.toUpperCase()}`
    : params.slug.toUpperCase();
  return {
    title: `${pair} | Markets | MyDexBot`,
    description: `Live price, liquidity, volume, and bot-trading details for ${pair} on MyDexBot Markets.`,
  };
}

export default function SlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
