import type { Metadata } from 'next';
import Link from 'next/link';
import { OnRampFrame } from '@/components/FundWallet/OnRampFrame';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Fund Your Wallet | MyDexBot',
  description:
    'Fund your trading wallet and start running bots on MyDexBot. Add supported tokens via card, direct transfer, or bridge from another network.',
};

const FUNDING_METHODS = [
  {
    icon: '💳',
    title: 'Buy crypto with card',
    desc: 'Use a supported on-ramp provider to purchase crypto and send it directly to your wallet.',
    tag: 'Coming Soon',
    tagStyle: 'soon',
  },
  {
    icon: '↗',
    title: 'Transfer from another wallet',
    desc: 'Send supported tokens from MetaMask, Trust Wallet, or any external wallet to your connected address.',
    tag: 'Available Now',
    tagStyle: 'live',
  },
  {
    icon: '⇌',
    title: 'Bridge or swap first',
    desc: 'If your funds are on another chain, bridge them to BNB Smart Chain before starting a bot.',
    tag: 'Available Now',
    tagStyle: 'live',
  },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Connect your wallet', desc: 'Use the wallet you already trade with, or create one through the app flow. MyDexBot does not custody your funds.' },
  { step: '02', title: 'Fund with a supported token', desc: 'Add assets like WBNB, USDT, BUSD, or other tokens supported by MyDexBot\'s active DEX routes on BNB Smart Chain.' },
  { step: '03', title: 'Launch a bot', desc: 'Once funds are in your wallet, choose a supported pair and start a Grid Bot. Arbitrage Bot is coming soon.' },
];

const DEX_GRID = [
  { name: 'PancakeSwap', logo: '🥞', desc: 'Primary DEX for BNB Chain routes. High liquidity, low fees.' },
  { name: 'SushiSwap',   logo: '🍣', desc: 'Alternative BSC routing for select trading pairs.' },
  { name: 'Uniswap',     logo: '🦄', desc: 'Multi-chain pairs via V2 and V3 protocols.' },
];

const CHECKLIST = [
  { icon: '⛽', label: 'Always keep native BNB in your wallet for gas fees.', type: 'warn' },
  { icon: '✓',  label: 'Only fund tokens that appear in the MyDexBot Pair Checker.', type: 'good' },
  { icon: '⚠',  label: 'WBNB is used in trading pairs. BNB is used for gas. They are not interchangeable.', type: 'warn' },
  { icon: '✓',  label: 'Confirm you are on BNB Smart Chain before transferring.', type: 'good' },
  { icon: '⚠',  label: 'Sending funds on the wrong network may result in permanent loss.', type: 'warn' },
  { icon: '✓',  label: 'Check the pair first — not every token is supported for bot trading.', type: 'good' },
];

const FAQ = [
  { q: 'Does MyDexBot custody my funds?', a: 'No. MyDexBot is non-custodial. You connect your own wallet and retain full control of your assets at all times.' },
  { q: 'What tokens can I use with MyDexBot?', a: 'MyDexBot supports tokens available on PancakeSwap, SushiSwap, and Uniswap on BNB Smart Chain. Use the Pair Checker to verify a specific token pair.' },
  { q: 'Why do I need gas tokens?', a: 'Every on-chain transaction requires gas. On BNB Smart Chain, gas is paid in BNB. Make sure you always hold a small BNB balance alongside your trading tokens.' },
  { q: 'What is the difference between BNB and WBNB?', a: 'BNB is the native gas token of BNB Smart Chain. WBNB (Wrapped BNB) is the ERC-20 version used in DEX trading pairs. Most bots use WBNB, but you need BNB for gas.' },
  { q: 'Can I fund with any token?', a: 'Only tokens supported by MyDexBot\'s active pair registry will work with bots. Sending unsupported tokens to your wallet does not break anything, but they cannot be used to run bots.' },
  { q: 'What if I send funds on the wrong network?', a: 'Funds sent to the wrong network or contract address may be permanently lost. Always double-check the network, token contract, and wallet address before transferring.' },
  { q: 'Can I start a bot immediately after funding?', a: 'Yes — once supported tokens appear in your connected wallet, you can immediately configure and launch a Grid Bot for any supported pair.' },
  { q: 'Which DEXs does MyDexBot support?', a: 'MyDexBot currently supports PancakeSwap and SushiSwap on BNB Smart Chain, with Uniswap routing available for select pairs.' },
];

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.mydexbot.com';

