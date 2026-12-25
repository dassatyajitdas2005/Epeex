import React, { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { addStudySeconds } from '@/lib/studyTime';
import { PromoOfferModal } from '@/components/pro/PromoOfferModal';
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
  const { firebaseUser } = useAuth();

  useEffect(() => {
    const uid = firebaseUser?.uid;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        addStudySeconds(uid, 15);
        window.dispatchEvent(new CustomEvent('epeex:study-time-updated'));
      }
    }, 15000);
    return () => window.clearInterval(timer);
  }, [firebaseUser?.uid]);
  return (
    <div className="min-h-screen flex bg-[#FAF8F5] text-[#111827] overflow-x-clip print:block print:bg-white">
      <div className="print:hidden">
        <DesktopSidebar />
      </div>

      <div className="flex-1 flex flex-col min-w-0 lg:ml-60 print:ml-0 bg-[#FAF8F5] print:bg-white min-h-screen">
        {!hideHeader && (
          <div className="print:hidden">
            <TopHeader title={title} />
            <div className="h-14 shrink-0" aria-hidden="true" />
          </div>
        )}

        <main className={`flex-1 pb-24 lg:pb-10 print:pb-0 print:pt-0 w-full ${!hideHeader ? 'pt-2' : ''}`}>
          {children}
        </main>
      </div>

      <div className="print:hidden">
        <BottomNavigation />
        <PromoOfferModal />
      </div>
    </div>
  );
};
