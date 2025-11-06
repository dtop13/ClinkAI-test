'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RiskAssessment } from '@/types';
import { AlertTriangle, Shield, TrendingDown, Activity } from 'lucide-react';

interface RiskAnalysisProps {
  assessment: RiskAssessment;
}

const RiskBadge = ({ level }: { level: 'low' | 'medium' | 'high' }) => {
  const colors = {
    low: 'bg-green-500/10 text-green-500 border-green-500/20',
    medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    high: 'bg-red-500/10 text-red-500 border-red-500/20',
  };

  return (
    <span
      className={`rounded-full border px-2 py-1 text-xs font-semibold uppercase ${colors[level]}`}
    >
      {level}
    </span>
  );
};

export function RiskAnalysis({ assessment }: RiskAnalysisProps) {
  return (
    <div className="space-y-4">
      {/* Overall Risk */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <AlertTriangle className="mr-2 h-5 w-5" />
              Overall Risk Level
            </span>
            <RiskBadge level={assessment.overallRisk} />
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Risk Categories */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-sm font-medium">
              <Shield className="mr-2 h-4 w-4" />
              Smart Contract
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RiskBadge level={assessment.smartContractRisk} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-sm font-medium">
              <TrendingDown className="mr-2 h-4 w-4" />
              Impermanent Loss
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RiskBadge level={assessment.impermanentLossRisk} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-sm font-medium">
              <Activity className="mr-2 h-4 w-4" />
              Market Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RiskBadge level={assessment.marketRisk} />
          </CardContent>
        </Card>
      </div>

      {/* Risk Factors */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Risk Factors</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {assessment.riskFactors.map((factor, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-500" />
                <span className="text-sm text-muted-foreground">{factor}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Mitigation Strategies */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Mitigation Strategies
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {assessment.mitigationStrategies.map((strategy, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-500" />
                <span className="text-sm text-muted-foreground">{strategy}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
