import styles from './Footer.module.css';

const PRODUCT_LINKS = [
  { label: 'Bots', href: '/bots/' },
  { label: 'Pair Checker', href: '/convert' },
  { label: 'Security', href: '/security/' },
  { label: 'Learn', href: '/learn/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Support', href: '/support/' },
];

const PAIR_CHECKER_LINKS = [
  { label: 'Pair Checker', href: '/convert' },
  { label: 'WBNB to USDT', href: '/convert/wbnb-to-usdt' },
  { label: 'BTCB to USDT', href: '/convert/btcb-to-usdt' },
  { label: 'ETH to USDT', href: '/convert/eth-to-usdt' },
  { label: 'CAKE to WBNB', href: '/convert/cake-to-wbnb' },
  { label: 'WBNB to BUSD', href: '/convert/wbnb-to-busd' },
];

const CRYPTO_LINKS = [
  { label: 'Bitcoin (BTC)', href: '/crypto/BTC/' },
  { label: 'Solana (SOL)', href: '/crypto/SOL/' },
  { label: 'Ethereum (ETH)', href: '/crypto/ETH/' },
  { label: 'Dogecoin (DOGE)', href: '/crypto/DOGE/' },
  { label: 'PEPE (PEPE)', href: '/crypto/PEPE/' },
  { label: 'Shiba Inu (SHIB)', href: '/crypto/SHIB/' },
];

const COMPANY_LINKS = [
  { label: 'About Us', href: '/about-us/' },
  { label: 'Blog', href: 'https://blog.mydexbot.com' },
  { label: 'Partner with Us', href: 'https://mydexbot.com/partner' },
  { label: 'Media', href: 'https://press.mydexbot.com' },
  { label: 'Support', href: '/support/' },
  { label: 'ESG', href: 'https://mydexbot.com/esg' },
];

const LEGAL_LINKS = [
  { label: 'Disclosures', href: '/legal/' },
  { label: 'Fee Schedule', href: '/legal/fee-schedule.pdf' },
  { label: 'Privacy', href: '/legal/privacy-policy/' },
  { label: 'Cookie Policy', href: '/legal/cookie-policy/' },
  { label: 'User Agreement', href: '/legal/user-agreement.pdf' },
];

