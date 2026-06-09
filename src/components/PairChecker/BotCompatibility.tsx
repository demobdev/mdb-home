import { BotSupport } from '@/lib/supportedPairs';
import styles from './BotCompatibility.module.css';

type Props = { support: BotSupport };

const BOTS = [
  { key: 'gridBot',       label: 'Grid Bot',       description: 'Automates buy-low sell-high across a price range.' },
  { key: 'arbitrageBot',  label: 'Arbitrage Bot',  description: 'Profits from price differences across DEX routes.' },
  { key: 'dcaBot',        label: 'DCA Bot',        description: 'Dollar-cost averages into a position over time.' },
  { key: 'aiAssistant',   label: 'AI Assistant',   description: 'AI-powered strategy recommendations and alerts.' },
] as const;

const STATUS_LABELS: Record<string, string> = {
  live:         'Live',
  coming_soon:  'Coming Soon',
  unavailable:  'Unavailable',
};

export default function BotCompatibility({ support }: Props) {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.heading}>Bot Compatibility</h3>
      <div className={styles.grid}>
        {BOTS.map((bot) => {
          const status = support[bot.key];
          return (
            <div key={bot.key} className={`${styles.card} ${styles[`card--${status}`]}`}>
              <div className={styles.cardTop}>
                <span className={styles.botName}>{bot.label}</span>
                <span className={`${styles.pill} ${styles[`pill--${status}`]}`}>
                  {STATUS_LABELS[status]}
                </span>
              </div>
              <p className={styles.desc}>{bot.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
