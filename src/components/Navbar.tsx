'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Bots',        href: '/bots/' },
  { label: 'Markets',     href: '/markets' },
  { label: 'Pair Checker', href: '/convert' },
  { label: 'Fund Wallet', href: '/fund-wallet' },
  { label: 'Security',    href: '/security/' },
  { label: 'Learn',       href: '/learn/' },
  { label: 'Pricing',     href: '/pricing/' },
  { label: 'Support',     href: '/support/' },
];

import { CustomWalletButton } from '@/components/custom-wallet-button';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          {/* Logo */}
          <Link href="/" aria-label="MyDexBot Logo" className={styles.logoLink}>
            <BrandLogo />
          </Link>

          {/* Desktop links */}
          <ul className={styles.desktopLinks}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${styles.navLink} ${pathname === link.href || pathname.startsWith(link.href + '/') ? styles.navLinkActive : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.spacer} />

          {/* Desktop CTAs */}
          <div className={styles.desktopCtas}>
            <CustomWalletButton />
          </div>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className={styles.drawer}>
          <div className={styles.drawerHeader}>
            <Link href="/" aria-label="MyDexBot Logo" className={styles.logoLink} onClick={() => setDrawerOpen(false)}>
              <BrandLogo />
            </Link>
            <button
              className={styles.closeBtn}
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              ✕
            </button>
          </div>
          <ul className={styles.drawerLinks}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${styles.drawerLink} ${pathname === link.href ? styles.drawerLinkActive : ''}`}
                  onClick={() => setDrawerOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.drawerCtas}>
            <CustomWalletButton />
          </div>
        </div>
      )}
    </>
  );
}

function BrandLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-white)' }}>
      <img src="/auth-logo.svg" alt="MyDexBot Logo" style={{ height: '32px', width: 'auto' }} />
    </div>
  );
}
