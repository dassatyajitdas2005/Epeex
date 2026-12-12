import React from 'react';
import { Bell, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatReadableDate } from '@/lib/utils';

interface WelcomeCardProps {
  displayName: string;
  photoURL?: string;
  isConfigured: boolean;
  onNotificationClick?: () => void;
}

export const WelcomeCard: React.FC<WelcomeCardProps> = ({
  displayName,
  photoURL,
  isConfigured,
  onNotificationClick,
}) => {
  const navigate = useNavigate();
  const firstName = displayName.trim().split(' ')[0] || 'Founder';
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="h-12 w-12 shrink-0 rounded-2xl bg-purple-100 text-purple-800 font-display font-bold text-base flex items-center justify-center overflow-hidden border border-purple-200/80 cursor-pointer hover:ring-2 hover:ring-purple-300 transition-all"
          aria-label="Open profile"
        >
          {photoURL ? (
            <img src={photoURL} alt={displayName} className="h-full w-full object-cover" />
          ) : (
            initials || 'VP'
          )}
        </button>

        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{formatReadableDate(new Date())}</p>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 truncate">
            Hello, {firstName}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {!isConfigured && (
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Local Preview
          </button>
        )}
        <button
          type="button"
          onClick={onNotificationClick}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
          aria-label="Learning reminders"
        >
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-purple-600" />
        </button>
      </div>
    </div>
  );
};
