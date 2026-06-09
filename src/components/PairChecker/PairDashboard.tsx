'use client';

import { useState, useEffect, useCallback } from 'react';
import { NormalizedPair } from '@/lib/dexscreener';
import { getBotSupport, buildGridBotUrl } from '@/lib/supportedPairs';
import BotCompatibility from '@/components/PairChecker/BotCompatibility';
import styles from './PairDashboard.module.css';

// ── Skeleton loader ──────────────────────────────────────────────────────────
function Skeleton({ w, h, r }: { w?: string; h?: string; r?: string }) {
  return (
    <div
      className={styles.skeleton}
      style={{ width: w ?? '100%', height: h ?? '16px', borderRadius: r ?? '6px' }}
    />
  );
}

// ── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  sub,
  positive,
  loading,
}: {
  label: string;
  value: string | null;
  sub?: string;
  positive?: boolean;
  loading: boolean;
}) {
  return (
    <div className={styles.statCard}>
      <span className={styles.statLabel}>{label}</span>
      {loading ? (
        <Skeleton w="80%" h="22px" />
      ) : (
        <span
          className={`${styles.statValue} ${
            positive === true ? styles.positive : positive === false ? styles.negative : ''
          }`}
        >
          {value ?? '—'}
        </span>
      )}
      {sub && <span className={styles.statSub}>{sub}</span>}
    </div>
  );
}

