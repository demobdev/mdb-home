// marketPairs.ts — normalized MarketPair type and scoring logic

import type { NormalizedPair } from '@/lib/dexscreener';

export type BotStatus =
  | 'bot_ready'
  | 'grid_ready'
  | 'price_only'
  | 'low_liquidity'
  | 'unsupported'
  | 'coming_soon';

export type MarketPair = {
  id: string;
  slug: string;
  baseSymbol: string;
  quoteSymbol: string;
  logoUrl1: string | null;
  logoUrl2: string | null;
  dex: string;
  chain: string;
  pairAddress: string | null;
  priceUsd: number | null;
  priceNative: number | null;
  change24h: number | null;
  change1h: number | null;
  liquidityUsd: number | null;
  volume24hUsd: number | null;
  marketCap: number | null;
  buys24h: number | null;
  sells24h: number | null;
  botStatus: BotStatus;
  supportsGridBot: boolean;
  needsGasToken: 'BNB' | 'ETH' | null;
  warnings: string[];
  score: number;
};

const LOW_LIQUIDITY_THRESHOLD = 50_000; // $50K
const BLUE_CHIPS = ['WBNB', 'ETH', 'BTCB', 'USDT', 'USDC', 'BUSD', 'CAKE', 'LINK', 'BNB'];

function computeBotStatus(pair: NormalizedPair): BotStatus {
  if (!pair.pairAddress || !pair.router) return 'unsupported';
  if (pair.liquidityUsd !== null && pair.liquidityUsd < LOW_LIQUIDITY_THRESHOLD) return 'low_liquidity';
  if (pair.priceUsd === null) return 'price_only';
  return 'bot_ready';
}

function computeScore(pair: NormalizedPair, status: BotStatus): number {
  let score = 0;
  if (status === 'bot_ready') score += 1000;
  if (status === 'low_liquidity') score += 300;
  if (pair.liquidityUsd) score += Math.min(pair.liquidityUsd / 1000, 500);
  if (pair.volume24h) score += Math.min(pair.volume24h / 5000, 300);
  const isBlueChip =
    BLUE_CHIPS.includes(pair.asset1.toUpperCase()) &&
    BLUE_CHIPS.includes(pair.asset2.toUpperCase());
  if (isBlueChip) score += 200;
  return Math.round(score);
}

export function normalizeToMarketPair(pair: NormalizedPair): MarketPair {
  const botStatus = computeBotStatus(pair);
  const score = computeScore(pair, botStatus);
  const warnings: string[] = [];

  if (pair.liquidityUsd !== null && pair.liquidityUsd < LOW_LIQUIDITY_THRESHOLD) {
    warnings.push('Low liquidity — higher slippage risk');
  }
  if (botStatus === 'unsupported') {
    warnings.push('Pair not currently supported for bot trading');
  }

  return {
    id: pair.id,
    slug: `${pair.asset1.toLowerCase()}-${pair.asset2.toLowerCase()}`,
    baseSymbol: pair.asset1,
    quoteSymbol: pair.asset2,
    logoUrl1: pair.logoUrl1,
    logoUrl2: pair.logoUrl2,
    dex: pair.dex,
    chain: 'BNB Smart Chain',
    pairAddress: pair.pairAddress,
    priceUsd: pair.priceUsd,
    priceNative: pair.priceNative,
    change24h: pair.priceChange24h,
    change1h: pair.priceChange1h,
    liquidityUsd: pair.liquidityUsd,
    volume24hUsd: pair.volume24h,
    marketCap: pair.marketCap,
    buys24h: pair.buys24h,
    sells24h: pair.sells24h,
    botStatus,
    supportsGridBot: botStatus === 'bot_ready',
    needsGasToken: 'BNB',
    warnings,
    score,
  };
}

export type SortKey = 'volume' | 'liquidity' | 'change24h' | 'price' | 'score';
export type FilterKey = 'all' | 'bot_ready' | 'grid' | 'low_liquidity' | 'unsupported' | 'pancakeswap' | 'sushiswap' | 'uniswap';

export function sortPairs(pairs: MarketPair[], key: SortKey): MarketPair[] {
  return [...pairs].sort((a, b) => {
    switch (key) {
      case 'volume':    return (b.volume24hUsd ?? 0) - (a.volume24hUsd ?? 0);
      case 'liquidity': return (b.liquidityUsd ?? 0) - (a.liquidityUsd ?? 0);
      case 'change24h': return (b.change24h ?? 0) - (a.change24h ?? 0);
      case 'price':     return (b.priceUsd ?? 0) - (a.priceUsd ?? 0);
      case 'score':
      default:          return b.score - a.score;
    }
  });
}

export function filterPairs(pairs: MarketPair[], filter: FilterKey, search: string): MarketPair[] {
  let result = pairs;

  if (filter !== 'all') {
    result = result.filter((p) => {
      if (filter === 'bot_ready' || filter === 'grid') return p.botStatus === 'bot_ready';
      if (filter === 'low_liquidity') return p.botStatus === 'low_liquidity';
      if (filter === 'unsupported') return p.botStatus === 'unsupported';
      if (filter === 'pancakeswap') return p.dex.toLowerCase().includes('pancake');
      if (filter === 'sushiswap')   return p.dex.toLowerCase().includes('sushi');
      if (filter === 'uniswap')     return p.dex.toLowerCase().includes('uniswap');
      return true;
    });
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.baseSymbol.toLowerCase().includes(q) ||
        p.quoteSymbol.toLowerCase().includes(q) ||
        p.dex.toLowerCase().includes(q)
    );
  }

  return result;
}

export function fmt(n: number | null, prefix = '', decimals = 2): string {
  if (n == null) return '—';
  if (n >= 1_000_000_000) return `${prefix}${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `${prefix}${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return `${prefix}${(n / 1_000).toFixed(1)}K`;
  return `${prefix}${n.toFixed(decimals)}`;
}
