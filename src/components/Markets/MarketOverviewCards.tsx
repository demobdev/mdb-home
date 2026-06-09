import type { MarketPair } from '@/lib/marketPairs';
import { fmt } from '@/lib/marketPairs';
import styles from './MarketOverviewCards.module.css';

type Props = { pairs: MarketPair[] };

export default function MarketOverviewCards({ pairs }: Props) {
  const botReady = pairs.filter((p) => p.botStatus === 'bot_ready');
  const topLiquidity = [...pairs].sort((a, b) => (b.liquidityUsd ?? 0) - (a.liquidityUsd ?? 0))[0];
  const topVolume    = [...pairs].sort((a, b) => (b.volume24hUsd ?? 0) - (a.volume24hUsd ?? 0))[0];

  const cards = [
    {
      label: 'Bot-ready pairs',
      value: botReady.length.toString(),
      sub: 'Available for Grid Bot trading',
      icon: <img src="/images/logo.png" alt="MDB" className={styles.logoIcon} />,
      accent: 'cyan',
    },
    {
      label: 'Top liquidity',
      value: topLiquidity ? `${topLiquidity.baseSymbol}/${topLiquidity.quoteSymbol}` : '—',
      sub: topLiquidity ? `${fmt(topLiquidity.liquidityUsd, '$')} · ${topLiquidity.dex}` : '—',
      icon: '💧',
      accent: 'blue',
    },
    {
      label: 'Most active (24h)',
      value: topVolume ? `${topVolume.baseSymbol}/${topVolume.quoteSymbol}` : '—',
      sub: topVolume ? `${fmt(topVolume.volume24hUsd, '$')} volume` : '—',
      icon: '⚡',
      accent: 'purple',
    },
    {
      label: 'Supported DEXs',
      value: '3',
      sub: 'PancakeSwap · SushiSwap · Uniswap',
      icon: '🔀',
      accent: 'green',
    },
  ];

  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <div key={card.label} className={`${styles.card} ${styles[`card--${card.accent}`]}`}>
          <span className={styles.icon}>{card.icon}</span>
          <div className={styles.content}>
            <span className={styles.label}>{card.label}</span>
            <span className={styles.value}>{card.value}</span>
            <span className={styles.sub}>{card.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
