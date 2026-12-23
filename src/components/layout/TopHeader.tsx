import React from 'react';
import { LogOut, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

interface TopHeaderProps {
  title?: string;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ title }) => {
  const { firebaseUser, effectiveRole, logout } = useAuth();
  const { isDark } = useTheme();

  return (
    <div className="fixed -top-px left-0 right-0 lg:left-60 z-30 bg-[#FAF8F5] pt-px">
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 -left-0.5 w-9 h-9 bg-[#1E293B] pointer-events-none"
      />
      <header className="relative h-14 border-b border-[#E5E7EB] bg-white lg:rounded-tl-[28px]">
        <div className="flex h-14 w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link to="/" className="flex lg:hidden items-center gap-2 shrink-0">
              <img
                src={isDark ? '/logo-open-white.png' : '/logo-open-dark.png'}
                alt="Epeex"
                className="h-8 w-auto object-contain"
              />
              <span className="font-display text-base font-extrabold text-[#0F1E3E]">Epeex</span>
            </Link>
            {title && (
              <span className="hidden lg:inline font-display text-base font-bold text-[#111827] truncate">
                {title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {effectiveRole !== 'pro' && effectiveRole !== 'admin' && (
              <Link
                to="/pro"
                className="inline-flex items-center gap-1 rounded-xl bg-[#FFF1F1] border border-[#FFD6D8] px-2.5 py-1.5 text-xs font-bold text-[#FF5A5F] hover:bg-[#FFE4E5] transition-colors"
              >
                <Star className="h-3.5 w-3.5" />
                <span>Pro</span>
              </Link>
            )}

            {firebaseUser && (
              <button
                type="button"
                onClick={() => void logout()}
                title="Log out"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#FFD6D8] hover:bg-[#FFF1F1] hover:text-[#FF5A5F] transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Log out</span>
              </button>
            )}
          </div>
        </div>
      </header>
    </div>
  );
};
