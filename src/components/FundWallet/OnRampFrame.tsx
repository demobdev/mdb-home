'use client';

import React from 'react';
import { useAccount, useBalance } from 'wagmi';
import { bsc } from 'wagmi/chains';
import { CustomWalletButton } from '@/components/custom-wallet-button';
import styles from './OnRampFrame.module.css';

export function OnRampFrame() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({
    address,
    chainId: bsc.id,
  });

  return (
    <div className={styles.widgetCard}>
      <div className={styles.glassLayer} />
      
      <div className={styles.header}>
        <h2 className={styles.title}>Fund Portfolio</h2>
        <div className={styles.status}>
          {isConnected ? (
            <span className={styles.connected}>● Live Connection</span>
          ) : (
            <span className={styles.disconnected}>○ Not Connected</span>
          )}
        </div>
      </div>

      {!isConnected ? (
        <div className={styles.connectState}>
          <div className={styles.iconBox}>👛</div>
          <h3>Connect to start funding</h3>
          <p>Link your wallet to view balances and access the BNB Smart Chain on-ramp.</p>
          <CustomWalletButton />
        </div>
      ) : (
        <div className={styles.liveState}>
          <div className={styles.balanceArea}>
            <span className={styles.label}>Available Balance (BSC)</span>
            <div className={styles.amount}>
              {balance?.formatted.slice(0, 7)} {balance?.symbol}
            </div>
            <span className={styles.address}>{address?.slice(0, 6)}...{address?.slice(-4)}</span>
          </div>

          <div className={styles.onrampArea}>
            <iframe
              src={`https://buy.onramper.com?themeName=dark&containerColor=100F12&primaryColor=2397CB&secondaryColor=1a1a1a&cardColor=1a1a1a&primaryTextColor=ffffff&secondaryTextColor=ffffff&widgetWidth=100%25&widgetHeight=450px&defaultCrypto=BNB&onlyCryptoNetworks=bsc&wallets=bnb:${address}`}
              title="Onramper Widget"
              height="450px"
              width="100%"
              allow="accelerometer; autoplay; camera; gyroscope; payment; microphone"
              className={styles.iframe}
              style={{ border: 0 }}
            />
          </div>
        </div>
      )}

      <div className={styles.footer}>
        <div className={styles.securityItem}>
          <span className={styles.lockIcon}>🔒</span>
          Non-custodial. Your keys, your crypto.
        </div>
      </div>
    </div>
  );
}
