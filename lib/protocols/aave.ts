/**
 * Aave Lending Protocol Integration
 */

import { ProtocolAdapter, LendingParams } from './base';
import { mainnet, polygon, arbitrum, base, optimism } from 'wagmi/chains';

export class AaveAdapter implements ProtocolAdapter {
  name = 'Aave V3';
  type = 'lending' as const;
  supportedChains = [mainnet.id, polygon.id, arbitrum.id, base.id, optimism.id];

  // Pool addresses by chain
  private pools: { [chainId: number]: string } = {
    [mainnet.id]: '0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2',
    [polygon.id]: '0x794a61358D6845594F94dc1DB02A252b5b4814aD',
    [arbitrum.id]: '0x794a61358D6845594F94dc1DB02A252b5b4814aD',
    [base.id]: '0xA238Dd80C259a72e81d7e4664a9801593F98d1c5',
    [optimism.id]: '0x794a61358D6845594F94dc1DB02A252b5b4814aD',
  };

  async getApy(params: LendingParams): Promise<number> {
    // In a real implementation, fetch actual supply/borrow APY from Aave
    // Mock APYs based on token
    const apyRates: { [symbol: string]: number } = {
      USDC: 3.5,
      USDT: 3.2,
      DAI: 3.8,
      WETH: 2.1,
      WBTC: 1.8,
    };

    return apyRates[params.token.symbol] || 2.0;
  }

  async estimateGas(action: string, params: LendingParams): Promise<string> {
    const gasEstimates: { [key: string]: number } = {
      supply: 200000,
      borrow: 250000,
      repay: 180000,
      withdraw: 150000,
    };

    const gasLimit = gasEstimates[action] || 200000;
    const gasPrice = 30; // gwei
    const ethPrice = 3000; // USD

    const gasCost = (gasLimit * gasPrice * ethPrice) / 1e9;
    return `$${gasCost.toFixed(2)}`;
  }

  validateParams(action: string, params: LendingParams): boolean {
    return !!(
      params.token &&
      params.amount &&
      parseFloat(params.amount) > 0 &&
      ['supply', 'borrow', 'repay', 'withdraw'].includes(params.mode || 'supply')
    );
  }

  getPoolAddress(chainId: number): string | undefined {
    return this.pools[chainId];
  }

  // Get user positions
  async getUserPositions(userAddress: string): Promise<{
    supplied: Array<{ token: string; amount: string; apy: number }>;
    borrowed: Array<{ token: string; amount: string; apy: number }>;
    healthFactor: number;
  }> {
    // Mock user positions
    return {
      supplied: [],
      borrowed: [],
      healthFactor: 1.5,
    };
  }

  // Get reserve data
  async getReserveData(tokenAddress: string): Promise<{
    supplyApy: number;
    borrowApy: number;
    totalLiquidity: string;
    availableLiquidity: string;
    utilizationRate: number;
  }> {
    return {
      supplyApy: 3.5,
      borrowApy: 5.2,
      totalLiquidity: '10000000',
      availableLiquidity: '8000000',
      utilizationRate: 20,
    };
  }
}

export const aaveAdapter = new AaveAdapter();
