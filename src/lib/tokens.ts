// BSC token metadata — source of truth for the Pair Checker UI
// Logos use CoinGecko CDN (public, no API key needed)

export type Token = {
  symbol: string;
  name: string;
  address: string; // BSC contract address
  decimals: number;
  logoUrl: string;
  isStablecoin: boolean;
};

const COINGECKO_CDN = 'https://assets.coingecko.com/coins/images';

export const TOKENS: Record<string, Token> = {
  WBNB: {
    symbol: 'WBNB',
    name: 'Wrapped BNB',
    address: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/825/small/bnb-icon2_2x.png`,
    isStablecoin: false,
  },
  BNB: {
    symbol: 'BNB',
    name: 'BNB',
    address: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/825/small/bnb-icon2_2x.png`,
    isStablecoin: false,
  },
  USDT: {
    symbol: 'USDT',
    name: 'Tether USD',
    address: '0x55d398326f99059fF775485246999027B3197955',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/325/small/Tether.png`,
    isStablecoin: true,
  },
  USDC: {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/6319/small/usdc.png`,
    isStablecoin: true,
  },
  BUSD: {
    symbol: 'BUSD',
    name: 'Binance USD',
    address: '0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/9576/small/BUSD.png`,
    isStablecoin: true,
  },
  ETH: {
    symbol: 'ETH',
    name: 'Ethereum (BSC)',
    address: '0x2170Ed0880ac9A755fd29B2688956BD959F933F8',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/279/small/ethereum.png`,
    isStablecoin: false,
  },
  BTCB: {
    symbol: 'BTCB',
    name: 'Bitcoin BEP2',
    address: '0x7130d2A12B9BCbFAe4f2634d864A1Ee1Ce3Ead9c',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/14108/small/Binance-bitcoin.png`,
    isStablecoin: false,
  },
  CAKE: {
    symbol: 'CAKE',
    name: 'PancakeSwap Token',
    address: '0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/12632/small/pancakeswap-cake-logo_%281%29.png`,
    isStablecoin: false,
  },
  LINK: {
    symbol: 'LINK',
    name: 'Chainlink',
    address: '0xF8A0BF9cF54Bb92F17374d9e9A321E6a111a51bD',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/877/small/chainlink-new-logo.png`,
    isStablecoin: false,
  },
  UNI: {
    symbol: 'UNI',
    name: 'Uniswap',
    address: '0xBf5140A22578168FD562DCcF235E5D43A02ce9B1',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/12504/small/uniswap-uni.png`,
    isStablecoin: false,
  },
  AAVE: {
    symbol: 'AAVE',
    name: 'Aave',
    address: '0xfb6115445Bff7b52FeB98650C87f44907E58f802',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/12645/small/AAVE.png`,
    isStablecoin: false,
  },
  SUSHI: {
    symbol: 'SUSHI',
    name: 'SushiSwap',
    address: '0x947950BcC74888a40Ffa2593C5798F11Fc9124C4',
    decimals: 18,
    logoUrl: `${COINGECKO_CDN}/12271/small/512x512_Logo_no_chop.png`,
    isStablecoin: false,
  },
};

export function getToken(symbol: string): Token | undefined {
  return TOKENS[symbol.toUpperCase()];
}

export function getAllTokens(): Token[] {
  return Object.values(TOKENS);
}

export const STABLECOINS = Object.values(TOKENS).filter((t) => t.isStablecoin);
export const BLUE_CHIPS = Object.values(TOKENS).filter((t) => !t.isStablecoin);
