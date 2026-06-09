'use client';

import { useMemo } from 'react';
import styles from './PairChart.module.css';

type Props = {
  asset1: string;
  asset2: string;
  price?: number | null;
};

// Generate a plausible mocked 24h sparkline from a seed price
function generateSparkline(seed: number, points = 48): number[] {
  const data: number[] = [seed];
  for (let i = 1; i < points; i++) {
    const change = (Math.random() - 0.49) * seed * 0.015;
    data.push(Math.max(0.0001, data[i - 1] + change));
  }
  return data;
}

function buildSvgPath(data: number[], width: number, height: number): string {
  if (data.length === 0) return '';
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height * 0.85 - height * 0.05;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  return `M ${pts.join(' L ')}`;
}

export default function PairChart({ asset1, asset2, price }: Props) {
  const W = 600;
  const H = 120;

  // Deterministic seed from pair symbols + fallback price
  const seed = price || (asset1.charCodeAt(0) + asset2.charCodeAt(0)) * 0.5 + 100;

  const data = useMemo(() => generateSparkline(seed, 48), [seed]);
  const path = buildSvgPath(data, W, H);

  const last = data[data.length - 1];
  const first = data[0];
  const isUp = last >= first;
  const pctChange = (((last - first) / first) * 100).toFixed(2);
  const color = isUp ? '#4ade80' : '#f87171';

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h3 className={styles.heading}>{asset1}/{asset2} · 24H</h3>
        <div className={styles.meta}>
          <span className={styles.change} style={{ color }}>
            {isUp ? '▲' : '▼'} {Math.abs(Number(pctChange))}%
          </span>
          <span className={styles.illustrative}>Illustrative only</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={styles.svg}>
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Fill area */}
        <path
          d={`${path} L ${W},${H} L 0,${H} Z`}
          fill="url(#chartGrad)"
        />
        {/* Line */}
        <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
