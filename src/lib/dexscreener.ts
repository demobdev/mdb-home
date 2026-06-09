// Shared DexScreener fetch utilities — used by both route handlers and server components

const DEXSCREENER = 'https://api.dexscreener.com';

export type DexPair = {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken: { address: string; name: string; symbol: string };
  quoteToken: { address: string; name: string; symbol: string };
  priceNative: string;
  priceUsd: string | null;
  txns: Record<string, { buys: number; sells: number }>;
  volume: Record<string, number>;
  priceChange: Record<string, number> | null;
  liquidity: { usd: number | null; base: number; quote: number } | null;
  fdv: number | null;
  marketCap: number | null;
  pairCreatedAt: number | null;
  info?: { imageUrl?: string | null };
};

export type NormalizedPair = {
  id: string;
  asset1: string;
  asset2: string;
  token1: string | null;
  token2: string | null;
  logoUrl1: string | null;
  logoUrl2: string | null;
  router: string;
  pairAddress: string | null;
  dex: string;
  priceUsd: number | null;
  priceNative: number | null;
  liquidityUsd: number | null;
  volume24h: number | null;
  priceChange24h: number | null;
  priceChange1h: number | null;
  priceChange6h: number | null;
  buys24h: number | null;
  sells24h: number | null;
  marketCap: number | null;
  fdv: number | null;
  pairCreatedAt: number | null;
  dexUrl: string | null;
};

const DEX_NAMES: Record<string, string> = {
  pancakeswap: 'PancakeSwap',
  pancakeswap_v3: 'PancakeSwap V3',
  sushiswap: 'SushiSwap',
  uniswap: 'Uniswap',
  biswap: 'Biswap',
};

function formatDexName(dexId: string): string {
  return DEX_NAMES[dexId?.toLowerCase()] || dexId || 'PancakeSwap';
}

// TrustWallet BSC asset CDN — works for any token with a contract address
function twLogo(address: string | null): string | null {
  if (!address) return null;
  return `https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/smartchain/assets/${address}/logo.png`;
}

function normalizePair(raw: DexPair, asset1: string, asset2: string): NormalizedPair {
  const baseAddr = raw.baseToken?.address || null;
  const quoteAddr = raw.quoteToken?.address || null;

  // DexScreener provides the base token image in info.imageUrl
  const dexLogo1 = raw.info?.imageUrl || null;

  return {
    id: `${asset1}-${asset2}`,
    asset1,
    asset2,
    token1: baseAddr,
    token2: quoteAddr,
    logoUrl1: dexLogo1 ?? twLogo(baseAddr),
    logoUrl2: twLogo(quoteAddr),
    router: raw.dexId || 'pancakeswap',
    pairAddress: raw.pairAddress || null,
    dex: formatDexName(raw.dexId),
    priceUsd: raw.priceUsd ? parseFloat(raw.priceUsd) : null,
    priceNative: raw.priceNative ? parseFloat(raw.priceNative) : null,
    liquidityUsd: raw.liquidity?.usd ?? null,
    volume24h: raw.volume?.h24 ?? null,
    priceChange24h: raw.priceChange?.h24 ?? null,
    priceChange1h: raw.priceChange?.h1 ?? null,
    priceChange6h: raw.priceChange?.h6 ?? null,
    buys24h: raw.txns?.h24?.buys ?? null,
    sells24h: raw.txns?.h24?.sells ?? null,
    marketCap: raw.marketCap ?? null,
    fdv: raw.fdv ?? null,
    pairCreatedAt: raw.pairCreatedAt ?? null,
    dexUrl: raw.url ?? null,
  };
}

/** Search DexScreener for a BSC pair by symbol */
export async function searchBscPair(asset1: string, asset2: string): Promise<NormalizedPair | null> {
  try {
    const res = await fetch(
      `${DEXSCREENER}/latest/dex/search?q=${encodeURIComponent(`${asset1} ${asset2}`)}`,
      { next: { revalidate: 30 } }
    );
    if (!res.ok) return null;
    const data = await res.json();

    // Try exact match first (base=asset1, quote=asset2)
    let match = (data?.pairs || []).find(
      (p: DexPair) =>
        p.chainId === 'bsc' &&
        p.baseToken?.symbol?.toUpperCase() === asset1.toUpperCase() &&
        p.quoteToken?.symbol?.toUpperCase() === asset2.toUpperCase()
    );

    // Fall back to any BSC pair containing both symbols
    if (!match) {
      match = (data?.pairs || []).find(
        (p: DexPair) =>
          p.chainId === 'bsc' &&
          (p.baseToken?.symbol?.toUpperCase() === asset1.toUpperCase() ||
            p.quoteToken?.symbol?.toUpperCase() === asset1.toUpperCase()) &&
          (p.baseToken?.symbol?.toUpperCase() === asset2.toUpperCase() ||
            p.quoteToken?.symbol?.toUpperCase() === asset2.toUpperCase())
      );
    }

    if (!match) return null;
    return normalizePair(match, asset1, asset2);
  } catch {
    return null;
  }
}

const SEED_PAIRS = [
  { asset1: 'WBNB', asset2: 'USDT' },
  { asset1: 'WBNB', asset2: 'BUSD' },
  { asset1: 'BTCB', asset2: 'USDT' },
  { asset1: 'ETH',  asset2: 'USDT' },
  { asset1: 'CAKE', asset2: 'WBNB' },
  { asset1: 'LINK', asset2: 'USDT' },
  { asset1: 'ETH',  asset2: 'WBNB' },
  { asset1: 'USDT', asset2: 'BUSD' },
];

/** Fetch all seeded pairs in parallel */
export async function fetchAllPairs(): Promise<NormalizedPair[]> {
  const results = await Promise.allSettled(
    SEED_PAIRS.map(({ asset1, asset2 }) => searchBscPair(asset1, asset2))
  );
  return results
    .map((r) => (r.status === 'fulfilled' ? r.value : null))
    .filter((p): p is NormalizedPair => p !== null);
}

export const FALLBACK_PAIRS: NormalizedPair[] = [
  { id: 'WBNB-USDT', asset1: 'WBNB', asset2: 'USDT', token1: null, token2: null, logoUrl1: null, logoUrl2: null, router: 'pancakeswap', pairAddress: null, dex: 'PancakeSwap', priceUsd: null, priceNative: null, liquidityUsd: null, volume24h: null, priceChange24h: null, priceChange1h: null, priceChange6h: null, buys24h: null, sells24h: null, marketCap: null, fdv: null, pairCreatedAt: null, dexUrl: null },
  { id: 'ETH-USDT',  asset1: 'ETH',  asset2: 'USDT', token1: null, token2: null, logoUrl1: null, logoUrl2: null, router: 'pancakeswap', pairAddress: null, dex: 'PancakeSwap', priceUsd: null, priceNative: null, liquidityUsd: null, volume24h: null, priceChange24h: null, priceChange1h: null, priceChange6h: null, buys24h: null, sells24h: null, marketCap: null, fdv: null, pairCreatedAt: null, dexUrl: null },
];
