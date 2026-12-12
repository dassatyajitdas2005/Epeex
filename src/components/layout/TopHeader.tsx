import React from 'react';
import { Compass, Search, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Badge } from '@/components/ui/Primitives';

interface TopHeaderProps {
  title?: string;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ title }) => {
  const { effectiveRole, isConfigured } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE6F2] bg-white/95 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link to="/" className="flex sm:hidden items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0C1D4A] text-white">
              <Compass className="h-4 w-4" />
            </div>
            <span className="font-display text-sm font-extrabold text-[#0F1E3E]">Epeex</span>
          </Link>
          {title && (
            <span className="hidden sm:inline font-display text-sm font-bold text-[#0F1E3E] truncate">
              {title}
            </span>
          )}
          {!isConfigured && (
            <Badge variant="amber" className="hidden md:inline-flex">
              Local Preview
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/query"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE6F2] bg-[#F5F9FE] px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-[#EEF5FF] hover:text-[#1D6CE0] transition-colors"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Quick Search</span>
          </Link>

          {effectiveRole !== 'pro' && effectiveRole !== 'admin' && (
            <Link
              to="/pro"
              className="inline-flex items-center gap-1 rounded-xl bg-[#EEF5FF] border border-[#C9DDFB] px-2.5 py-1.5 text-xs font-bold text-[#1D6CE0] hover:bg-[#DFECFF] transition-colors"
            >
              <Star className="h-3.5 w-3.5" />
              <span>Pro</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
