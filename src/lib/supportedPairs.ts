// Supported pairs data layer — fetches from /api/pairs (BFF) and provides helpers

export type PairRecord = {
  id: string;
  token1: string | null;
  token2: string | null;
  asset1: string;
  asset2: string;
  router: string | null;
  pairAddress: string | null;
  dex: string;
};

export type PairStatus =
  | { isSupported: true; pair: PairRecord }
  | { isSupported: false; suggestions: PairRecord[] };

export type BotSupport = {
  gridBot: 'live' | 'coming_soon' | 'unavailable';
  arbitrageBot: 'live' | 'coming_soon' | 'unavailable';
  dcaBot: 'live' | 'coming_soon' | 'unavailable';
  aiAssistant: 'live' | 'coming_soon' | 'unavailable';
};

/** Fetch live pairs from the BFF route */
export async function fetchSupportedPairs(): Promise<PairRecord[]> {
  try {
    const res = await fetch('/api/pairs', { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Pairs fetch failed');
    const json = await res.json();
    return json.pairs ?? [];
  } catch {
    return [];
  }
}

/** Check if a given asset1/asset2 combo is supported */
export function getPairStatus(pairs: PairRecord[], asset1: string, asset2: string): PairStatus {
  const a1 = asset1.toUpperCase();
  const a2 = asset2.toUpperCase();

  const match = pairs.find(
    (p) =>
      (p.asset1.toUpperCase() === a1 && p.asset2.toUpperCase() === a2) ||
      (p.asset1.toUpperCase() === a2 && p.asset2.toUpperCase() === a1)
  );

  if (match) {
    return { isSupported: true, pair: match };
  }

  // Return up to 4 suggestions for the "not supported" state
  const suggestions = pairs.filter(
    (p) => p.asset1.toUpperCase() === a1 || p.asset2.toUpperCase() === a1 || p.asset1.toUpperCase() === a2
  ).slice(0, 4);

  return { isSupported: false, suggestions };
}

/** Bot compatibility — reflects real backend state as of V1 */
export function getBotSupport(pair: PairRecord | null): BotSupport {
  if (!pair || !pair.pairAddress || !pair.router) {
    return {
      gridBot: 'unavailable',
      arbitrageBot: 'coming_soon',
      dcaBot: 'coming_soon',
      aiAssistant: 'coming_soon',
    };
  }
  return {
    gridBot: 'live',
    arbitrageBot: 'coming_soon', // Backend guard active
    dcaBot: 'coming_soon',
    aiAssistant: 'coming_soon',
  };
}

/** Build the Grid Bot deep-link URL */
export function buildGridBotUrl(pair: PairRecord): string {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://app.mydexbot.com';
  const params = new URLSearchParams({
    asset1: pair.asset1,
    asset2: pair.asset2,
    ...(pair.pairAddress ? { pairAddress: pair.pairAddress } : {}),
    ...(pair.router ? { router: pair.router } : {}),
    type: 'grid',
  });
  return `${base}/grid-bot?${params.toString()}`;
}

/** Popular pairs for the index page — seeded from a curated static list */
export const POPULAR_PAIR_SLUGS = [
  'wbnb-to-usdt',
  'wbnb-to-busd',
  'btcb-to-usdt',
  'eth-to-usdt',
  'cake-to-wbnb',
  'link-to-usdt',
];
