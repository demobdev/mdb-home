'use client';

import { useState, useEffect } from 'react';
import type { MarketPair } from '@/lib/marketPairs';
import { fmt } from '@/lib/marketPairs';
import TokenIcon from './TokenIcon';
import styles from './PairDetailDrawer.module.css';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.mydexbot.com';

type Props = {
  pair: MarketPair | null;
  onClose: () => void;
};

export default function PairDetailDrawer({ pair, onClose }: Props) {
  const [showChart, setShowChart] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Reset chart state when pair changes
  useEffect(() => {
    setShowChart(false);
    setIframeLoaded(false);
  }, [pair?.id]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (pair) document.body.style.overflow = 'hidden';
    else       document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [pair]);

  if (!pair) return null;

  const isUp = (pair.change24h ?? 0) >= 0;
  const botUrl = `${APP_URL}/grid-bot?asset1=${pair.baseSymbol}&asset2=${pair.quoteSymbol}${pair.pairAddress ? `&pairAddress=${pair.pairAddress}` : ''}`;

  return (
    <>
      {/* Backdrop */}
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      {/* Drawer */}
      <aside className={styles.drawer} role="dialog" aria-label={`${pair.baseSymbol}/${pair.quoteSymbol} details`}>
        {/* Header */}
        <div className={styles.drawerHeader}>
          <div className={styles.drawerPair}>
            <div className={styles.iconGroup}>
              <TokenIcon symbol={pair.baseSymbol} logoUrl={pair.logoUrl1} size={36} />
              <TokenIcon symbol={pair.quoteSymbol} logoUrl={pair.logoUrl2} size={36} className={styles.iconOverlap} />
            </div>
            <div>
              <h2 className={styles.drawerTitle}>
                {pair.baseSymbol}<span className={styles.slash}>/</span>{pair.quoteSymbol}
              </h2>
              <span className={styles.drawerDex}>{pair.dex} · {pair.chain}</span>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Price Row */}
        <div className={styles.priceRow}>
          <span className={styles.drawerPrice}>
            {pair.priceUsd != null
              ? `$${pair.priceUsd.toLocaleString(undefined, { maximumFractionDigits: pair.priceUsd < 1 ? 6 : 2 })}`
              : '—'}
          </span>
          {pair.change24h != null && (
            <span className={`${styles.changeBadge} ${isUp ? styles.up : styles.down}`}>
              {isUp ? '▲' : '▼'} {Math.abs(pair.change24h).toFixed(2)}% 24h
            </span>
          )}
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          {[
            { label: '24h Volume',  value: fmt(pair.volume24hUsd, '$') },
            { label: 'Liquidity',   value: fmt(pair.liquidityUsd, '$') },
            { label: 'Market Cap',  value: fmt(pair.marketCap, '$') },
            { label: '1h Change',   value: pair.change1h != null ? `${pair.change1h >= 0 ? '+' : ''}${pair.change1h.toFixed(2)}%` : '—' },
            { label: 'Buys 24h',    value: pair.buys24h?.toLocaleString() ?? '—' },
            { label: 'Sells 24h',   value: pair.sells24h?.toLocaleString() ?? '—' },
          ].map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={styles.statLabel}>{s.label}</span>
              <span className={styles.statValue}>{s.value}</span>
            </div>
          ))}
        </div>

        {/* Bot Compatibility */}
        <div className={styles.botSection}>
          <h3 className={styles.sectionHeading}>Bot Compatibility</h3>
          <div className={styles.botGrid}>
            <div className={`${styles.botItem} ${pair.supportsGridBot ? styles.botLive : styles.botSoon}`}>
              <span className={styles.botIcon}>⊞</span>
              <span className={styles.botName}>Grid Bot</span>
              <span className={styles.botStatus}>{pair.supportsGridBot ? 'Available' : 'N/A'}</span>
            </div>
            <div className={`${styles.botItem} ${styles.botLive}`}>
              <span className={styles.botIcon}>⇄</span>
              <span className={styles.botName}>Arbitrage Bot</span>
              <span className={styles.botStatus}>Available</span>
            </div>
            <div className={`${styles.botItem} ${styles.botSoon}`}>
              <span className={styles.botIcon}>↓</span>
              <span className={styles.botName}>DCA Bot</span>
              <span className={styles.botStatus}>Coming soon</span>
            </div>
          </div>

          {pair.needsGasToken && (
            <div className={styles.gasWarn}>
              ⛽ Gas required: <strong>{pair.needsGasToken}</strong> — keep a small balance for transaction fees.
            </div>
          )}

          {pair.warnings.map((w) => (
            <div key={w} className={styles.warningRow}>⚠ {w}</div>
          ))}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {pair.supportsGridBot ? (
            <a href={botUrl} className={styles.btnPrimary} target="_blank" rel="noopener noreferrer">
              Start Grid Bot →
            </a>
          ) : (
            <a
              href={`${APP_URL}/onboarding?step=fund-wallet`}
              className={styles.btnPrimary}
              target="_blank" rel="noopener noreferrer"
            >
              Fund Wallet
            </a>
          )}
          <button
            className={styles.btnChart}
            onClick={() => setShowChart(true)}
          >
            {showChart ? 'Chart loading…' : 'Open advanced chart'}
          </button>
        </div>

        {/* Advanced Chart — demoted iframe */}
        {showChart && pair.pairAddress && (
          <div className={styles.chartSection}>
            <div className={styles.chartHeader}>
              <span className={styles.sectionHeading}>Advanced Chart</span>
              <span className={styles.chartBadge}>via DexScreener</span>
            </div>
            {!iframeLoaded && (
              <div className={styles.chartSkeleton}>Loading chart…</div>
            )}
            <iframe
              src={`https://dexscreener.com/bsc/${pair.pairAddress}?embed=1&theme=dark&info=0&trades=0`}
              className={styles.chartFrame}
              style={{ display: iframeLoaded ? 'block' : 'none', border: 0 }}
              onLoad={() => setIframeLoaded(true)}
              title="Advanced Chart"
              allow="clipboard-write"
            />
          </div>
        )}
        {showChart && !pair.pairAddress && (
          <div className={styles.noChart}>
            Advanced chart not available — no pair address found for this token.
          </div>
        )}
      </aside>
    </>
  );
}
