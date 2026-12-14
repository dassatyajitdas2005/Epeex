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
    <div className="min-h-screen flex bg-[#FAF8F5] text-[#111827] overflow-x-clip">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 sm:ml-20 lg:ml-60 bg-[#FAF8F5] min-h-screen">
        {!hideHeader && (
          <>
            <TopHeader title={title} />
            <div className="h-14 shrink-0" aria-hidden="true" />
          </>
        )}

        <main className={`flex-1 pb-24 sm:pb-10 w-full ${!hideHeader ? 'pt-2' : ''}`}>
          {children}
        </main>
      </div>

      <BottomNavigation />
    </div>
  );
};
