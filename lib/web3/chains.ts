import { mainnet, polygon, arbitrum, base, optimism } from 'wagmi/chains';

export const supportedChains = [mainnet, polygon, arbitrum, base, optimism];

export const chainConfig = {
  [mainnet.id]: {
    name: 'Ethereum',
    icon: '⟠',
    color: '#627EEA',
  },
  [polygon.id]: {
    name: 'Polygon',
    icon: '⬡',
    color: '#8247E5',
  },
  [arbitrum.id]: {
    name: 'Arbitrum',
    icon: '◆',
    color: '#28A0F0',
  },
  [base.id]: {
    name: 'Base',
    icon: '🔵',
    color: '#0052FF',
  },
  [optimism.id]: {
    name: 'Optimism',
    icon: '🔴',
    color: '#FF0420',
  },
};