// ── Buy/Sell Ratio Bar ───────────────────────────────────────────────────────
function TradingActivity({
  pair,
  loading,
}: {
  pair: NormalizedPair | null;
  loading: boolean;
}) {
  const buys = pair?.buys24h ?? 0;
  const sells = pair?.sells24h ?? 0;
  const total = buys + sells;
  const buyPct = total > 0 ? Math.round((buys / total) * 100) : 50;

  return (
    <div className={styles.activityCard}>
      <h3 className={styles.sectionHeading}>24h Trading Activity</h3>
      {loading ? (
        <Skeleton h="20px" />
      ) : (
        <>
          <div className={styles.ratioBar}>
            <div className={styles.ratioFill} style={{ width: `${buyPct}%` }} />
          </div>
          <div className={styles.ratioLabels}>
            <span className={styles.buyLabel}>🟢 {buys.toLocaleString()} Buys ({buyPct}%)</span>
            <span className={styles.sellLabel}>🔴 {sells.toLocaleString()} Sells ({100 - buyPct}%)</span>
          </div>
          <div className={styles.txnGrid}>
            {(['h1', 'h6', 'h24'] as const).map((tf) => {
              const b = (pair as Record<string, unknown>)?.[`buys${tf}`] as number | null;
              const s = (pair as Record<string, unknown>)?.[`sells${tf}`] as number | null;
              const labels: Record<string, string> = { h1: '1H', h6: '6H', h24: '24H' };
              return (
                <div key={tf} className={styles.txnCell}>
                  <span className={styles.txnLabel}>{labels[tf]}</span>
                  <span className={styles.txnBuys}>{b != null ? `${b} B` : '—'}</span>
                  <span className={styles.txnSells}>{s != null ? `${s} S` : '—'}</span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ── Converter ────────────────────────────────────────────────────────────────
function MiniConverter({ pair, loading }: { pair: NormalizedPair | null; loading: boolean }) {
  const [amount, setAmount] = useState('1');
  const output =
    pair?.priceNative != null && !isNaN(parseFloat(amount))
      ? (parseFloat(amount) * pair.priceNative).toLocaleString(undefined, { maximumFractionDigits: 6 })
      : null;

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://app.mydexbot.com';

  return (
    <div className={styles.converterCard}>
      <h3 className={styles.sectionHeading}>Converter</h3>
      <div className={styles.converterRow}>
        <div className={styles.converterField}>
          <span className={styles.converterLabel}>{pair?.asset1 ?? '—'}</span>
          <input
            className={styles.converterInput}
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <span className={styles.converterEq}>=</span>
        <div className={styles.converterField}>
          <span className={styles.converterLabel}>{pair?.asset2 ?? '—'}</span>
          {loading ? (
            <Skeleton h="40px" />
          ) : (
            <div className={styles.converterOutput}>{output ?? '—'}</div>
          )}
        </div>
      </div>
      {pair?.priceUsd != null && (
        <p className={styles.converterUsd}>
          ≈ ${(parseFloat(amount) * pair.priceUsd).toLocaleString(undefined, { maximumFractionDigits: 2 })} USD
        </p>
      )}
      <div className={styles.converterCtaRow}>
        {pair?.pairAddress ? (
          <a
            href={buildGridBotUrl(pair)}
            className={styles.btnPrimary}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Grid Bot
          </a>
        ) : (
          <button className={styles.btnDisabled} disabled>Start Grid Bot</button>
        )}
        <a href={appUrl} className={styles.btnOutline} target="_blank" rel="noopener noreferrer">
          Open App
        </a>
      </div>
    </div>
  );
}

// ── Chart Embed ──────────────────────────────────────────────────────────────
function ChartEmbed({ pairAddress, loading }: { pairAddress: string | null; loading: boolean }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  if (loading || !pairAddress) {
    return (
      <div className={styles.chartCard}>
        <h3 className={styles.sectionHeading}>Price Chart</h3>
        <Skeleton h="600px" r="12px" />
      </div>
    );
  }

  return (
    <div className={styles.chartCard}>
      <h3 className={styles.sectionHeading}>
        Price Chart
        <span className={styles.chartBadge}>via DexScreener</span>
      </h3>
      {!iframeLoaded && <Skeleton h="600px" r="12px" />}
      <iframe
        src={`https://dexscreener.com/bsc/${pairAddress}?embed=1&theme=dark&info=0&trades=0`}
        className={styles.chartFrame}
        style={{ display: iframeLoaded ? 'block' : 'none', border: 0 }}
        onLoad={() => setIframeLoaded(true)}
        title="Price Chart"
        allow="clipboard-write"
      />
    </div>
  );
}

// ── FAQ ──────────────────────────────────────────────────────────────────────
const FAQ = [
  { q: 'Can I trade this pair with a MyDexBot bot?', a: 'If the pair shows "Grid Bot Available", you can use it with a Grid Bot. Arbitrage and DCA bots are in active development.' },
  { q: 'Which DEX does MyDexBot use for this pair?', a: 'MyDexBot currently supports PancakeSwap and SushiSwap on BNB Smart Chain.' },
  { q: 'Why is my pair unavailable?', a: 'Not every token pair has sufficient liquidity or DEX support. Try a blue-chip pair like WBNB/USDT.' },
  { q: 'What does liquidity mean?', a: 'Liquidity is the total value of tokens in the pool. Higher liquidity means tighter spreads and less slippage when trading.' },
  { q: 'What is WBNB?', a: 'WBNB is Wrapped BNB — the ERC-20 compatible version of BNB used in DEX trading pairs.' },
];

// ── Main Dashboard ────────────────────────────────────────────────────────────
type Props = { asset1: string; asset2: string };

export default function PairDashboard({ asset1, asset2 }: Props) {
  const [pair, setPair] = useState<NormalizedPair | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ asset1, asset2, amount: '1' });
      const res = await fetch(`/api/quote?${params}`);
      const data = await res.json();

      if (!res.ok || data.error) {
        setError('Live data unavailable for this pair right now.');
        setPair(null);
      } else {
        // Build a NormalizedPair from the quote response
        setPair({
          id: `${asset1}-${asset2}`,
          asset1,
          asset2,
          token1: null,
          token2: null,
          router: data.dex || 'pancakeswap',
          pairAddress: data.pairAddress || null,
          dex: data.dex || 'PancakeSwap',
          priceUsd: data.priceUsd,
          priceNative: data.actualPrice,
          liquidityUsd: data.liquidityUsd,
          volume24h: data.volume24h,
          priceChange24h: data.priceChange24h,
          priceChange1h: data.priceChange1h,
          priceChange6h: null,
          buys24h: data.buys24h,
          sells24h: data.sells24h,
          marketCap: data.marketCap,
          fdv: data.fdv,
          pairCreatedAt: null,
          dexUrl: null,
        });
      }
    } catch {
      setError('Live data unavailable for this pair right now.');
    } finally {
      setLoading(false);
    }
  }, [asset1, asset2]);

  useEffect(() => { load(); }, [load]);

  const botSupport = getBotSupport(pair);
  const change24h = pair?.priceChange24h;
  const isUp = change24h != null && change24h >= 0;

  function fmt(n: number | null, prefix = '', decimals = 2): string {
    if (n == null) return '—';
    if (n >= 1_000_000_000) return `${prefix}${(n / 1_000_000_000).toFixed(1)}B`;
    if (n >= 1_000_000) return `${prefix}${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${prefix}${(n / 1_000).toFixed(1)}K`;
    return `${prefix}${n.toFixed(decimals)}`;
  }

  return (
    <div className={styles.dashboard}>
      {/* Price Hero */}
      <div className={styles.priceHero}>
        <div className={styles.pairTitle}>
          {loading ? <Skeleton w="200px" h="36px" /> : (
            <h1 className={styles.pairName}>{asset1}<span>/</span>{asset2}</h1>
          )}
          <span className={styles.network}>BNB Smart Chain · {pair?.dex ?? 'PancakeSwap'}</span>
        </div>
        <div className={styles.priceBlock}>
          {loading ? (
            <>
              <Skeleton w="180px" h="48px" />
              <Skeleton w="80px" h="28px" />
            </>
          ) : error ? (
            <p className={styles.errorMsg}>{error}</p>
          ) : (
            <>
              <span className={styles.priceUsd}>
                {pair?.priceUsd != null ? `$${pair.priceUsd.toLocaleString(undefined, { maximumFractionDigits: 6 })}` : '—'}
              </span>
              {change24h != null && (
                <span className={`${styles.changeBadge} ${isUp ? styles.positive : styles.negative}`}>
                  {isUp ? '▲' : '▼'} {Math.abs(change24h).toFixed(2)}% 24h
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className={styles.statsRow}>
        <StatCard label="24h Volume" value={fmt(pair?.volume24h, '$')} loading={loading} />
        <StatCard label="Liquidity" value={fmt(pair?.liquidityUsd, '$')} loading={loading} />
        <StatCard label="Market Cap" value={fmt(pair?.marketCap, '$')} loading={loading} />
        <StatCard label="1h Change" value={pair?.priceChange1h != null ? `${pair.priceChange1h > 0 ? '+' : ''}${pair.priceChange1h.toFixed(2)}%` : null} positive={pair?.priceChange1h != null ? pair.priceChange1h >= 0 : undefined} loading={loading} />
        <StatCard label="FDV" value={fmt(pair?.fdv, '$')} loading={loading} />
      </div>

      {/* Chart + Converter side by side on desktop */}
      <div className={styles.mainGrid}>
        <div className={styles.chartCol}>
          <ChartEmbed pairAddress={pair?.pairAddress ?? null} loading={loading} />
        </div>
        <div className={styles.sideCol}>
          <MiniConverter pair={pair} loading={loading} />
          <TradingActivity pair={pair} loading={loading} />
        </div>
      </div>

      {/* Bot Compatibility */}
      <div className={styles.section}>
        <BotCompatibility support={botSupport} />
      </div>

      {/* FAQ */}
      <div className={styles.faq}>
        <h2 className={styles.faqHeading}>Frequently Asked Questions</h2>
        {FAQ.map((item) => (
          <details key={item.q} className={styles.faqItem}>
            <summary className={styles.faqQ}>{item.q}</summary>
            <p className={styles.faqA}>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
