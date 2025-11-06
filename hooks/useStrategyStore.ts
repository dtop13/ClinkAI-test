import { create } from 'zustand';
import { Strategy } from '@/types';

interface StrategyStore {
  currentStrategy: Strategy | null;
  strategies: Strategy[];
  setCurrentStrategy: (strategy: Strategy | null) => void;
  addStrategy: (strategy: Strategy) => void;
  updateStrategy: (id: string, updates: Partial<Strategy>) => void;
  deleteStrategy: (id: string) => void;
}

export const useStrategyStore = create<StrategyStore>((set) => ({
  currentStrategy: null,
  strategies: [],
  setCurrentStrategy: (strategy) => set({ currentStrategy: strategy }),
  addStrategy: (strategy) =>
    set((state) => ({
      strategies: [...state.strategies, strategy],
      currentStrategy: strategy,
    })),
  updateStrategy: (id, updates) =>
    set((state) => ({
      strategies: state.strategies.map((s) =>
        s.id === id ? { ...s, ...updates } : s
      ),
      currentStrategy:
        state.currentStrategy?.id === id
          ? { ...state.currentStrategy, ...updates }
          : state.currentStrategy,
    })),
  deleteStrategy: (id) =>
    set((state) => ({
      strategies: state.strategies.filter((s) => s.id !== id),
      currentStrategy:
        state.currentStrategy?.id === id ? null : state.currentStrategy,
    })),
}));
