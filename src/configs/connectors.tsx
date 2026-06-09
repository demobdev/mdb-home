import '@rainbow-me/rainbowkit/styles.css';
import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, base, bsc } from 'wagmi/chains';
import { http, createConfig } from 'wagmi';

// Use environment variable or a fallback for development
// In the presale app, this was hardcoded. We recommend using an env var.
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'fa6ceeb5c37a3045b0a7e18bd0de95b0';

export const createRainbowKitConfig = () => {
  // SSR check: return a minimal config for the server
  if (typeof window === 'undefined') {
    return createConfig({
      chains: [mainnet, base, bsc],
      transports: {
        [mainnet.id]: http(),
        [base.id]: http(),
        [bsc.id]: http(),
      },
    });
  }

  return getDefaultConfig({
    appName: 'MyDexBot',
    projectId: projectId,
    chains: [mainnet, base, bsc],
    ssr: true, // If your app is truly SSR, set this to true
  });
};

export const config = createRainbowKitConfig();
