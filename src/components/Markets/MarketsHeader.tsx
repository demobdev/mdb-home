import Link from 'next/link';
import styles from './MarketsHeader.module.css';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.mydexbot.com';

export default function MarketsHeader() {
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <span className={styles.eyebrow}>BNB Smart Chain · Live DEX Data</span>
        <h1 className={styles.headline}>Bot-ready markets</h1>
        <p className={styles.sub}>
          Search supported DEX pairs, compare liquidity, and launch MyDexBot strategies from one native dashboard.
        </p>
      </div>
      <div className={styles.right}>
        <a
          href={`${APP_URL}/onboarding?step=fund-wallet`}
          className={styles.btnOutline}
          target="_blank"
          rel="noopener noreferrer"
        >
          Fund Wallet
        </a>
        <a
          href={`${APP_URL}/grid-bot`}
          className={styles.btnPrimary}
          target="_blank"
          rel="noopener noreferrer"
        >
          Start Bot →
        </a>
      </div>
    </div>
  );
}
