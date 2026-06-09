import React from 'react';

export type ArticleDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Article {
  slug: string;
  title: string;
  description: string;
  duration: string;
  difficulty: ArticleDifficulty;
  icon: string;
  content: string;
  category: string;
}

export interface Category {
  name: string;
  articles: Article[];
}

export const ACADEMY_DATA: Category[] = [
  {
    name: 'MDB Basics',
    articles: [
      {
        slug: 'what-is-mydexbot',
        title: 'What is MyDexBot?',
        description: 'Introduction to non-custodial automation and how it simplifies your trading.',
        duration: '5-min read',
        difficulty: 'Beginner',
        icon: '🌐',
        category: 'MDB Basics',
        content: `
# What is MyDexBot?

Welcome to the future of automated trading. **MyDexBot (MDB)** is a non-custodial automation platform designed to give retail traders the same tools used by institutional hedge funds.

## Why Non-Custodial?
Unlike centralized exchanges, MDB never touches your private keys. You maintain full control over your assets at all times. We provide the "brain" for your trading, but you keep the "vault."

## Key Features
- **Instant Execution**: Bots react to market changes in milliseconds.
- **Cross-Chain Support**: Trade across Ethereum, Solana, and BSC.
- **Zero-Code Strategy**: Build complex bots with our intuitive interface.

Ready to start? Let's connect your wallet in the next lesson.
        `
      },
      {
        slug: 'connecting-your-wallet',
        title: 'Connecting Your Wallet',
        description: 'Step-by-step guide to TrustWallet/MetaMask and ensuring a secure connection.',
        duration: '8-min read',
        difficulty: 'Beginner',
        icon: '👛',
        category: 'MDB Basics',
        content: `
# Connecting Your Wallet

To use MyDexBot, you need a Web3 wallet. This is your gateway to the decentralized world.

## Supported Wallets
1. **MetaMask**: The industry standard for browser-based trading.
2. **TrustWallet**: Perfect for mobile-first traders.
3. **Coinbase Wallet**: Seamless integration for Coinbase users.

## How to Connect
Click the "Connect Wallet" button in the top right of the dashboard. Your browser will prompt you to approve the connection. 

> [!IMPORTANT]
> MyDexBot will NEVER ask for your seed phrase. Only approve connection requests on the official \`mydexbot.com\` domain.
        `
      },
      {
        slug: 'funding-for-success',
        title: 'Funding for Success',
        description: 'Understanding gas tokens, trading capital, and how to optimize your costs.',
        duration: '4-min read',
        difficulty: 'Beginner',
        icon: '⛽',
        category: 'MDB Basics',
        content: `
# Funding for Success

Before your bots can start earning, you need to fund your wallet with two types of tokens:

1. **Gas Tokens**: (e.g., ETH, SOL, BNB) used to pay network fees for every transaction.
2. **Trading Capital**: (e.g., USDC, USDT) the assets your bot will use to execute trades.

## Pro Tips
- **Keep Gas Reserve**: Always keep at least $50 worth of gas tokens to ensure your bots don't stop due to fee spikes.
- **Stablecoin Base**: Most strategies work best when using stablecoins as the base pair to minimize volatility risk.
        `
      }
    ]
  },
  {
    name: 'Trading Bots',
    articles: [
      {
        slug: 'grid-bot-101',
        title: 'Grid Bot 101',
        description: 'Profiting from volatility in sideways markets using automated buy/sell grids.',
        duration: '12-min read',
        difficulty: 'Intermediate',
        icon: '📊',
        category: 'Trading Bots',
        content: `
# Grid Bot 101

Grid trading is a strategy that thrives in "sideways" markets. It places a series of buy and sell orders at regular intervals above and below a set price.

## How it Works
When the price hits a "buy" line, the bot executes a trade. It then immediately places a "sell" order one level higher. This "buys low and sells high" automatically, capturing small profits repeatedly.

## Best Market Conditions
- **High Volatility**: The more the price bounces between your grid lines, the more profit you make.
- **Non-Trending**: Avoid using grid bots in strong bull or bear markets where the price might "break out" of your grid.
        `
      },
      {
        slug: 'arbitrage-secrets',
        title: 'Arbitrage Secrets',
        description: 'How MDB captures price gaps across exchanges automatically.',
        duration: '10-min read',
        difficulty: 'Intermediate',
        icon: '⇄',
        category: 'Trading Bots',
        content: `
# Arbitrage Secrets

Arbitrage is the practice of buying an asset on one exchange and selling it on another where the price is higher.

## The MyDexBot Edge
Manual arbitrage is nearly impossible for humans. MDB monitors hundreds of liquidity pools simultaneously. When a price gap appears, the bot executes both trades in the same block.

## Risk Factors
- **Slippage**: If the price moves while your trade is pending.
- **Gas Fees**: The profit gap must be larger than the network fees to be viable.
        `
      },
      {
        slug: 'dca-strategies',
        title: 'DCA Strategies',
        description: 'Building long-term positions automatically through Dollar Cost Averaging.',
        duration: '6-min read',
        difficulty: 'Beginner',
        icon: '📈',
        category: 'Trading Bots',
        content: `
# DCA Strategies

Dollar Cost Averaging (DCA) is the most proven strategy for long-term wealth building.

## The Strategy
Instead of trying to "time the bottom," the DCA bot buys a fixed dollar amount of an asset at regular intervals (e.g., $50 of SOL every Tuesday).

## Benefits
- **Reduces Stress**: You don't have to watch charts 24/7.
- **Lowers Average Entry**: You naturally buy more when prices are low and less when prices are high.
        `
      }
    ]
  },
  {
    name: 'Market Intelligence',
    articles: [
      {
        slug: 'reading-markets-dashboard',
        title: 'Reading the Markets Dashboard',
        description: 'How to use liquidity and volume data to spot the next big move.',
        duration: '15-min read',
        difficulty: 'Advanced',
        icon: '💧',
        category: 'Market Intelligence',
        content: `
# Reading the Markets Dashboard

The MDB Markets Dashboard is your command center. Understanding its data is key to setting up winning bots.

## Key Metrics
- **Liquidity (TVL)**: High liquidity means you can trade larger amounts with less price impact.
- **24h Volume**: Indicates how active the pair is. High volume + High Liquidity = Stable Trading Environment.
- **Buy/Sell Pressure**: A quick way to see which side of the market is currently dominant.
        `
      },
      {
        slug: 'avoiding-rugpulls',
        title: 'Avoiding Rugpulls',
        description: 'Security checks and "red flags" to look for in DEX pairs.',
        duration: '20-min read',
        difficulty: 'Advanced',
        icon: '🛡️',
        category: 'Market Intelligence',
        content: `
# Avoiding Rugpulls

The decentralized world is full of opportunities, but also risks. Here's how to stay safe.

## Red Flags
1. **Low Liquidity Locked**: If the developers can pull the liquidity at any time, it's a huge risk.
2. **HoneyPot Checks**: Some contracts allow you to buy but prevent you from selling.
3. **High Tax**: Watch out for tokens with 10%+ buy/sell taxes.

## MDB Safety Features
Our "Pair Checker" automatically runs these scans for you, but understanding the mechanics will make you a better trader.
        `
      }
    ]
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  for (const category of ACADEMY_DATA) {
    const article = category.articles.find(a => a.slug === slug);
    if (article) return article;
  }
  return undefined;
}

export function getAllArticles(): Article[] {
  return ACADEMY_DATA.flatMap(c => c.articles);
}
