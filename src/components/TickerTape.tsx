'use client';

import { useState, useEffect } from 'react';
import styles from './TickerTape.module.css';

const FALLBACK_DATA = [
  { symbol: 'BTC/USDT', price: '64,242.00', change: '+2.45%' },
  { symbol: 'ETH/USDT', price: '3,452.12', change: '+1.82%' },
  { symbol: 'SOL/USDT', price: '142.33', change: '-0.54%' },
  { symbol: 'BNB/USDT', price: '582.10', change: '+0.12%' },
  { symbol: 'ADA/USDT', price: '0.45', change: '-1.22%' },
  { symbol: 'XRP/USDT', price: '0.52', change: '+0.44%' },
  { symbol: 'DOT/USDT', price: '7.12', change: '+2.11%' },
  { symbol: 'MATIC/USDT', price: '0.72', change: '-0.88%' },
];

export default function TickerTape() {
  const [data, setData] = useState(FALLBACK_DATA);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    async function fetchPrices() {
      try {
        const response = await fetch('/api/ticker', {
          cache: 'no-cache'
        });
        if (!response.ok) throw new Error('API request failed');
        
        const json = await response.json();
        
        const filtered = json.map((item: any) => {
            const price = parseFloat(item.lastPrice);
            const formattedPrice = price < 0.1 ? price.toFixed(6) : price.toLocaleString(undefined, { minimumFractionDigits: 2 });
            const change = parseFloat(item.priceChangePercent);
            return {
              symbol: item.symbol.replace('USDT', '/USDT'),
              price: formattedPrice,
              change: (change >= 0 ? '+' : '') + change.toFixed(2) + '%'
            };
          });
        
        if (filtered.length > 0) setData(filtered);
      } catch (e) {
        console.warn('Ticker API fetch failed, using fallback market data.');
      }
    }

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000); 
    return () => clearInterval(interval);
  }, []);

  // Triple the data to ensure seamless loop
  const displayData = [...data, ...data, ...data];

  // Prevent hydration mismatch by only rendering content on the client
  if (!mounted) {
    return (
      <div className={styles.tickerContainer} style={{ visibility: 'hidden' }}>
        <div className={styles.tickerTrack}>
          {FALLBACK_DATA.map((item, idx) => (
            <div key={idx} className={styles.tickerItem}>
              <span className={styles.symbol}>{item.symbol}</span>
              <span className={styles.price}>${item.price}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tickerContainer}>
      <div className={styles.tickerTrack}>
        <div className={styles.tickerContent}>
          {data.map((item, idx) => (
            <div key={idx} className={styles.tickerItem}>
              <span className={styles.symbol}>{item.symbol}</span>
              <span className={styles.price}>${item.price}</span>
              <span className={item.change.startsWith('+') ? styles.positive : styles.negative}>
                {item.change}
              </span>
            </div>
          ))}
        </div>
        <div className={styles.tickerContent}>
          {data.map((item, idx) => (
            <div key={idx} className={styles.tickerItem}>
              <span className={styles.symbol}>{item.symbol}</span>
              <span className={styles.price}>${item.price}</span>
              <span className={item.change.startsWith('+') ? styles.positive : styles.negative}>
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
