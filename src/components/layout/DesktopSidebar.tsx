import React from 'react';
import { BookOpen, Code2, Compass, Crown, Home, Star, User } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/learn', label: 'Learn', icon: BookOpen, end: false },
  { to: '/query', label: 'Query', icon: Code2, end: false },
  { to: '/pro', label: 'Pro', icon: Star, end: false },
  { to: '/profile', label: 'Profile', icon: User, end: false },
];

export const DesktopSidebar: React.FC = () => {
  const { effectiveRole, profile } = useAuth();

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden sm:flex sm:flex-col sm:w-20 lg:w-60 shrink-0 border-r border-[#DCE6F2] bg-white sticky top-0 h-screen"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 lg:px-5 h-16 border-b border-slate-100">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0C1D4A] text-white shadow-xs">
            <Compass className="h-5 w-5" />
          </div>
          <div className="hidden lg:block">
            <p className="font-display text-base font-extrabold tracking-tight text-[#0F1E3E] leading-none">
              Epeex
            </p>
            <p className="mt-1 text-[11px] font-medium text-slate-500">
              Learn Entrepreneurship
            </p>
          </div>
        </Link>
      </div>

      {/* Primary Links */}
      <nav className="flex-1 px-2.5 lg:px-3.5 py-5 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-center lg:justify-start gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                isActive
                  ? 'bg-[#EEF5FF] text-[#1D6CE0]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F1E3E]'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn('h-5 w-5 shrink-0', isActive ? 'text-[#1D6CE0]' : 'text-slate-500')}
                  strokeWidth={isActive ? 2.2 : 1.9}
                />
                <span className="hidden lg:inline">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Pro / Status Box on Desktop */}
      <div className="p-3 lg:p-4 border-t border-slate-100">
        {effectiveRole === 'pro' || effectiveRole === 'admin' ? (
          <div className="rounded-xl bg-[#EEF5FF] border border-[#C9DDFB] p-3 hidden lg:block">
            <div className="flex items-center gap-2 text-[#1D6CE0]">
              <Crown className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wide">
                {effectiveRole === 'admin' ? 'Admin' : 'Epeex Pro'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600 truncate">
              {profile?.displayName ?? 'Learner'}
            </p>
          </div>
        ) : (
          <Link
            to="/pro"
            className="hidden lg:flex flex-col rounded-xl bg-gradient-to-br from-[#0C1D4A] to-[#173578] p-3.5 text-white hover:opacity-95 transition-opacity"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-100">
                Epeex Pro
              </span>
              <Star className="h-4 w-4 text-amber-300" />
            </div>
            <p className="mt-1.5 text-xs text-blue-100/90 leading-relaxed">
              Unlock all 24 modules for ₹89/month.
            </p>
          </Link>
        )}
      </div>
    </aside>
  );
};