export default function FundWalletPage() {
  return (
    <div className={styles.page}>

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>Non-Custodial · BNB Smart Chain</span>
            <h1 className={styles.heroHeadline}>
              Fund your wallet.<br />Start your bot.
            </h1>
            <p className={styles.heroSub}>
              Move from setup to strategy. Connect your wallet, add supported tokens, and launch bots across MyDexBot&apos;s active DEX routes.
            </p>
            <div className={styles.heroCtaRow}>
              <a href={`${APP_URL}/onboarding?step=fund-wallet`} className={styles.btnPrimary} target="_blank" rel="noopener noreferrer">
                Open App to Fund
              </a>
              <Link href="/convert" className={styles.btnOutline}>
                View Supported Pairs
              </Link>
            </div>
            <div className={styles.heroBadges}>
              <span className={styles.badge}>🔒 Non-custodial</span>
              <span className={styles.badge}>⚡ Instant setup</span>
              <span className={styles.badge}>🌐 BNB Smart Chain</span>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <OnRampFrame />
          </div>
        </div>
      </section>

      {/* ── BACKEND INTELLIGENCE ────────────────────────────────────── */}
      <section className={styles.intelligenceSection}>
        <div className={styles.inner}>
          <div className={styles.intelCard}>
            <div className={styles.intelHeader}>
              <span className={styles.intelEyebrow}>Powered by MyDex Engine</span>
              <h2 className={styles.intelTitle}>Institutional Infrastructure for Every Trader</h2>
            </div>
            <div className={styles.intelGrid}>
              <div className={styles.intelItem}>
                <div className={styles.intelIcon}>📡</div>
                <h3 className={styles.intelLabel}>Real-Time Monitoring</h3>
                <p className={styles.intelDesc}>Our backend agents scan 1,000+ DEX pools per second to ensure your connected wallet always has the best routing.</p>
              </div>
              <div className={styles.intelItem}>
                <div className={styles.intelIcon}>🔐</div>
                <h3 className={styles.intelLabel}>Non-Custodial Logic</h3>
                <p className={styles.intelDesc}>All logic is signed by you. The backend only relays your intent to the blockchain, never holding your private keys.</p>
              </div>
              <div className={styles.intelItem}>
                <div className={styles.intelIcon}>⚡</div>
                <h3 className={styles.intelLabel}>Instant Settlement</h3>
                <p className={styles.intelDesc}>When you fund or trade, our backend validates the transaction status instantly across multiple RPC providers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FUNDING METHODS ────────────────────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <span className={styles.sectionEyebrow}>Choose how you want to fund</span>
          <h2 className={styles.sectionTitle}>Three ways to get started</h2>
          <div className={styles.methodGrid}>
            {FUNDING_METHODS.map((m) => (
              <div key={m.title} className={styles.methodCard}>
                <div className={styles.methodTop}>
                  <span className={styles.methodIcon}>{m.icon}</span>
                  <span className={`${styles.methodTag} ${styles[`methodTag--${m.tagStyle}`]}`}>{m.tag}</span>
                </div>
                <h3 className={styles.methodTitle}>{m.title}</h3>
                <p className={styles.methodDesc}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── HOW IT WORKS ───────────────────────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <span className={styles.sectionEyebrow}>Simple three-step flow</span>
          <h2 className={styles.sectionTitle}>From wallet to bot in minutes</h2>
          <div className={styles.stepsGrid}>
            {HOW_IT_WORKS.map((s) => (
              <div key={s.step} className={styles.stepCard}>
                <span className={styles.stepNum}>{s.step}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEX GRID ───────────────────────────────────────────────── */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.inner}>
          <span className={styles.sectionEyebrow}>Built for supported DEX routes</span>
          <h2 className={styles.sectionTitle}>Your funds work across these DEXs</h2>
          <div className={styles.dexGrid}>
            {DEX_GRID.map((d) => (
              <div key={d.name} className={styles.dexCard}>
                <span className={styles.dexLogo}>{d.logo}</span>
                <h3 className={styles.dexName}>{d.name}</h3>
                <p className={styles.dexDesc}>{d.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.dexCta}>
            <Link href="/convert" className={styles.btnOutline}>
              Check a Specific Pair →
            </Link>
          </div>
        </div>
      </section>

      {/* ── GAS & TOKEN EDUCATION ──────────────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.educationLayout}>
            <div className={styles.educationText}>
              <span className={styles.sectionEyebrow}>Before you fund</span>
              <h2 className={styles.sectionTitle}>Know what your bot needs</h2>
              <p className={styles.educationBody}>
                Some tokens are used for trading. Others are needed for gas. Make sure your wallet is ready before you start.
              </p>
              <Link href="/convert" className={styles.btnOutline} style={{ marginTop: '24px', display: 'inline-flex' }}>
                Check Supported Pairs
              </Link>
            </div>
            <div className={styles.checklistWrap}>
              {CHECKLIST.map((item) => (
                <div key={item.label} className={`${styles.checkItem} ${styles[`checkItem--${item.type}`]}`}>
                  <span className={styles.checkIcon}>{item.icon}</span>
                  <span className={styles.checkLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ──────────────────────────────────────────────── */}
      <section className={styles.ctaStrip}>
        <div className={styles.inner}>
          <h2 className={styles.ctaTitle}>Ready to start trading with a bot?</h2>
          <p className={styles.ctaSub}>Connect your wallet, add supported tokens, and launch your first Grid Bot.</p>
          <div className={styles.ctaRow}>
            <a href={`${APP_URL}/onboarding?step=fund-wallet`} className={styles.btnPrimaryLarge} target="_blank" rel="noopener noreferrer">
              Fund Wallet
            </a>
            <Link href="/convert" className={styles.btnOutlineLarge}>
              View Supported Pairs
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.faqLayout}>
            <div className={styles.faqHeader}>
              <h2 className={styles.sectionTitle}>Frequently asked questions</h2>
              <p className={styles.faqSub}>Everything you need to know about funding your MyDexBot wallet.</p>
            </div>
            <div className={styles.faqList}>
              {FAQ.map((item) => (
                <details key={item.q} className={styles.faqItem}>
                  <summary className={styles.faqQ}>{item.q}</summary>
                  <p className={styles.faqA}>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER ─────────────────────────────────────────────── */}
      <section className={styles.disclaimer}>
        <div className={styles.inner}>
          <p>
            MyDexBot does not guarantee profits. Crypto trading involves significant risk of loss due to market conditions, liquidity, slippage, and network fees. Always confirm wallet addresses, network selection, and token compatibility before transferring funds.
          </p>
        </div>
      </section>

    </div>
  );
}
