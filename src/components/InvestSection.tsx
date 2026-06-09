'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './InvestSection.module.css';

export default function InvestSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        {/* Image */}
        <div className={`${styles.mediaCol} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.mediaWrap}>
            <picture>
              <source media="(max-width: 425px)" srcSet="/images/mdb_crypto_mobile.png" />
              <img
                src="/images/mdb_crypto_mobile.png"
                alt="Strategies Visualization"
                className={styles.phoneImg}
              />
            </picture>
          </div>
        </div>

        {/* Text */}
        <div className={`${styles.textCol} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.textInner}>
            <p className={styles.label}>Strategies</p>
            <h2 className={styles.headline}>Grid and Arbitrage Automation</h2>
            <p className={styles.body}>
              Capture market inefficiencies automatically. Our bots scan decentralized protocols 24/7
              to execute sophisticated strategies without human emotion.
            </p>
            <div className={styles.btnWrap}>
              <a href="/bots/" className={styles.btn}>
                Explore Bots
              </a>
            </div>
            <p className={styles.finePrint}>
              Algorithmic trading involves significant risk. Ensure you understand the underlying 
              mechanics and protocol risks before deploying capital to automated strategies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
