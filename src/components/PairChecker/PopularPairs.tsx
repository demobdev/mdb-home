import Link from 'next/link';
import { PairRecord } from '@/lib/supportedPairs';
import styles from './PopularPairs.module.css';

type Props = { pairs: PairRecord[] };

const FEATURED = ['WBNB-USDT', 'WBNB-BUSD', 'BTCB-USDT', 'ETH-USDT', 'CAKE-WBNB', 'LINK-USDT'];

export default function PopularPairs({ pairs }: Props) {
  // Use live pairs if available, otherwise fall through to featured list
  const display = pairs.length > 0
    ? pairs.slice(0, 12)
    : FEATURED.map((id) => {
        const [a1, a2] = id.split('-');
        return { id, asset1: a1, asset2: a2, dex: 'PancakeSwap', token1: null, token2: null, router: null, pairAddress: null };
      });

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Popular Bot-Supported Pairs</h2>
      <p className={styles.sub}>BSC pairs currently available for Grid Bot trading on MyDexBot.</p>
      <div className={styles.grid}>
        {display.map((pair) => {
          const slug = `${pair.asset1.toLowerCase()}-to-${pair.asset2.toLowerCase()}`;
          return (
            <Link key={pair.id} href={`/convert/${slug}`} className={styles.card}>
              <div className={styles.pairLabel}>{pair.asset1}<span className={styles.sep}>/</span>{pair.asset2}</div>
              <div className={styles.dex}>{pair.dex}</div>
              <div className={styles.arrow}>→</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
