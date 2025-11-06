'use client';

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
  mainnet,
  polygon,
  arbitrum,
  base,
  optimism,
} from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'DeFi AI Assistant',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID',
  chains: [mainnet, polygon, arbitrum, base, optimism],
  ssr: true,
});
