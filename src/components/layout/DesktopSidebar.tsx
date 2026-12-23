import React, { useEffect, useRef } from 'react';
import { BookOpen, Crown, Home, Lightbulb, LogOut, Star, User } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { cn, formatReadableDate } from '@/lib/utils';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/learn', label: 'Learn', icon: BookOpen, end: false },
  { to: '/bi', label: 'BI', icon: Lightbulb, end: false },
  { to: '/pro', label: 'Pro', icon: Star, end: false },
  { to: '/profile', label: 'Profile', icon: User, end: false },
];

export const DesktopSidebar: React.FC = () => {
  const { firebaseUser, effectiveRole, profile, subscription, logout } = useAuth();
  const asideRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = asideRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <aside
      ref={asideRef}
      aria-label="Primary navigation"
      className="hidden lg:flex lg:flex-col lg:fixed lg:-top-px lg:bottom-0 lg:left-0 z-40 lg:w-60 shrink-0 bg-[#1E293B] text-white pt-px"
    >
      {/* Brand */}
      <div className="flex items-center px-3 lg:px-4 h-14 border-b border-white/10">
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <img
            src="/logo-open-white.png"
            alt="Epeex"
            className="h-7 w-auto shrink-0 object-contain"
          />
          <div className="hidden lg:block min-w-0">
            <p className="font-display text-sm font-extrabold tracking-tight text-white leading-none">
              Epeex
            </p>
            <p className="mt-1 text-[10.5px] font-medium text-slate-400 whitespace-nowrap leading-none">
              Learn Entrepreneurship
            </p>
          </div>
        </Link>
      </div>

      {/* Primary Links */}
      <nav className="flex-1 pl-2.5 lg:pl-4 pr-0 py-5 space-y-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-center lg:justify-start gap-3 rounded-l-full px-3 lg:px-4 py-3 text-sm font-semibold transition-colors',
                isActive
                  ? 'sidebar-active-pill bg-[#FAF8F5] text-[#111827] font-bold'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'h-5 w-5 shrink-0',
                    isActive ? 'text-[#FF5A5F]' : 'text-slate-400'
                  )}
                  strokeWidth={isActive ? 2.2 : 1.9}
                />
                <span className="hidden lg:inline">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Pro / Status Box on Desktop */}
      <div className="p-3 lg:p-4 border-t border-white/10 space-y-2.5">
        {effectiveRole === 'pro' || effectiveRole === 'admin' ? (
          <div className="rounded-xl bg-white/10 border border-white/15 p-3 hidden lg:block">
            <div className="flex items-center gap-2 text-amber-300">
              <Crown className="h-4 w-4" />
              <span className="text-xs font-bold tracking-wide">
                {effectiveRole === 'admin' ? 'Admin' : 'Epeex Pro'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-200 truncate">
              {profile?.displayName ?? 'Founder'}
            </p>
            {effectiveRole === 'pro' && subscription?.currentPeriodEnd && (
              <p className="mt-0.5 text-[10.5px] text-slate-400 truncate">
                Valid till {formatReadableDate(subscription.currentPeriodEnd)}
              </p>
            )}
          </div>
        ) : (
          <Link
            to="/pro"
            className="hidden lg:flex flex-col rounded-xl bg-white/10 border border-white/15 p-3.5 text-white hover:bg-white/15 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide text-white">
                Epeex Pro
              </span>
              <Star className="h-4 w-4 text-[#FF5A5F]" />
            </div>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
              Unlock all 24 modules for ₹89 / 4 months.
            </p>
          </Link>
        )}

        {firebaseUser && (
          <button
            type="button"
            onClick={() => void logout()}
            className="flex w-full items-center justify-center lg:justify-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0 text-[#FF5A5F]" />
            <span className="hidden lg:inline">Log out</span>
          </button>
        )}
      </div>
    </aside>
  );
};
