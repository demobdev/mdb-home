'use client';

import type { FilterKey, SortKey } from '@/lib/marketPairs';
import styles from './MarketsFilterBar.module.css';

type Props = {
  activeFilter: FilterKey;
  activeSort: SortKey;
  search: string;
  onFilter: (f: FilterKey) => void;
  onSort: (s: SortKey) => void;
  onSearch: (s: string) => void;
};

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all',         label: 'All pairs' },
  { key: 'bot_ready',   label: '🤖 Bot-ready' },
  { key: 'grid',        label: 'Grid Bot' },
  { key: 'low_liquidity', label: '⚠ Low liquidity' },
  { key: 'pancakeswap', label: 'PancakeSwap' },
  { key: 'sushiswap',   label: 'SushiSwap' },
  { key: 'uniswap',     label: 'Uniswap' },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'score',     label: 'Bot priority' },
  { key: 'volume',    label: '24h Volume' },
  { key: 'liquidity', label: 'Liquidity' },
  { key: 'change24h', label: '24h Change' },
  { key: 'price',     label: 'Price' },
];

export default function MarketsFilterBar({ activeFilter, activeSort, search, onFilter, onSort, onSearch }: Props) {
  return (
    <div className={styles.bar}>
      <div className={styles.searchWrap}>
        <span className={styles.searchIcon}>⌕</span>
        <input
          className={styles.search}
          type="text"
          placeholder="Search pair, token, or DEX"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        {search && (
          <button className={styles.clear} onClick={() => onSearch('')}>✕</button>
        )}
      </div>

      <div className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`${styles.pill} ${activeFilter === f.key ? styles.pillActive : ''}`}
            onClick={() => onFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.sortRow}>
        <span className={styles.sortLabel}>Sort:</span>
        <select
          className={styles.sortSelect}
          value={activeSort}
          onChange={(e) => onSort(e.target.value as SortKey)}
        >
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>{s.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
