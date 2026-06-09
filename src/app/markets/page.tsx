'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { MarketPair, FilterKey, SortKey } from '@/lib/marketPairs';
import { normalizeToMarketPair, sortPairs, filterPairs } from '@/lib/marketPairs';
import type { NormalizedPair } from '@/lib/dexscreener';

import MarketsHeader from '@/components/Markets/MarketsHeader';
import MarketOverviewCards from '@/components/Markets/MarketOverviewCards';
import MarketsFilterBar from '@/components/Markets/MarketsFilterBar';
import BotReadyPairsTable from '@/components/Markets/BotReadyPairsTable';
import PairDetailDrawer from '@/components/Markets/PairDetailDrawer';
import styles from './page.module.css';

const REFRESH_INTERVAL_MS = 30_000;

// ── Skeleton ─────────────────────────────────────────────────────────────────
function TableSkeleton() {
  return (
    <div className={styles.skeletonTable}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className={styles.skeletonRow}>
          <div className={`${styles.sk} ${styles.skWide}`} />
          <div className={`${styles.sk} ${styles.skMed}`} />
          <div className={`${styles.sk} ${styles.skNarrow}`} />
          <div className={`${styles.sk} ${styles.skNarrow}`} />
          <div className={`${styles.sk} ${styles.skMed}`} />
          <div className={`${styles.sk} ${styles.skMed}`} />
          <div className={`${styles.sk} ${styles.skChart}`} />
          <div className={`${styles.sk} ${styles.skBadge}`} />
          <div className={`${styles.sk} ${styles.skBtn}`} />
        </div>
      ))}
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function MarketsPage() {
  const [allPairs, setAllPairs] = useState<MarketPair[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [filter, setFilter] = useState<FilterKey>('all');
  const [sort, setSort] = useState<SortKey>('score');
  const [search, setSearch] = useState('');
  const [selectedPair, setSelectedPair] = useState<MarketPair | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pairsRef = useRef<MarketPair[]>([]);

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const res = await fetch('/api/pairs');
      const data = await res.json();
      const normalized: MarketPair[] = (data.pairs as NormalizedPair[]).map(normalizeToMarketPair);
      const sorted = sortPairs(normalized, 'score');
      setAllPairs(sorted);
      pairsRef.current = sorted;
      setLastUpdated(new Date());

      // If a pair is open in the drawer, refresh it with latest data
      if (selectedPair) {
        const fresh = sorted.find((p) => p.id === selectedPair.id);
        if (fresh) setSelectedPair(fresh);
      }
    } catch {
      // Keep existing data on error
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedPair]);

  // Initial load
  useEffect(() => { load(false); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-refresh every 30s
  useEffect(() => {
    intervalRef.current = setInterval(() => load(true), REFRESH_INTERVAL_MS);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [load]);

  // URL hash sync for shareable drawer: /markets#btcb-usdt
  useEffect(() => {
    const slug = window.location.hash.replace('#', '');
    if (slug && pairsRef.current.length > 0) {
      const match = pairsRef.current.find((p) => p.slug === slug);
      if (match) setSelectedPair(match);
    }
  }, [allPairs]);

  const openPair = useCallback((pair: MarketPair) => {
    setSelectedPair(pair);
    window.history.replaceState(null, '', `#${pair.slug}`);
  }, []);

  const closePair = useCallback(() => {
    setSelectedPair(null);
    window.history.replaceState(null, '', window.location.pathname);
  }, []);

  const visiblePairs = sortPairs(filterPairs(allPairs, filter, search), sort);

  // Last-updated label
  const updatedLabel = lastUpdated
    ? `Updated ${Math.round((Date.now() - lastUpdated.getTime()) / 1000)}s ago`
    : null;

  return (
    <>
      <div className={styles.container}>
        {/* Header */}
        <MarketsHeader />

        {/* Overview cards */}
        {loading
          ? <div className={styles.cardsSkeleton} />
          : <MarketOverviewCards pairs={allPairs} />
        }

        {/* Filter bar */}
        <MarketsFilterBar
          activeFilter={filter}
          activeSort={sort}
          search={search}
          onFilter={setFilter}
          onSort={setSort}
          onSearch={setSearch}
        />

        {/* Results meta row */}
        {!loading && (
          <div className={styles.metaRow}>
            <span className={styles.resultsCount}>
              {visiblePairs.length} pair{visiblePairs.length !== 1 ? 's' : ''}
              {filter !== 'all' || search ? ' matching filters' : ' total'}
            </span>
            <div className={styles.refreshRow}>
              {updatedLabel && (
                <span className={styles.updatedLabel}>
                  {refreshing ? '↻ Refreshing…' : updatedLabel}
                </span>
              )}
              <button
                className={styles.refreshBtn}
                onClick={() => load(true)}
                disabled={refreshing}
                aria-label="Refresh market data"
              >
                ↻
              </button>
            </div>
          </div>
        )}

        {/* Table or skeleton */}
        {loading
          ? <TableSkeleton />
          : <BotReadyPairsTable
              pairs={visiblePairs}
              search={search}
              sort={sort}
              onSort={setSort}
              onRowClick={openPair}
            />
        }

        {/* Footer CTA */}
        <div className={styles.footerCta}>
          <p className={styles.footerText}>
            Can&apos;t find your pair? MyDexBot supports new pairs as liquidity and DEX routing improve.
          </p>
          <a href="/fund-wallet" className={styles.footerLink}>
            Learn how to fund your wallet →
          </a>
        </div>
      </div>

      {/* Pair drawer */}
      <PairDetailDrawer pair={selectedPair} onClose={closePair} />
    </>
  );
}
