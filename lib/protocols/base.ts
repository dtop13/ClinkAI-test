/**
 * Base Protocol Adapter Interface
 */

import { Token } from '@/types';

export interface ProtocolAdapter {
  name: string;
  type: 'dex' | 'lending' | 'staking' | 'liquidity';
  supportedChains: number[];

  // Common methods all protocols should implement
  getApy(params: any): Promise<number>;
  estimateGas(action: string, params: any): Promise<string>;
  validateParams(action: string, params: any): boolean;
}

export interface SwapParams {
  tokenIn: Token;
  tokenOut: Token;
  amountIn: string;
  slippage: number;
}

export interface LiquidityParams {
  token0: Token;
  token1: Token;
  amount0: string;
  amount1: string;
  fee: number;
}

export interface StakeParams {
  token: Token;
  amount: string;
}

export interface LendingParams {
  token: Token;
  amount: string;
  mode?: 'supply' | 'borrow' | 'repay' | 'withdraw';
}
