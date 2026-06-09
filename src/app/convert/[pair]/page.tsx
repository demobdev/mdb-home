import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PairDashboard from '@/components/PairChecker/PairDashboard';
import { POPULAR_PAIR_SLUGS } from '@/lib/supportedPairs';
import styles from './pairDetail.module.css';

type Props = { params: Promise<{ pair: string }> };

function parseSlug(slug: string): { asset1: string; asset2: string } | null {
  const match = slug.match(/^([a-z0-9]+)-to-([a-z0-9]+)$/i);
  if (!match) return null;
  return { asset1: match[1].toUpperCase(), asset2: match[2].toUpperCase() };
}

export async function generateStaticParams() {
  return POPULAR_PAIR_SLUGS.map((pair) => ({ pair }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pair } = await params;
  const parsed = parseSlug(pair);
  if (!parsed) return { title: 'Pair Checker | MyDexBot' };
  const { asset1, asset2 } = parsed;
  return {
    title: `${asset1} to ${asset2} | MyDexBot Pair Checker`,
    description: `Live ${asset1}/${asset2} price, chart, volume, and liquidity on BNB Smart Chain. Check Grid Bot trading availability on MyDexBot.`,
  };
}

export default async function PairDetailPage({ params }: Props) {
  const { pair } = await params;
  const parsed = parseSlug(pair);
  if (!parsed) return notFound();

  const { asset1, asset2 } = parsed;

  return (
    <div className={styles.page}>
      <PairDashboard asset1={asset1} asset2={asset2} />
    </div>
  );
}
