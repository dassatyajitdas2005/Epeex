import React from 'react';
import { AppShell } from '@/components/layout/AppShell';

export const BusinessIdeasPage: React.FC = () => {
  return (
    <AppShell title="Business Ideas (BI)">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Charcoal BI Header Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white shadow-md">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            Explore Business Ideas
          </h1>
        </div>

        {/* Coming Soon */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-14 text-center shadow-[0_2px_10px_-2px_rgba(17,24,39,0.05)]">
          <p className="font-display text-xl sm:text-2xl font-extrabold text-[#111827]">
            Coming Soon!
          </p>
        </div>
      </div>
    </AppShell>
  );
};
