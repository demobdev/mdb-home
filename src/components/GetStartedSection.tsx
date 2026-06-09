import styles from './GetStartedSection.module.css';

export default function GetStartedSection() {
  return (
    <section className={styles.section}>
      <div className={styles.videoWrap}>
        <video loop muted playsInline preload="auto" autoPlay className={styles.video}>
          <source media="(max-width: 768px)" src="/media/abstract-digital-tunnel.mp4" type="video/mp4" />
          <source src="/media/abstract-digital-tunnel.mp4" type="video/mp4" />
          <img alt="Get Started" src="/images/Texture_1_Desktop.jpg" className={styles.video} />
        </video>
      </div>
      <div className={styles.content}>
        <div className={styles.spacerTop} />
        <h2 className={styles.headline}>
          Ready to automate?{'\n'}Launch your first bot{'\n'}in under a minute.
        </h2>
        <div className={styles.spacerSmall} />
        <a href="/signup/" className={styles.btn}>
          Get Started
        </a>
        <div className={styles.spacerBottom} />
      </div>
    </section>
  );
}
