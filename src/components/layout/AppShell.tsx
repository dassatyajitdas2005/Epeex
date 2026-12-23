import React from 'react';
import { Link } from 'react-router-dom';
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

      <div className="flex-1 flex flex-col min-w-0 lg:ml-60 bg-[#FAF8F5] min-h-screen">
        {!hideHeader && (
          <>
            <TopHeader title={title} />
            <div className="h-14 shrink-0" aria-hidden="true" />
          </>
        )}

        <main className={`flex-1 pb-24 lg:pb-10 w-full ${!hideHeader ? 'pt-2' : ''}`}>
          {children}

          <footer className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-4 text-center text-xs text-slate-400">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
              <span>© {new Date().getFullYear()} EPEEX</span>
              <span>·</span>
              <Link to="/terms" className="hover:text-[#FF5A5F] transition-colors">
                Terms &amp; Conditions
              </Link>
              <span>·</span>
              <Link to="/privacy" className="hover:text-[#FF5A5F] transition-colors">
                Privacy Policy
              </Link>
              <span>·</span>
              <a
                href="mailto:epeexofficial@gmail.com"
                className="hover:text-[#FF5A5F] transition-colors"
              >
                epeexofficial@gmail.com
              </a>
            </div>
          </footer>
        </main>
      </div>

      <BottomNavigation />
    </div>
  );
};
