import type { Metadata } from 'next';
import ConverterWidget from '@/components/PairChecker/ConverterWidget';
import PopularPairs from '@/components/PairChecker/PopularPairs';
import { fetchAllPairs, FALLBACK_PAIRS } from '@/lib/dexscreener';
import styles from './convert.module.css';

export const revalidate = 30;

export const metadata: Metadata = {
  title: 'MyDexBot Pair Checker | BSC DEX Pair Converter',
  description:
    'Check whether a BNB Smart Chain token pair is supported for MyDexBot Grid Bot trading on PancakeSwap, SushiSwap, and Uniswap.',
};

export default async function ConvertPage() {
  let pairs = await fetchAllPairs();
  const isLive = pairs.length > 0;
  if (!isLive) pairs = FALLBACK_PAIRS;

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <span className={styles.eyebrow}>BNB Smart Chain · PancakeSwap · SushiSwap</span>
        <h1 className={styles.headline}>MyDexBot Pair Checker</h1>
        <p className={styles.sub}>
          Check whether a token pair is supported for Grid Bot trading on MyDexBot.
          Get live conversion estimates across BSC DEX routes.
        </p>
      </div>

      {/* Converter */}
      <div className={styles.widgetWrap}>
        {!isLive && (
          <p className={styles.unavailable}>
            Live pair data is temporarily unavailable. Showing fallback data.
          </p>
        )}
        <ConverterWidget pairs={pairs} defaultAsset1="WBNB" defaultAsset2="USDT" />
      </div>

      {/* Popular pairs */}
      <div className={styles.inner}>
        <PopularPairs pairs={pairs} />
      </div>
    </div>
  );
}
