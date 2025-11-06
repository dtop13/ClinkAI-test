/**
 * Core type definitions for the DeFi AI Assistant
 */

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export type StrategyStepType =
  | 'swap'
  | 'add_liquidity'
  | 'remove_liquidity'
  | 'stake'
  | 'unstake'
  | 'claim_rewards'
  | 'supply'
  | 'borrow'
  | 'repay'
  | 'withdraw';

export interface Token {
  address: string;
  symbol: string;
  decimals: number;
  amount?: string;
}

export interface StrategyStep {
  id: string;
  type: StrategyStepType;
  protocol: string;
  description: string;
  inputTokens: Token[];
  outputTokens: Token[];
  metadata?: {
    poolAddress?: string;
    apy?: number;
    slippage?: number;
    gasEstimate?: string;
    [key: string]: any;
  };
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  steps: StrategyStep[];
  chain: string;
  status: 'draft' | 'active' | 'completed';
  metadata?: {
    totalApy?: number;
    expectedDailyYield?: number;
    riskLevel?: 'low' | 'medium' | 'high';
    initialCapital?: number;
    estimatedGas?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface RiskAssessment {
  smartContractRisk: 'low' | 'medium' | 'high';
  impermanentLossRisk: 'low' | 'medium' | 'high';
  marketRisk: 'low' | 'medium' | 'high';
  overallRisk: 'low' | 'medium' | 'high';
  riskFactors: string[];
  mitigationStrategies: string[];
}

export interface ProtocolInfo {
  name: string;
  type: 'dex' | 'lending' | 'staking' | 'liquidity';
  chain: string;
  tvl?: number;
  apy?: number;
  audited: boolean;
  contracts: {
    [key: string]: string;
  };
}

export interface PortfolioPosition {
  protocol: string;
  type: string;
  tokens: Token[];
  value: number;
  apy: number;
  dailyYield: number;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  currentStrategy: Strategy | null;
}
