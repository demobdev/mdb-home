import Link from 'next/link';
import { CustomWalletButton } from './custom-wallet-button';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Background Video */}
      <div className={styles.videoWrap}>
        <video
          aria-label="One place for all your investments"
          loop
          muted
          playsInline
          preload="auto"
          autoPlay
          className={styles.video}
        >
          <source media="(max-width: 768px)" src="/media/EU_Web_Landing_Hero_Mobile_Short.webm" type="video/webm" />
          <source src="/media/EU_Web_Landing_Hero_Desktop_Short.webm" type="video/webm" />
          <img
            alt="One place for all your investments"
            src="/images/EU_Web_Landing_Hero_Desktop_Short.jpg"
            className={styles.video}
          />
        </video>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.spacerTop} />
        <h1 className={styles.headline}>Professional Automation for All Your Trades</h1>
        <p className={styles.body}>
          Stop manual execution. Unleash high-speed algorithms that work across the 24/7 DeFi
          multiverse while you keep full custody.
        </p>
        <div className={styles.spacerSmall} />
        <div className={styles.ctas}>
          <Link href="/fund-wallet" className={styles.btnPrimary}>
            Start Trading Now
          </Link>
          <div className={styles.walletBtnWrapper}>
            <CustomWalletButton />
          </div>
        </div>
      </div>
    </section>
  );
}
