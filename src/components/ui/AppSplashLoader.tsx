import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

export const AppSplashLoader: React.FC = () => {
  const { loading: authLoading } = useAuth();
  const { isDark } = useTheme();
  const [minDelayDone, setMinDelayDone] = useState(false);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Short crisp splash (850ms), then wait until auth finishes (or max 4.5s) so there is no second loader
  useEffect(() => {
    const minTimer = window.setTimeout(() => {
      setMinDelayDone(true);
    }, 850);
    const maxTimer = window.setTimeout(() => {
      setFading(true);
      window.setTimeout(() => setHidden(true), 260);
    }, 4500);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, []);

  useEffect(() => {
    if (!minDelayDone || authLoading) return;
    setFading(true);
    const hideTimer = window.setTimeout(() => {
      setHidden(true);
    }, 260);
    return () => window.clearTimeout(hideTimer);
  }, [minDelayDone, authLoading]);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-label="Loading Epeex"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF8F5] transition-opacity duration-250 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* 4-dot coral comet orbital loader */}
      <svg
        className="h-24 w-24 animate-spin"
        style={{ animationDuration: '1.15s' }}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cometTail" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0" />
            <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {[0, 90, 180, 270].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 60 60)`}>
            <path
              d="M 24 44 A 38 38 0 0 1 56 20 L 58 26 A 32 32 0 0 0 26 45 Z"
              fill="url(#cometTail)"
            />
            <circle cx="58" cy="23" r="6.5" fill="#FF5A5F" />
          </g>
        ))}
      </svg>

      <img
        src={isDark ? '/logo-open-white.png' : '/logo-open-dark.png'}
        alt="Epeex"
        className="mt-6 h-10 w-auto object-contain"
      />
    </div>
  );
};
