'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import type { MarketPair } from '@/lib/marketPairs';
import { normalizeToMarketPair } from '@/lib/marketPairs';
import type { NormalizedPair } from '@/lib/dexscreener';
import PairDetailDrawer from '@/components/Markets/PairDetailDrawer';

export default function PairSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const [pair, setPair] = useState<MarketPair | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/pairs');
        const data = await res.json();
        const all: MarketPair[] = (data.pairs as NormalizedPair[]).map(normalizeToMarketPair);
        const match = all.find((p) => p.slug === slug);
        if (match) setPair(match);
        else setNotFound(true);
      } catch {
        setNotFound(true);
      }
    }
    load();
  }, [slug]);

  const handleClose = () => {
    router.push('/markets');
  };

  if (notFound) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', minHeight: '60vh', gap: 16,
        fontFamily: 'var(--font-sans)', color: 'rgba(255,255,255,0.5)',
      }}>
        <span style={{ fontSize: 40 }}>🔍</span>
        <p style={{ fontSize: 18, color: 'var(--color-white)', fontFamily: 'var(--font-phonic)', margin: 0 }}>
          Pair not found
        </p>
        <p style={{ fontSize: 14, margin: 0 }}>
          <a href="/markets" style={{ color: 'var(--color-neon)', textDecoration: 'none' }}>
            ← Back to Markets
          </a>
        </p>
      </div>
    );
  }

  // Render the drawer open over a blurred markets background
  return (
    <>
      {/* Subtle backdrop content hint */}
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0.3,
        pointerEvents: 'none',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        color: 'rgba(255,255,255,0.4)',
      }}>
        Loading pair details…
      </div>
      <PairDetailDrawer pair={pair} onClose={handleClose} />
    </>
  );
}
