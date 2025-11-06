'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useStrategyStore } from '@/hooks/useStrategyStore';
import { TrendingUp, DollarSign, AlertTriangle } from 'lucide-react';
import { formatCurrency, formatPercentage } from '@/lib/utils';

export function StrategySidebar() {
  const { currentStrategy } = useStrategyStore();

  if (!currentStrategy) {
    return (
      <aside className="w-80 border-l border-border bg-card p-4">
        <div className="flex h-full items-center justify-center text-center text-sm text-muted-foreground">
          <p>Create or select a strategy to see details</p>
        </div>
      </aside>
    );
  }

  const { metadata } = currentStrategy;

  return (
    <aside className="w-80 overflow-auto border-l border-border bg-card p-4">
      <div className="space-y-4">
        {/* Strategy Header */}
        <div>
          <h2 className="text-lg font-semibold">{currentStrategy.name}</h2>
          <p className="text-sm text-muted-foreground">
            {currentStrategy.description}
          </p>
        </div>

        {/* Expected Returns */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-sm font-medium">
              <TrendingUp className="mr-2 h-4 w-4" />
              Expected Returns
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">APY</span>
              <span className="text-sm font-semibold text-green-500">
                {metadata?.totalApy ? formatPercentage(metadata.totalApy) : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Daily Yield</span>
              <span className="text-sm font-semibold">
                {metadata?.expectedDailyYield
                  ? formatCurrency(metadata.expectedDailyYield)
                  : 'N/A'}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Initial Capital */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-sm font-medium">
              <DollarSign className="mr-2 h-4 w-4" />
              Capital
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Initial</span>
              <span className="text-sm font-semibold">
                {metadata?.initialCapital
                  ? formatCurrency(metadata.initialCapital)
                  : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Est. Gas</span>
              <span className="text-sm font-semibold">
                {metadata?.estimatedGas || 'N/A'}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Risk Assessment */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-sm font-medium">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Risk Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <div
                className={`h-2 flex-1 rounded ${
                  metadata?.riskLevel === 'low'
                    ? 'bg-green-500'
                    : metadata?.riskLevel === 'medium'
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
              />
              <span className="text-sm font-semibold capitalize">
                {metadata?.riskLevel || 'Unknown'}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Strategy Steps */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Strategy Steps ({currentStrategy.steps.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {currentStrategy.steps.map((step, index) => (
                <div
                  key={step.id}
                  className="rounded-lg border border-border bg-background p-2"
                >
                  <div className="flex items-start space-x-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-xs font-medium capitalize">
                        {step.type.replace('_', ' ')}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {step.protocol}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
}
