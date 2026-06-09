'use client';

import { useState } from 'react';
import styles from './TokenIcon.module.css';

type Props = {
  symbol: string;
  logoUrl: string | null;
  size?: number;
  className?: string;
};

// Gradient seeds by first char — keeps letter avatars consistent
const GRADIENTS: Record<string, string> = {
  W: 'linear-gradient(135deg, #f59e0b, #d97706)',
  E: 'linear-gradient(135deg, #6366f1, #4338ca)',
  B: 'linear-gradient(135deg, #f59e0b, #b45309)',
  U: 'linear-gradient(135deg, #22c55e, #15803d)',
  C: 'linear-gradient(135deg, #ec4899, #be185d)',
  L: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
  A: 'linear-gradient(135deg, #a855f7, #7e22ce)',
  S: 'linear-gradient(135deg, #f97316, #c2410c)',
  DEFAULT: 'linear-gradient(135deg, var(--color-neon), #1a6fa0)',
};

function getGradient(symbol: string): string {
  return GRADIENTS[symbol[0]?.toUpperCase()] ?? GRADIENTS.DEFAULT;
}

export default function TokenIcon({ symbol, logoUrl, size = 28, className }: Props) {
  const [failed, setFailed] = useState(false);

  if (logoUrl && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoUrl}
        alt={symbol}
        width={size}
        height={size}
        className={`${styles.icon} ${className ?? ''}`}
        style={{ width: size, height: size }}
        onError={() => setFailed(true)}
      />
    );
  }

  // Letter avatar fallback
  return (
    <div
      className={`${styles.avatar} ${className ?? ''}`}
      style={{
        width: size,
        height: size,
        background: getGradient(symbol),
        fontSize: Math.round(size * 0.38),
      }}
      aria-label={symbol}
    >
      {symbol.slice(0, 1).toUpperCase()}
    </div>
  );
}
