import styles from './CryptoSection.module.css';

export default function CryptoSection() {
  return (
    <section className={styles.section}>
      {/* Background image */}
      <div className={styles.bgWrap}>
        <picture>
          <source media="(min-width: 1280px)" srcSet="/images/landing-crypto-wide.jpeg" />
          <source media="(max-width: 425px)" srcSet="/images/landing-crypto-mobile.jpg" />
          <source media="(max-width: 768px)" srcSet="/images/tablet_crypto_hero.jpeg" />
          <img src="/images/landing-crypto-desktop.jpeg" alt="MyDexBot Crypto" className={styles.bgImg} />
        </picture>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.textWrap}>
          <div className={styles.spacerTop} />
          <p className={styles.label}>Security</p>
          <div className={styles.spacerSmall} />
          <h2 className={styles.headline}>Professional Non-Custodial and Fully Transparent Trading</h2>
          <div className={styles.spacerSmall} />
          <p className={styles.body}>
            Your funds stay in your wallet. We only win when you do—no monthly subscriptions, 
            just performance-based fees on profitable trades.
          </p>
          <div className={styles.spacerSmall} />
          <a href="/security/" className={styles.btn}>
            Security
          </a>
          <div className={styles.spacerBottom} />
        </div>
      </div>
    </section>
  );
}
