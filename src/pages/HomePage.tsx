import React, { useMemo } from 'react';
import { ArrowRight, BookOpen, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { Button, Card, ProgressBar } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { formatReadableDate, getModuleWeekGroup } from '@/lib/utils';
import type { WeekRange } from '@/types';

const WEEK_BLOCKS: Array<{ week: WeekRange; rangeLabel: string; summary: string }> = [
  {
    week: 'Weeks 1 - 4',
    rangeLabel: 'Modules 01 – 08',
    summary: 'Business overview, structures, strategy, product, quality, finance, HR & ESG',
  },
  {
    week: 'Weeks 5 - 8',
    rangeLabel: 'Modules 09 – 16',
    summary: 'Market research, segments, marketing, sales channels, service & supply chain',
  },
  {
    week: 'Weeks 9 - 12',
    rangeLabel: 'Modules 17 – 24',
    summary: 'Risk, information systems, models, tech & social ventures, cases & wrap-up',
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const {
    modules,
    overallProgress,
    loading,
    error,
    refreshCurriculum,
  } = useCurriculum();

  const firstName = (profile?.displayName ?? 'Alex').trim().split(' ')[0] || 'Alex';

  const publishedModules = useMemo(
    () => modules.filter((m) => m.status === 'published').sort((a, b) => a.order - b.order),
    [modules]
  );

  return (
    <AppShell title="Home">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Welcome Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500">{formatReadableDate(new Date())}</p>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F1E3E]">
              Hello, {firstName}
            </h1>
          </div>
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE6F2] px-3.5 py-1.5 text-xs font-bold text-[#1D6CE0] hover:bg-[#EEF5FF]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            24 Modules
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton count={3} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void refreshCurriculum()} />
        ) : (
          <>
            {/* 12-Week Course Overview Card */}
            <Card className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] p-5 sm:p-6 text-white border-none shadow-md">
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
                12 Weeks Entrepreneurship Course
              </span>
              <h2 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold leading-snug">
                Course Overview & 24 Modules
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                Designed for Students, Working Professionals, and Entrepreneurs.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => navigate('/learn/overview')}
                  className="bg-white text-[#0C1D4A] hover:bg-blue-50 shadow-none"
                >
                  Course Overview
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => navigate('/learn')}
                  className="bg-white/15 text-white hover:bg-white/25 border border-white/20 shadow-none"
                >
                  Open 24 Modules
                </Button>
              </div>
            </Card>

            {/* Compact Progress Card */}
            <Card className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#0F1E3E]">
                      Course Progress
                    </h2>
                    <p className="text-xs text-slate-500">
                      {overallProgress.totalModules} modules ·{' '}
                      {overallProgress.completedLessons} lessons completed
                    </p>
                  </div>
                </div>
                <span className="font-display text-lg font-extrabold text-[#1D6CE0]">
                  {overallProgress.percentage}%
                </span>
              </div>

              <ProgressBar
                value={overallProgress.percentage}
                colorClass="bg-emerald-500"
                heightClass="h-2"
                className="mt-3.5"
              />
            </Card>

            {/* 12-Week Roadmap Blocks */}
            <section className="space-y-2.5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                12-Week Syllabus
              </h2>
              <div className="space-y-2.5">
                {WEEK_BLOCKS.map(({ week, rangeLabel, summary }) => {
                  const count = publishedModules.filter(
                    (m) => getModuleWeekGroup(m) === week
                  ).length;

                  return (
                    <button
                      key={week}
                      type="button"
                      onClick={() => navigate(`/learn?week=${encodeURIComponent(week)}`)}
                      className="w-full rounded-2xl border border-[#DCE6F2] bg-white p-4 text-left hover:border-[#9CC2F6] transition-all flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#1D6CE0]">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-extrabold text-[#0F1E3E]">
                              {week}
                            </span>
                            <span className="rounded-full bg-[#EEF5FF] px-2 py-0.5 text-[11px] font-bold text-[#1D6CE0]">
                              {rangeLabel} ({count})
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500 line-clamp-2">{summary}</p>
                        </div>
                      </div>
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF5FF] text-[#1D6CE0]">
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
};
