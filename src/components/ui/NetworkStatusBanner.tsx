import React, { useEffect, useState } from 'react';
import { RefreshCw, Wifi, X } from 'lucide-react';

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
        className="fixed inset-0 z-[110] flex items-center justify-center bg-[#FAF8F5] px-5 py-8 print:hidden"
      >
        <div className="w-full max-w-sm rounded-3xl border border-[#E5E7EB] bg-white p-7 text-center shadow-xl space-y-5">
          {/* Meaningful Connection Error Graphic with Pulsing Rings */}
          <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[#FF5A5F]/10 animate-ping" />
            <span className="absolute inset-3 rounded-full bg-[#FF5A5F]/15" />
            <svg
              viewBox="0 0 96 96"
              className="relative h-20 w-20"
              fill="none"
              aria-hidden="true"
            >
              {/* Cloud + Disconnected Signal */}
              <path
                d="M28 62h40a12 12 0 0 0 2.2-23.8A18 18 0 0 0 35.4 33 14 14 0 0 0 28 62Z"
                fill="#FFF1F1"
                stroke="#0F1E3E"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Broken Wi-Fi / Slash */}
              <path
                d="M39 48a13 13 0 0 1 18 0M43.5 53a6.5 6.5 0 0 1 9 0"
                stroke="#94A3B8"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="48" cy="57.5" r="2" fill="#94A3B8" />
              {/* Coral Alert Badge */}
              <circle cx="67" cy="29" r="11" fill="#FF5A5F" />
              <path
                d="M67 24v6M67 33.5h.01"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-[#111827]">
              No Internet Connection
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Your device is currently offline. Please turn on{' '}
              <strong className="text-[#111827]">Wi-Fi</strong> or{' '}
              <strong className="text-[#111827]">Mobile Data</strong> to open EPEEX.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (navigator.onLine) {
                setIsOnline(true);
                window.location.reload();
              }
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A5F] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#E0484D] active:scale-[0.99] transition-all cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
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
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl border border-amber-400/40 bg-[#0F1E3E] px-4 py-3 text-white shadow-xl">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
              <span className="absolute inset-0 rounded-xl bg-amber-400/20 animate-ping" />
              <Wifi className="relative h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-amber-200 truncate">
                Slow Internet Connection
              </p>
              <p className="text-[11px] text-slate-300 truncate">
                Network is weak — pages may take a few extra seconds to load.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDismissedSlow(true)}
            aria-label="Dismiss slow network notice"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return null;
};
