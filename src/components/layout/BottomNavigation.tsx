import React from 'react';
import { BookOpen, Code2, Home, Star, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

export const BottomNavigation: React.FC = () => {
  return (
    <nav
      aria-label="Primary mobile navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#E5E7EB] bg-white lg:hidden pb-safe shadow-[0_-4px_18px_rgba(17,24,39,0.06)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto items-center px-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors',
              isActive ? 'text-[#FF5A5F]' : 'text-slate-500 hover:text-[#0F1E3E]'
            )
          }
        >
          {({ isActive }) => (
            <>
              <Home className="h-5 w-5" strokeWidth={isActive ? 2.3 : 1.8} />
              <span>Home</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/learn"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors',
              isActive ? 'text-[#FF5A5F]' : 'text-slate-500 hover:text-[#0F1E3E]'
            )
          }
        >
          {({ isActive }) => (
            <>
              <BookOpen className="h-5 w-5" strokeWidth={isActive ? 2.3 : 1.8} />
              <span>Learn</span>
            </>
          )}
        </NavLink>

        {/* Prominent Center Query Tab */}
        <NavLink
          to="/query"
          className="flex flex-col items-center justify-center -mt-5"
          aria-label="Query & Calculators"
        >
          {({ isActive }) => (
            <>
              <span
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform active:scale-95 border-4 border-white',
                  isActive
                    ? 'bg-[#111827] text-white shadow-slate-900/25'
                    : 'bg-[#FF5A5F] text-white shadow-rose-500/30'
                )}
              >
                <Code2 className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span
                className={cn(
                  'mt-0.5 text-[11px] font-semibold',
                  isActive ? 'text-[#FF5A5F]' : 'text-slate-600'
                )}
              >
                Query
              </span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/pro"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors',
              isActive ? 'text-[#FF5A5F]' : 'text-slate-500 hover:text-[#0F1E3E]'
            )
          }
        >
          {({ isActive }) => (
            <>
              <Star className="h-5 w-5" strokeWidth={isActive ? 2.3 : 1.8} />
              <span>Pro</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors',
              isActive ? 'text-[#FF5A5F]' : 'text-slate-500 hover:text-[#0F1E3E]'
            )
          }
        >
          {({ isActive }) => (
            <>
              <User className="h-5 w-5" strokeWidth={isActive ? 2.3 : 1.8} />
              <span>Profile</span>
            </>
          )}
        </NavLink>
      </div>
    </nav>
  );
};
