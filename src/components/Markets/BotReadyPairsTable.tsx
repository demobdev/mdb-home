'use client';

import type { MarketPair, BotStatus, SortKey } from '@/lib/marketPairs';
import { fmt } from '@/lib/marketPairs';
import Sparkline from './Sparkline';
import TokenIcon from './TokenIcon';
import styles from './BotReadyPairsTable.module.css';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.mydexbot.com';

// ── Bot Status Badge ─────────────────────────────────────────────────────────
const STATUS_META: Record<BotStatus, { label: string; style: string }> = {
  bot_ready:     { label: 'Bot-ready',    style: 'botReady' },
  grid_ready:    { label: 'Grid',         style: 'grid' },
  price_only:    { label: 'Price only',   style: 'priceOnly' },
  low_liquidity: { label: 'Low liq.',     style: 'lowLiq' },
  unsupported:   { label: 'Unsupported',  style: 'unsupported' },
  coming_soon:   { label: 'Coming soon',  style: 'comingSoon' },
};

function BotBadge({ status }: { status: BotStatus }) {
  const meta = STATUS_META[status];
  return (
    <span className={`${styles.badge} ${styles[`badge--${meta.style}`]}`}>
      {status === 'bot_ready' && <span className={styles.badgePulse} />}
      {meta.label}
    </span>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
function EmptyState({ search }: { search: string }) {
  return (
    <div className={styles.empty}>
      <span className={styles.emptyIcon}>🔍</span>
      <p className={styles.emptyTitle}>No pairs found{search ? ` for "${search}"` : ''}</p>
      <p className={styles.emptySub}>
        Try searching WBNB, ETH, USDT, or CAKE — or clear your filters.
      </p>
    </div>
  );
}

// ── Mobile Pair Card ──────────────────────────────────────────────────────────
function PairCard({ pair, onClick }: { pair: MarketPair; onClick: (p: MarketPair) => void }) {
  const isUp = (pair.change24h ?? 0) >= 0;
  return (
    <div className={styles.mobileCard} onClick={() => onClick(pair)}>
      <div className={styles.mobileTop}>
        <div className={styles.mobilePairRow}>
          <div className={styles.pairIconGroup}>
            <TokenIcon symbol={pair.baseSymbol} logoUrl={pair.logoUrl1} size={24} />
            <TokenIcon symbol={pair.quoteSymbol} logoUrl={pair.logoUrl2} size={24} className={styles.iconOverlap} />
          </div>
          <div>
            <span className={styles.mobilePair}>{pair.baseSymbol}/{pair.quoteSymbol}</span>
            <span className={styles.mobileDex}>{pair.dex} · {pair.chain}</span>
          </div>
        </div>
        <BotBadge status={pair.botStatus} />
      </div>
      <div className={styles.mobileStats}>
        <div>
          <span className={styles.mobileLabel}>Price</span>
          <span className={styles.mobileValue}>
            {pair.priceUsd != null
              ? `$${pair.priceUsd.toLocaleString(undefined, { maximumFractionDigits: pair.priceUsd < 1 ? 6 : 2 })}`
              : '—'}
          </span>
        </div>
        <div>
          <span className={styles.mobileLabel}>24h</span>
          <span className={`${styles.mobileValue} ${isUp ? styles.up : styles.down}`}>
            {pair.change24h != null ? `${isUp ? '+' : ''}${pair.change24h.toFixed(2)}%` : '—'}
          </span>
        </div>
        <div>
          <span className={styles.mobileLabel}>Liquidity</span>
          <span className={styles.mobileValue}>{fmt(pair.liquidityUsd, '$')}</span>
        </div>
        <div>
          <span className={styles.mobileLabel}>Volume</span>
          <span className={styles.mobileValue}>{fmt(pair.volume24hUsd, '$')}</span>
        </div>
      </div>
      <div className={styles.mobileBottom}>
        <Sparkline change={pair.change24h} width={80} height={28} />
        {pair.botStatus === 'bot_ready' ? (
          <a
            href={`${APP_URL}/grid-bot?asset1=${pair.baseSymbol}&asset2=${pair.quoteSymbol}`}
            className={styles.btnStart}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            Start Bot
          </a>
        ) : (
          <button className={styles.btnView} onClick={(e) => { e.stopPropagation(); onClick(pair); }}>
            View
          </button>
        )}
      </div>
    </div>
  );
}

// ── Sortable Header Cell ──────────────────────────────────────────────────────
function SortTh({
  label, sortKey, activeSort, onSort, align = 'left',
}: {
  label: string;
  sortKey: SortKey;
  activeSort: SortKey;
  onSort: (s: SortKey) => void;
  align?: 'left' | 'right';
}) {
  const isActive = activeSort === sortKey;
  return (
    <th
      className={`${styles.th} ${align === 'right' ? styles.right : ''} ${styles.sortable} ${isActive ? styles.thActive : ''}`}
      onClick={() => onSort(sortKey)}
    >
      {label}
      <span className={styles.sortArrow}>{isActive ? '↓' : '↕'}</span>
    </th>
  );
}

// ── Main Table ────────────────────────────────────────────────────────────────
type Props = {
  pairs: MarketPair[];
  search: string;
  sort: SortKey;
  onSort: (s: SortKey) => void;
  onRowClick: (pair: MarketPair) => void;
};

export default function BotReadyPairsTable({ pairs, search, sort, onSort, onRowClick }: Props) {
  if (pairs.length === 0) return <EmptyState search={search} />;

  return (
    <>
      {/* Desktop Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.thead}>
              <th className={styles.th}>Pair</th>
              <th className={styles.th}>DEX / Chain</th>
              <SortTh label="Price"     sortKey="price"     activeSort={sort} onSort={onSort} align="right" />
              <SortTh label="24h"       sortKey="change24h" activeSort={sort} onSort={onSort} align="right" />
              <SortTh label="Liquidity" sortKey="liquidity" activeSort={sort} onSort={onSort} align="right" />
              <SortTh label="Volume"    sortKey="volume"    activeSort={sort} onSort={onSort} align="right" />
              <th className={styles.th}>Trend</th>
              <th className={styles.th}>Bot Status</th>
              <th className={styles.th}></th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((pair) => {
              const isUp = (pair.change24h ?? 0) >= 0;
              return (
                <tr
                  key={pair.id}
                  className={styles.row}
                  onClick={() => onRowClick(pair)}
                >
                  <td className={styles.td}>
                    <div className={styles.pairCell}>
                      <div className={styles.pairIconGroup}>
                        <TokenIcon symbol={pair.baseSymbol} logoUrl={pair.logoUrl1} size={28} />
                        <TokenIcon symbol={pair.quoteSymbol} logoUrl={pair.logoUrl2} size={28} className={styles.iconOverlap} />
                      </div>
                      <div>
                        <span className={styles.pairName}>
                          {pair.baseSymbol}<span className={styles.pairSlash}>/</span>{pair.quoteSymbol}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.dexCell}>
                      <span className={styles.dexName}>{pair.dex}</span>
                      <span className={styles.chainName}>{pair.chain}</span>
                    </div>
                  </td>
                  <td className={`${styles.td} ${styles.right}`}>
                    <span className={styles.price}>
                      {pair.priceUsd != null
                        ? `$${pair.priceUsd.toLocaleString(undefined, { maximumFractionDigits: pair.priceUsd < 1 ? 6 : 2 })}`
                        : '—'}
                    </span>
                  </td>
                  <td className={`${styles.td} ${styles.right}`}>
                    <span className={isUp ? styles.up : styles.down}>
                      {pair.change24h != null ? `${isUp ? '+' : ''}${pair.change24h.toFixed(2)}%` : '—'}
                    </span>
                  </td>
                  <td className={`${styles.td} ${styles.right}`}>
                    <span className={styles.metric}>{fmt(pair.liquidityUsd, '$')}</span>
                  </td>
                  <td className={`${styles.td} ${styles.right}`}>
                    <span className={styles.metric}>{fmt(pair.volume24hUsd, '$')}</span>
                  </td>
                  <td className={styles.td}>
                    <Sparkline change={pair.change24h} width={80} height={32} />
                  </td>
                  <td className={styles.td}>
                    <BotBadge status={pair.botStatus} />
                  </td>
                  <td className={styles.td} onClick={(e) => e.stopPropagation()}>
                    {pair.botStatus === 'bot_ready' ? (
                      <a
                        href={`${APP_URL}/grid-bot?asset1=${pair.baseSymbol}&asset2=${pair.quoteSymbol}`}
                        className={styles.btnStart}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Start Bot
                      </a>
                    ) : (
                      <button className={styles.btnView} onClick={() => onRowClick(pair)}>
                        View
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className={styles.mobileList}>
        {pairs.map((pair) => (
          <PairCard key={pair.id} pair={pair} onClick={onRowClick} />
        ))}
      </div>
    </>
  );
}
