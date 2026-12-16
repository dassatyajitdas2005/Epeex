import React, { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronRight, Lock } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { Badge } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { cn, getModuleWeekGroup } from '@/lib/utils';
import type { WeekRange } from '@/types';

const WEEK_FILTERS: Array<'All' | WeekRange> = [
  'All',
  'Weeks 1 - 4',
  'Weeks 5 - 8',
  'Weeks 9 - 12',
];

const WEEK_PHASE_LABELS: Record<WeekRange, string> = {
  'Weeks 1 - 4': 'Entrepreneurial Foundation & Business Building',
  'Weeks 5 - 8': 'Business Building & Business Management',
  'Weeks 9 - 12': 'Business Management & Leadership & Growth',
};

export const LearnPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramWeek = searchParams.get('week') as WeekRange | null;
  const [selectedWeek, setSelectedWeek] = useState<'All' | WeekRange>(
    paramWeek && WEEK_FILTERS.includes(paramWeek) ? paramWeek : 'All'
  );

  const { effectiveRole } = useAuth();
  const {
    modules,
    lessons,
    settings,
    moduleProgress,
    loading,
    error,
    refreshCurriculum,
  } = useCurriculum();

  const publishedModules = useMemo(
    () => modules.filter((m) => m.status === 'published').sort((a, b) => a.order - b.order),
    [modules]
  );

  const handleWeekSelect = (week: 'All' | WeekRange) => {
    setSelectedWeek(week);
    if (week === 'All') {
      searchParams.delete('week');
    } else {
      searchParams.set('week', week);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const groupedSections = useMemo(() => {
    const weeksToShow: WeekRange[] =
      selectedWeek === 'All'
        ? ['Weeks 1 - 4', 'Weeks 5 - 8', 'Weeks 9 - 12']
        : [selectedWeek];

    return weeksToShow
      .map((week) => ({
        week,
        items: publishedModules.filter((m) => getModuleWeekGroup(m) === week),
      }))
      .filter((g) => g.items.length > 0);
  }, [publishedModules, selectedWeek]);

  return (
    <AppShell title="Learn">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Charcoal Course Header Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F]">
                12 Weeks Entrepreneurship Course
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Learn Entrepreneurship
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Course Overview & 24 structured modules across 12 weeks
              </p>
            </div>

            <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              {publishedModules.length} Modules
            </span>
          </div>
        </div>
        {/* Course Overview Card */}
        <button
          type="button"
          onClick={() => navigate('/learn/overview')}
          className="w-full text-left rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-5 shadow-[0_2px_10px_-2px_rgba(17,24,39,0.06)] hover:border-[#FF5A5F]/50 transition-all flex items-center justify-between gap-3 cursor-pointer group"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E293B] text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                12 Weeks Course
              </span>
              <h2 className="font-display text-base font-extrabold text-[#111827] group-hover:text-[#FF5A5F] transition-colors">
                Course Overview
              </h2>
              <p className="text-xs text-slate-500 truncate">
                Course Participants, Benefits & Career Acceleration Follow-Up
              </p>
            </div>
          </div>

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F1] text-[#FF5A5F] group-hover:bg-[#FF5A5F] group-hover:text-white transition-colors">
            <ChevronRight className="h-4 w-4" />
          </div>
        </button>

        {/* Week Filter Pills (no Beginner/Intermediate/Advanced/Expert) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {WEEK_FILTERS.map((week) => (
            <button
              key={week}
              type="button"
              onClick={() => handleWeekSelect(week)}
              className={cn(
                'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors cursor-pointer',
                selectedWeek === week
                  ? 'bg-[#1E293B] text-white border-[#1E293B]'
                  : 'bg-white text-slate-600 border-[#E5E7EB] hover:border-slate-300'
              )}
            >
              {week}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSkeleton count={4} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void refreshCurriculum()} />
        ) : groupedSections.length === 0 ? (
          <EmptyState
            title="No modules found"
            description="No modules match this week filter."
            actionLabel="Show All Weeks"
            onAction={() => handleWeekSelect('All')}
          />
        ) : (
          <div className="space-y-6">
            {groupedSections.map(({ week, items }) => (
              <section key={week} className="space-y-3">
                {/* Centered Week Section Pill */}
                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1 text-xs font-bold text-[#1E293B]">
                    <span>{week}</span>
                    <span className="text-slate-300">·</span>
                    <span className="font-bold text-[#111827]">
                      {WEEK_PHASE_LABELS[week]}
                    </span>
                  </span>
                </div>

                {/* Module 1 .. Module 24 Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {items.map((mod) => {
                    const lessonCount = lessons.filter(
                      (l) => l.moduleId === mod.moduleId && l.status === 'published'
                    ).length;
                    const summary = moduleProgress[mod.moduleId];
                    const pct = summary?.percentage ?? 0;
                    const isCompleted = summary?.status === 'Completed' && lessonCount > 0;
                    const isLocked =
                      effectiveRole !== 'pro' &&
                      effectiveRole !== 'admin' &&
                      mod.accessTier === 'pro' &&
                      mod.order > settings.accessRules.freeModuleLimit;

                    return (
                      <button
                        key={mod.moduleId}
                        type="button"
                        onClick={() => navigate(`/learn/module/${mod.moduleId}`)}
                        className="relative overflow-hidden w-full text-left rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_8px_-2px_rgba(17,24,39,0.05)] hover:border-[#FF5A5F]/50 transition-all cursor-pointer flex items-center justify-between gap-3 group"
                      >
                        {pct > 0 && lessonCount > 0 && (
                          <div
                            className="absolute inset-y-0 left-0 bg-emerald-50/75 transition-all duration-300 pointer-events-none"
                            style={{ width: `${pct}%` }}
                          />
                        )}

                        <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                          <div
                            className={cn(
                              'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold',
                              isCompleted
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-[#FFF1F1] text-[#FF5A5F]'
                            )}
                          >
                            {isCompleted ? (
                              <Check className="h-5 w-5" />
                            ) : (
                              String(mod.order).padStart(2, '0')
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              Module {mod.order} · {mod.estimatedDuration}
                            </p>
                            <h3 className="font-display text-[15px] font-bold text-[#111827] group-hover:text-[#FF5A5F] transition-colors leading-snug">
                              {mod.title}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <span>
                                {lessonCount > 0
                                  ? `${lessonCount} ${lessonCount === 1 ? 'section' : 'sections'}`
                                  : 'Sections coming soon'}
                              </span>
                              {pct > 0 && lessonCount > 0 && (
                                <span
                                  className={cn(
                                    'rounded-full px-2 py-0.5 text-[11px] font-bold',
                                    isCompleted
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-amber-100 text-amber-800'
                                  )}
                                >
                                  {pct}% Done
                                </span>
                              )}
                              {isLocked && (
                                <Badge variant="amber" className="py-0 px-2 text-[10px]">
                                  <Lock className="h-2.5 w-2.5" />
                                  Pro
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        <div
                          className={cn(
                            'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors',
                            isCompleted
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-[#FFF1F1] text-[#FF5A5F] group-hover:bg-[#FF5A5F] group-hover:text-white'
                          )}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};
