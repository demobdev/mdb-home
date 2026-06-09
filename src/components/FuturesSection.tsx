import styles from './FuturesSection.module.css';

export default function FuturesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {/* Image */}
        <div className={styles.mediaCol}>
          <div className={styles.mediaWrap}>
            <picture>
              <source media="(max-width: 425px)" srcSet="/images/landing-futures-ui-mobile_2x.png" />
              <img
                src="/images/landing-futures-ui-desktop_2x.png"
                alt="Perpetual Futures"
                className={styles.phoneImg}
              />
            </picture>
          </div>
        </div>

        {/* Text */}
        <div className={styles.textCol}>
          <div className={styles.textInner}>
            <p className={styles.label}>Seamless Execution</p>
            <h2 className={styles.headline}>
              Connect. Choose. Automate. Scale Fast.
            </h2>
            <p className={styles.body}>
              Start trading in minutes. Simply connect your wallet, select a battle-tested 
              strategy, and let the MyDexBot engine handle the execution.
            </p>
            <div className={styles.btnWrap}>
              <a href="/signup/" className={styles.btn}>
                Get Started
              </a>
            </div>
            <p className={styles.finePrint}>
              Smart contract and execution risks apply. Please ensure you are familiar with 
              DeFi protocols and automated trade parameters before going live.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
