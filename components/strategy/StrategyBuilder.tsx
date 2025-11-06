'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StrategyStep } from '@/types';
import { ArrowRight, X } from 'lucide-react';

interface StrategyBuilderProps {
  steps: StrategyStep[];
  onRemoveStep?: (id: string) => void;
  onAddStep?: () => void;
}

export function StrategyBuilder({
  steps,
  onRemoveStep,
  onAddStep,
}: StrategyBuilderProps) {
  if (steps.length === 0) {
    return (
      <Card>
        <CardContent className="flex h-64 items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">
              No strategy steps yet. Chat with the AI to generate a strategy.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 overflow-x-auto pb-4">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <Card className="min-w-[280px]">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                      {index + 1}
                    </div>
                    <CardTitle className="mt-2 text-sm capitalize">
                      {step.type.replace('_', ' ')}
                    </CardTitle>
                  </div>
                  {onRemoveStep && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => onRemoveStep(step.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-semibold">Protocol:</span>
                    <p className="text-muted-foreground">{step.protocol}</p>
                  </div>
                  <div>
                    <span className="font-semibold">Details:</span>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                  {step.metadata?.apy && (
                    <div>
                      <span className="font-semibold">APY:</span>
                      <span className="ml-2 text-green-500">
                        {step.metadata.apy}%
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            {index < steps.length - 1 && (
              <ArrowRight className="h-6 w-6 flex-shrink-0 text-muted-foreground" />
            )}
          </React.Fragment>
        ))}
      </div>
      {onAddStep && (
        <Button variant="outline" onClick={onAddStep} className="w-full">
          Add Step
        </Button>
      )}
    </div>
  );
}
