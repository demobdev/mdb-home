'use client';

import { useState, useEffect, useCallback } from 'react';
import { PairRecord, getPairStatus, getBotSupport, buildGridBotUrl } from '@/lib/supportedPairs';
import { getToken, TOKENS } from '@/lib/tokens';
import styles from './ConverterWidget.module.css';

type Props = {
  pairs: PairRecord[];
  defaultAsset1?: string;
  defaultAsset2?: string;
};

export default function ConverterWidget({ pairs, defaultAsset1 = 'WBNB', defaultAsset2 = 'USDT' }: Props) {
  const [asset1, setAsset1] = useState(defaultAsset1);
  const [asset2, setAsset2] = useState(defaultAsset2);
  const [amount, setAmount] = useState('1');
  const [quote, setQuote] = useState<{ price: number | null; loading: boolean; error: string | null }>({
    price: null,
    loading: false,
    error: null,
  });

  const allSymbols = Object.keys(TOKENS);
  const pairStatus = getPairStatus(pairs, asset1, asset2);
  const activePair = pairStatus.isSupported ? pairStatus.pair : null;
  const botSupport = getBotSupport(activePair);
  const token1Meta = getToken(asset1);
  const token2Meta = getToken(asset2);

  const fetchQuote = useCallback(async () => {
    setQuote((q) => ({ ...q, loading: true, error: null }));
    try {
      const params = new URLSearchParams({ asset1, asset2, amount });
      const res = await fetch(`/api/quote?${params}`);
      const data = await res.json();
      if (!res.ok || data.error) {
        setQuote({ price: null, loading: false, error: data.error || 'Live quote unavailable for this pair right now.' });
      } else {
        setQuote({ price: data.price, loading: false, error: null });
      }
    } catch {
      setQuote({ price: null, loading: false, error: 'Live quote unavailable for this pair right now.' });
    }
  }, [asset1, asset2, amount]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  const handleSwitch = () => {
    setAsset1(asset2);
    setAsset2(asset1);
  };

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://app.mydexbot.com';

  return (
    <div className={styles.widget}>
      {/* Inputs row */}
      <div className={styles.inputsRow}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>From</label>
          <div className={styles.tokenRow}>
            {token1Meta && <img src={token1Meta.logoUrl} alt={asset1} className={styles.tokenLogo} />}
            <select className={styles.select} value={asset1} onChange={(e) => setAsset1(e.target.value)}>
              {allSymbols.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <input
            className={styles.amountInput}
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
          />
        </div>

        {/* Switch button */}
        <button className={styles.switchBtn} onClick={handleSwitch} aria-label="Switch pair">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 7h12M4 7l3-3M4 7l3 3M16 13H4M16 13l-3-3M16 13l-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className={styles.inputGroup}>
          <label className={styles.label}>To</label>
          <div className={styles.tokenRow}>
            {token2Meta && <img src={token2Meta.logoUrl} alt={asset2} className={styles.tokenLogo} />}
            <select className={styles.select} value={asset2} onChange={(e) => setAsset2(e.target.value)}>
              {allSymbols.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className={styles.outputField}>
            {quote.loading ? (
              <span className={styles.loadingDot}>···</span>
            ) : quote.error ? (
              <span className={styles.errorMsg}>—</span>
            ) : quote.price !== null ? (
              <span className={styles.outputValue}>{Number(quote.price).toLocaleString(undefined, { maximumFractionDigits: 6 })}</span>
            ) : (
              <span className={styles.placeholder}>—</span>
            )}
          </div>
        </div>
      </div>

      {/* Status badge */}
      <div className={styles.statusRow}>
        {pairStatus.isSupported ? (
          <span className={styles.badgeSupported}>
            ✓ Supported on {activePair?.dex || 'PancakeSwap'} · Grid Bot Available
          </span>
        ) : (
          <span className={styles.badgeUnsupported}>
            Conversion estimate available · Not currently supported for bot trading
          </span>
        )}
        <span className={styles.networkLabel}>Estimated via BNB Smart Chain</span>
      </div>

      {/* Error message */}
      {quote.error && (
        <p className={styles.quoteError}>{quote.error}</p>
      )}

      {/* CTAs */}
      <div className={styles.ctaRow}>
        {pairStatus.isSupported && activePair?.pairAddress ? (
          <a href={buildGridBotUrl(activePair)} className={styles.btnPrimary} target="_blank" rel="noopener noreferrer">
            Start Grid Bot
          </a>
        ) : (
          <button className={styles.btnDisabled} disabled>
            Start Grid Bot
          </button>
        )}

        <button className={`${styles.btnPill} ${styles.btnComingSoon}`} disabled>
          Arbitrage Bot <span className={styles.soonChip}>Soon</span>
        </button>

        <a href={appUrl} className={styles.btnOutline} target="_blank" rel="noopener noreferrer">
          Open App
        </a>
      </div>

      {/* Unsupported suggestions */}
      {!pairStatus.isSupported && pairStatus.suggestions.length > 0 && (
        <div className={styles.suggestions}>
          <p className={styles.suggestionsLabel}>Try a supported pair:</p>
          <div className={styles.suggestionsList}>
            {pairStatus.suggestions.map((s) => (
              <button
                key={s.id}
                className={styles.suggestionChip}
                onClick={() => { setAsset1(s.asset1); setAsset2(s.asset2); }}
              >
                {s.asset1}/{s.asset2}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
