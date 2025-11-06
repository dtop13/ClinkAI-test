'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { Loader2 } from 'lucide-react';

interface TransactionButtonProps {
  label: string;
  description?: string;
  onSuccess?: (txHash: string) => void;
  onError?: (error: Error) => void;
  disabled?: boolean;
}

export function TransactionButton({
  label,
  description,
  onSuccess,
  onError,
  disabled,
}: TransactionButtonProps) {
  const { isConnected } = useAccount();
  const [txHash, setTxHash] = useState<string>();

  const { data: hash, writeContract, isPending } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  React.useEffect(() => {
    if (isSuccess && hash) {
      onSuccess?.(hash);
    }
  }, [isSuccess, hash, onSuccess]);

  const handleTransaction = async () => {
    try {
      // This is a placeholder - in a real implementation,
      // you would construct the actual transaction based on the strategy step
      // writeContract({
      //   address: '0x...',
      //   abi: [...],
      //   functionName: 'swap',
      //   args: [...]
      // });

      console.log('Transaction would be executed here');
    } catch (error) {
      console.error('Transaction error:', error);
      onError?.(error as Error);
    }
  };

  if (!isConnected) {
    return (
      <Button disabled className="w-full">
        Connect Wallet to Execute
      </Button>
    );
  }

  return (
    <div className="space-y-2">
      <Button
        onClick={handleTransaction}
        disabled={disabled || isPending || isConfirming}
        className="w-full"
      >
        {isPending || isConfirming ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {isPending ? 'Confirming...' : 'Processing...'}
          </>
        ) : (
          label
        )}
      </Button>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
      {isSuccess && (
        <p className="text-xs text-green-500">Transaction confirmed!</p>
      )}
    </div>
  );
}
