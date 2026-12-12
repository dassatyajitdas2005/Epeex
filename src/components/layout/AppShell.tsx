import React from 'react';
import { BottomNavigation } from './BottomNavigation';
import { DesktopSidebar } from './DesktopSidebar';
import { TopHeader } from './TopHeader';

interface AppShellProps {
  title?: string;
  hideHeader?: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  title,
  hideHeader = false,
  children,
}) => {
  return (
    <div className="min-h-screen flex bg-[#EFF5FB] text-[#0F1E3E] overflow-x-hidden">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {!hideHeader && <TopHeader title={title} />}

        <main className="flex-1 pb-24 sm:pb-10 w-full">
          {children}
        </main>
      </div>

      <BottomNavigation />
    </div>
  );
};