const SOCIAL_LINKS = [
  {
    href: 'https://x.com/mydexbot',
    label: 'X (Twitter)',
    icon: (
      <svg height="22" viewBox="0 0 24 24" width="22">
        <path d="M18.2439 2.25H21.5519L14.3249 10.51L22.8269 21.75H16.1699L10.9559 14.933L4.98991 21.75H1.67991L9.40991 12.915L1.25391 2.25H8.07991L12.7929 8.481L18.2439 2.25ZM17.0829 19.77H18.9159L7.08391 4.126H5.11691L17.0829 19.77Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: 'https://www.instagram.com/mydexbot',
    label: 'Instagram',
    icon: (
      <svg height="20" width="20" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 0C7.28 0 6.94.01 5.88.06 4.81.11 4.09.28 3.45.53 2.79.78 2.23 1.12 1.68 1.68 1.12 2.23.78 2.79.53 3.45.28 4.09.11 4.81.06 5.88.01 6.94 0 7.28 0 10c0 2.72.01 3.06.06 4.12.05 1.07.22 1.79.47 2.43.25.66.59 1.23 1.15 1.78.55.55 1.12.9 1.78 1.14.64.25 1.36.42 2.43.47C6.94 19.99 7.28 20 10 20c2.72 0 3.06-.01 4.12-.06 1.07-.05 1.79-.22 2.43-.47a4.9 4.9 0 001.78-1.14c.55-.55.9-1.12 1.14-1.78.25-.64.42-1.36.47-2.43.05-1.06.06-1.4.06-4.12 0-2.72-.01-3.06-.06-4.12-.05-1.07-.22-1.79-.47-2.43A4.9 4.9 0 0017.32 1.68 4.9 4.9 0 0015.55.53C14.91.28 14.19.11 13.12.06 12.06.01 11.72 0 10 0zm0 1.8c2.67 0 2.99.01 4.04.06.98.04 1.5.21 1.86.35.46.18.8.4 1.14.74.34.34.56.67.74 1.14.14.36.31.88.35 1.86.05 1.05.06 1.37.06 4.04s-.01 2.99-.06 4.04c-.04.98-.21 1.5-.35 1.86-.18.46-.4.8-.74 1.14-.34.34-.67.56-1.14.74-.36.14-.88.31-1.86.35-1.05.05-1.37.06-4.04.06s-2.99-.01-4.04-.06c-.98-.04-1.5-.21-1.86-.35-.46-.18-.8-.4-1.14-.74-.34-.34-.56-.67-.74-1.14C1.88 15.54 1.71 15.02 1.67 14.04 1.62 12.99 1.61 12.67 1.61 10s.01-2.99.06-4.04c.04-.98.21-1.5.35-1.86.18-.46.4-.8.74-1.14.34-.34.67-.56 1.14-.74C4.26 2.08 4.78 1.91 5.76 1.87 6.81 1.82 7.13 1.81 10 1.81zm0 3.06a5.13 5.13 0 100 10.26A5.13 5.13 0 0010 4.87zm0 8.46a3.33 3.33 0 110-6.66 3.33 3.33 0 010 6.66zM16.54 4.66a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z" />
      </svg>
    ),
  },
  {
    href: 'https://www.linkedin.com/company/mydexbot',
    label: 'LinkedIn',
    icon: (
      <svg height="20" width="20" fill="currentColor" viewBox="0 0 20 20">
        <path d="M17.04 17.04h-2.96v-4.64c0-1.11-.02-2.53-1.54-2.53-1.54 0-1.78 1.2-1.78 2.44v4.73H7.79V7.5h2.85v1.3h.04c.4-.75 1.37-1.54 2.81-1.54 3 0 3.55 1.97 3.55 4.54v5.24zM4.45 6.19a1.72 1.72 0 110-3.44 1.72 1.72 0 010 3.44zM5.93 17.04H2.96V7.5h2.97v9.54zM18.52 0H1.48C.66 0 0 .65 0 1.44v17.12C0 19.36.66 20 1.48 20h17.04C19.33 20 20 19.36 20 18.56V1.44C20 .65 19.33 0 18.52 0z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Social bar */}
      <div className={styles.socialBar}>
        <span className={styles.followLabel}>Follow us on</span>
        <ul className={styles.socialList}>
          {SOCIAL_LINKS.map((s) => (
            <li key={s.href}>
              <a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Nav columns */}
      <div className={styles.navGrid}>
        <div className={styles.navCol}>
          <span className={styles.colHeading}>Product</span>
          <ul className={styles.navList}>
            {PRODUCT_LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className={styles.navLink}>{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div className={styles.navCol}>
          <span className={styles.colHeading}>Cryptocurrency</span>
          <ul className={styles.navList}>
            {CRYPTO_LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className={styles.navLink}>{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div className={styles.navCol}>
          <span className={styles.colHeading}>Parent Company</span>
          <ul className={styles.navList}>
            {COMPANY_LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className={styles.navLink}>{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div className={styles.navCol}>
          <span className={styles.colHeading}>Pair Checker</span>
          <ul className={styles.navList}>
            {PAIR_CHECKER_LINKS.map((l) => (
              <li key={l.href}><a href={l.href} className={styles.navLink}>{l.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      {/* Legal text */}
      <div className={styles.legalWrap}>
        <p className={styles.legalText}>
          MyDexBot provides non-custodial DeFi automation and algorithmic trading infrastructure. 
          Use of automated strategies involves significant risk of loss.
        </p>
        <p className={styles.legalText}>
          MyDexBot.com
        </p>
        <p className={styles.copyright}>© 2026 MyDexBot. All rights reserved.</p>
      </div>

      {/* Wordmark */}
      <div className={styles.wordmarkWrap}>
        <img src="/auth-logo.svg" alt="MyDexBot Logo" style={{ height: '40px', width: 'auto' }} />
      </div>
    </footer>
  );
}
