'use client';
import { useState, useEffect } from 'react';
import styles from './CryptoComparison.module.css';

type ProfitAmount = 100 | 500 | 1000;

export default function CryptoComparison() {
  const [profitAmount, setProfitAmount] = useState<ProfitAmount>(100);
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger animation effect when profit changes
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [profitAmount]);

  // The math simulation based on user's doc
  const getMath = (profit: number) => {
    // Estimating network gas scaling loosely
    const gas = profit === 100 ? 2.14 : profit === 500 ? 3.42 : 5.80; 
    const performanceFee = profit * 0.04; // 4% performance fee (only on profit)
    const referralShare = performanceFee * 0.20; // 20% of the performance fee goes to referrers
    const retained = profit - gas - performanceFee - referralShare;
    return { gas, performanceFee, referralShare, retained };
  };

  const currentMath = getMath(profitAmount);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.headline}>Keep more of your profitable trades</h2>
          <p className={styles.subhead}>
            Transparent DeFi automation from execution to profit.<br />
            No monthly subscriptions. No profit, no performance fee.
          </p>
        </div>

        <div className={styles.container}>
          
          {/* Left Column: Fee Waterfall Simulator */}
          <div className={styles.simulatorCol}>
            <h3 className={styles.colTitle}>Profit Retention Simulator</h3>
            
            {/* Toggles */}
            <div className={styles.controls}>
              {[100, 500, 1000].map((amt) => (
                <button 
                  key={amt}
                  className={`${styles.toggleBtn} ${profitAmount === amt ? styles.active : ''}`}
                  onClick={() => setProfitAmount(amt as ProfitAmount)}
                >
                  ${amt} Profit
                </button>
              ))}
            </div>

            {/* Waterfall UI */}
            <div className={`${styles.waterfall} ${isAnimating ? styles.animating : ''}`}>
              
              <div className={styles.lifecycle}>
                <div className={styles.lifecycleItem}>
                  <span className={styles.stepName}>Buy Order Filled</span>
                  <span className={styles.stepCheck}>✓</span>
                </div>
                <div className={styles.lifecycleItem}>
                  <span className={styles.stepName}>Grid Sell Executed</span>
                  <span className={styles.stepCheck}>✓</span>
                </div>
              </div>

              <div className={styles.mathRow}>
                <span className={styles.mathLabel}>Profit Realized</span>
                <span className={styles.mathValuePositive}>+${profitAmount.toFixed(2)}</span>
              </div>
              <div className={styles.mathRow}>
                <span className={styles.mathLabel}>Network Gas (Est)</span>
                <span className={styles.mathValueNegative}>-${currentMath.gas.toFixed(2)}</span>
              </div>
              <div className={styles.mathRow}>
                <span className={styles.mathLabel}>MyDex Performance Fee</span>
                <span className={styles.mathValueNegative}>-${currentMath.performanceFee.toFixed(2)}</span>
              </div>
              <div className={styles.mathRow}>
                <span className={styles.mathLabel}>Referral Share</span>
                <span className={styles.mathValueNegative}>-${currentMath.referralShare.toFixed(2)}</span>
              </div>
              
              <div className={styles.divider} />
              
              <div className={styles.mathRowTotal}>
                <span className={styles.mathLabelTotal}>Net Retained</span>
                <span className={styles.mathValueTotal}>+${currentMath.retained.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Competitor Matrix */}
          <div className={styles.matrixCol}>
             <h3 className={styles.colTitle}>How We Compare</h3>
             <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Subscription</th>
                      <th>Custody</th>
                      <th>Profit-Aligned</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={styles.rowHighlight}>
                      <td>MyDexBot</td>
                      <td>Optional</td>
                      <td>Non-custodial</td>
                      <td>Yes</td>
                    </tr>
                    <tr>
                      <td>3Commas</td>
                      <td>Monthly ($49+)</td>
                      <td>Exchange API</td>
                      <td>No</td>
                    </tr>
                    <tr>
                      <td>Cryptohopper</td>
                      <td>Monthly ($19+)</td>
                      <td>Exchange API</td>
                      <td>No</td>
                    </tr>
                    <tr>
                      <td>Pionex</td>
                      <td>Exchange-native</td>
                      <td>Custodial</td>
                      <td>No</td>
                    </tr>
                  </tbody>
                </table>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
