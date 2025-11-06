'use client';

import { useAccount, useBalance, useDisconnect, useEnsName } from 'wagmi';

export function useWallet() {
  const { address, isConnected, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: ensName } = useEnsName({ address });
  const { data: balance } = useBalance({ address });

  return {
    address,
    isConnected,
    chain,
    ensName,
    balance,
    disconnect,
  };
}
