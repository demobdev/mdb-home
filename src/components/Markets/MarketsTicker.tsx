'use client';

import { useEffect, useRef } from 'react';
import styles from './MarketsTicker.module.css';

type TickerItem = {
  base: string;
  quote: string;
  price: number | null;
  change: number | null;
  slug: string;
};

export default function MarketsTicker({ items }: { items: TickerItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  // Clone for seamless infinite scroll
  const doubled = [...items, ...items];

  return (
    <div className={styles.strip}>
      <div className={styles.track} ref={trackRef}>
        {doubled.map((item, i) => {
          const isUp = (item.change ?? 0) >= 0;
          return (
            <a
              key={i}
              href={`/markets/${item.slug}`}
              className={styles.item}
            >
              <span className={styles.pair}>
                {item.base}/<span className={styles.quote}>{item.quote}</span>
              </span>
              {item.price != null && (
                <span className={styles.price}>
                  ${item.price.toLocaleString(undefined, { maximumFractionDigits: item.price < 1 ? 6 : 2 })}
                </span>
              )}
              {item.change != null && (
                <span className={isUp ? styles.up : styles.down}>
                  {isUp ? '+' : ''}{item.change.toFixed(2)}%
                </span>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export type { TickerItem };
