import { PairRecord } from '@/lib/supportedPairs';
import styles from './PairIntelligenceCard.module.css';

type Props = {
  pairs: PairRecord[];
  asset1: string;
  asset2: string;
};

const DEXES = [
  { name: 'PancakeSwap', logo: '🥞', chain: 'BNB Smart Chain', bestFor: 'BNB Chain pairs & high liquidity' },
  { name: 'SushiSwap',   logo: '🍣', chain: 'BNB Smart Chain', bestFor: 'Alternative routing & arbitrage' },
  { name: 'Uniswap',     logo: '🦄', chain: 'BNB Smart Chain', bestFor: 'Multi-chain pairs (V2/V3)' },
];

export default function PairIntelligenceCard({ pairs, asset1, asset2 }: Props) {
  const a1 = asset1.toUpperCase();
  const a2 = asset2.toUpperCase();

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.heading}>DEX Availability</h3>
      <div className={styles.grid}>
        {DEXES.map((dex) => {
          const match = pairs.find(
            (p) =>
              p.dex === dex.name &&
              ((p.asset1.toUpperCase() === a1 && p.asset2.toUpperCase() === a2) ||
               (p.asset1.toUpperCase() === a2 && p.asset2.toUpperCase() === a1))
          );

          const isSupported = !!match;
          const hasRouter = !!(match?.router && match?.pairAddress);
          const status = !isSupported ? 'Not Available' : !hasRouter ? 'Incomplete' : 'Supported';

          return (
            <div key={dex.name} className={`${styles.card} ${styles[`card--${status.toLowerCase().replace(' ', '-')}`]}`}>
              <div className={styles.cardHeader}>
                <span className={styles.dexLogo}>{dex.logo}</span>
                <span className={styles.dexName}>{dex.name}</span>
                <span className={`${styles.statusPill} ${styles[`pill--${status.toLowerCase().replace(' ', '-')}`]}`}>
                  {status}
                </span>
              </div>
              <p className={styles.meta}>{dex.chain}</p>
              <p className={styles.bestFor}>{dex.bestFor}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
