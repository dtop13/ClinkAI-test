import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function StrategiesPage() {
  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Strategies</h1>
          <p className="text-muted-foreground">
            Manage your DeFi yield farming strategies
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Strategy
        </Button>
      </div>

      <div className="text-center py-12">
        <p className="text-muted-foreground">
          No strategies yet. Use the AI Chat to create your first strategy.
        </p>
      </div>
    </div>
  );
}
