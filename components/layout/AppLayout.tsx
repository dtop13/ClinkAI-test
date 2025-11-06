'use client';

import React from 'react';
import { LayoutSidebar } from './LayoutSidebar';
import { StrategySidebar } from './StrategySidebar';
import { TopBar } from './TopBar';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      {/* Left Sidebar - Navigation */}
      <LayoutSidebar />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar with Wallet Connection */}
        <TopBar />

        {/* Content Area with Right Sidebar */}
        <div className="flex flex-1 overflow-hidden">
          {/* Center Content */}
          <main className="flex-1 overflow-auto">
            {children}
          </main>

          {/* Right Sidebar - Strategy Summary */}
          <StrategySidebar />
        </div>
      </div>
    </div>
  );
}
