import React from 'react';
import { cn } from '@/lib/utils';

export const LoadingSkeleton: React.FC<{ className?: string; count?: number }> = ({
  className,
  count = 3,
}) => {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className={cn(
            'rounded-2xl border border-slate-200/70 bg-white p-5 space-y-3',
            className
          )}
        >
          <div className="h-4 w-1/3 rounded-full bg-slate-200" />
          <div className="h-3 w-4/5 rounded-full bg-slate-100" />
          <div className="h-2.5 w-2/3 rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  );
};
