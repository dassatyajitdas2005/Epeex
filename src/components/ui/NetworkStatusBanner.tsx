import React, { useEffect, useState } from 'react';
import { RefreshCw, Wifi, WifiOff, X } from 'lucide-react';

interface NetworkInformationLike {
  effectiveType?: string;
  downlink?: number;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

function checkIsSlowConnection(): boolean {
  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  const conn = nav.connection;
  if (!conn) return false;
  if (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g') return true;
  if (typeof conn.downlink === 'number' && conn.downlink > 0 && conn.downlink < 0.6) {
    return true;
  }
  return false;
}

export const NetworkStatusBanner: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isSlow, setIsSlow] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? checkIsSlowConnection() : false
  );
  const [dismissedSlow, setDismissedSlow] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setIsSlow(checkIsSlowConnection());
    };
    const handleOffline = () => {
      setIsOnline(false);
    };
    const handleConnectionChange = () => {
      const slow = checkIsSlowConnection();
      setIsSlow(slow);
      if (!slow) setDismissedSlow(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const nav = navigator as Navigator & { connection?: NetworkInformationLike };
    nav.connection?.addEventListener?.('change', handleConnectionChange);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      nav.connection?.removeEventListener?.('change', handleConnectionChange);
    };
  }, []);

  if (!isOnline) {
    return (
      <div
        role="alert"
        className="fixed inset-x-0 top-0 z-[90] px-3 pt-3 sm:px-6 print:hidden"
      >
        <div className="mx-auto flex max-w-2xl flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-rose-500/35 bg-[#0F1E3E] px-4 py-3.5 text-white shadow-2xl">
          <div className="flex items-start sm:items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-[#FF5A5F]">
              <WifiOff className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="font-display text-sm font-extrabold leading-tight">
                No Internet Connection
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                Please turn on internet (Wi-Fi or mobile data) on your device to continue.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (navigator.onLine) {
                setIsOnline(true);
                window.location.reload();
              }
            }}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#FF5A5F] px-4 py-2 text-xs font-bold text-white hover:bg-[#E0484D] transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (isSlow && !dismissedSlow) {
    return (
      <div
        role="status"
        className="fixed inset-x-0 top-0 z-[90] px-3 pt-3 sm:px-6 print:hidden"
      >
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl border border-amber-400/40 bg-[#1E293B] px-4 py-2.5 text-white shadow-lg">
          <div className="flex items-center gap-2.5 min-w-0">
            <Wifi className="h-4 w-4 shrink-0 text-amber-400" />
            <p className="text-xs font-semibold text-amber-100 truncate">
              Slow network detected — loading may take a moment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDismissedSlow(true)}
            aria-label="Dismiss slow network notice"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return null;
};
