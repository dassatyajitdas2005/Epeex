import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export const NetworkStatusBanner: React.FC = () => {
  const { isDark } = useTheme();
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="alert"
      className={`fixed inset-0 z-[110] flex items-center justify-center px-5 py-8 print:hidden ${
        isDark ? 'bg-[#070B14]' : 'bg-[#FAF8F5]'
      }`}
    >
      <div
        className={`w-full max-w-sm sm:max-w-md rounded-3xl border p-7 sm:p-8 text-center shadow-2xl space-y-5 ${
          isDark
            ? 'border-slate-800 bg-[#0E1525] text-white'
            : 'border-[#E5E7EB] bg-white text-[#111827]'
        }`}
      >
        {/* Fox & Unplugged Cable Illustration */}
        <div className="mx-auto w-48 sm:w-56">
          <svg
            viewBox="0 0 260 210"
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="foxFur" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF7A18" />
                <stop offset="65%" stopColor="#FF5A5F" />
                <stop offset="100%" stopColor="#E11D48" />
              </linearGradient>
              <linearGradient id="foxTail" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="55%" stopColor="#FF7A18" />
                <stop offset="100%" stopColor="#F43F5E" />
              </linearGradient>
              <linearGradient id="plugCord" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
            </defs>

            {/* Left & Right Unplugged Cords */}
            <path
              d="M90 156 C50 176, 16 164, 24 140 C30 124, 58 128, 72 142"
              stroke="url(#plugCord)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M170 156 C210 176, 244 164, 236 140 C230 124, 202 128, 188 142"
              stroke="url(#plugCord)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Fluffy Fox Tail */}
            <path
              d="M104 152 C68 156, 48 130, 56 96 C62 76, 74 66, 78 58 C84 74, 96 86, 102 108 Z"
              fill="url(#foxTail)"
            />
            <path
              d="M78 58 C70 72, 64 88, 72 102 C78 92, 84 82, 84 70 Z"
              fill="#FEF08A"
              opacity="0.85"
            />

            {/* Fox Body & Legs */}
            <path
              d="M106 104 C98 126, 98 148, 102 166 L116 166 L118 140 L125 166 L136 166 L142 140 L144 166 L158 166 C162 148, 162 126, 154 104 Z"
              fill="url(#foxFur)"
            />
            {/* Cream Chest */}
            <ellipse cx="130" cy="128" rx="11" ry="19" fill="#FDE68A" opacity="0.92" />

            {/* Fox Head & Ears */}
            <path
              d="M108 66 L114 34 L128 52 L144 32 L152 64 C162 72, 164 88, 152 98 C142 106, 118 106, 108 98 C96 88, 98 74, 108 66 Z"
              fill="url(#foxFur)"
            />
            {/* Cheek Fluff */}
            <path
              d="M102 86 C108 98, 122 104, 130 104 C138 104, 152 98, 158 86 C152 82, 144 82, 130 82 C116 82, 108 82, 102 86 Z"
              fill="#FDE68A"
            />
            {/* Eyes */}
            <circle cx="119" cy="76" r="4" fill="#1E1B4B" />
            <circle cx="141" cy="74" r="4" fill="#1E1B4B" />
            <circle cx="120.5" cy="74.5" r="1.4" fill="#FFFFFF" />
            <circle cx="142.5" cy="72.5" r="1.4" fill="#FFFFFF" />
            {/* Cute Surprised Nose/Mouth */}
            <ellipse cx="131" cy="88" rx="4.2" ry="3.4" fill="#1E1B4B" />

            {/* Left Socket Plug */}
            <g transform="translate(74 134) rotate(-14)">
              <rect x="0" y="6" width="26" height="22" rx="8" fill="#7C3AED" />
              <rect x="22" y="4" width="12" height="26" rx="4" fill="#A78BFA" />
              <rect x="26" y="9" width="4" height="6" rx="1" fill="#1E1B4B" />
              <rect x="26" y="19" width="4" height="6" rx="1" fill="#1E1B4B" />
            </g>

            {/* Right Prong Plug */}
            <g transform="translate(152 132) rotate(14)">
              <rect x="10" y="6" width="26" height="22" rx="8" fill="#6D28D9" />
              <rect x="4" y="4" width="10" height="26" rx="4" fill="#8B5CF6" />
              <rect x="-4" y="10" width="9" height="4" rx="1.5" fill="#C4B5FD" />
              <rect x="-4" y="20" width="9" height="4" rx="1.5" fill="#C4B5FD" />
            </g>
          </svg>
        </div>

        <div className="space-y-2">
          <h2
            className={`font-display text-xl sm:text-2xl font-extrabold ${
              isDark ? 'text-white' : 'text-[#111827]'
            }`}
          >
            No Internet Connection
          </h2>
          <p
            className={`text-xs sm:text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Your device is offline. Please turn on{' '}
            <strong className={isDark ? 'text-white' : 'text-[#111827]'}>Wi-Fi</strong> or{' '}
            <strong className={isDark ? 'text-white' : 'text-[#111827]'}>Mobile Data</strong> to
            continue using EPEEX.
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
};
