import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Flame,
  Layers,
  Quote,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { getModuleWeekGroup } from '@/lib/utils';
import { getDailyFounderQuote } from '@/data/founderQuotes';
import type { WeekRange } from '@/types';

const WEEK_BLOCKS: Array<{
  week: WeekRange;
  phaseLabel: string;
  rangeLabel: string;
  summary: string;
}> = [
    {
      week: 'Weeks 1 - 4',
      phaseLabel: 'Month 1 · Foundation & Business Creation',
      rangeLabel: 'Modules 01 – 08',
      summary: 'Mindset, fundamentals, discovery, innovation, market, customers, models & lean design',
    },
    {
      week: 'Weeks 5 - 8',
      phaseLabel: 'Month 2 · Product, Strategy, Growth & Operations',
      rangeLabel: 'Modules 09 – 16',
      summary: 'Product, competitive & strategic management, marketing, sales, finance & operations',
    },
    {
      week: 'Weeks 9 - 12',
      phaseLabel: 'Month 3 · Management, Technology & Scaling',
      rangeLabel: 'Modules 17 – 24',
      summary: 'Business law, leadership, communication, digital, analytics, risk, expansion & ESG',
    },
  ];

const WEEK_PROGRESS_CARDS: Array<{
  id: string;
  label: string;
  phaseTag: string;
  moduleRange: string;
  minOrder: number;
  maxOrder: number;
  weekFilter: WeekRange;
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
    {
      id: 'w1-4',
      label: 'Month 1 · Weeks 1–4',
      phaseTag: 'Foundation & Business Creation',
      moduleRange: 'Modules 01–08',
      minOrder: 1,
      maxOrder: 8,
      weekFilter: 'Weeks 1 - 4',
      gradient: 'from-[#FF5A5F] to-[#E0484D]',
      icon: BookOpen,
    },
    {
      id: 'w5-8',
      label: 'Month 2 · Weeks 5–8',
      phaseTag: 'Product, Strategy, Growth & Ops',
      moduleRange: 'Modules 09–16',
      minOrder: 9,
      maxOrder: 16,
      weekFilter: 'Weeks 5 - 8',
      gradient: 'from-[#3B4C66] to-[#526582]',
      icon: Layers,
    },
    {
      id: 'w9-12',
      label: 'Month 3 · Weeks 9–12',
      phaseTag: 'Management, Tech & Scaling',
      moduleRange: 'Modules 17–24',
      minOrder: 17,
      maxOrder: 24,
      weekFilter: 'Weeks 9 - 12',
      gradient: 'from-[#10B981] to-[#059669]',
      icon: TrendingUp,
    },
  ];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const {
    modules,
    progress,
    moduleProgress,
    overallProgress,
    loading,
    error,
    refreshCurriculum,
  } = useCurriculum();

  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const displayName = (profile?.displayName ?? 'Founder').trim() || 'Founder';

  const clockParts = useMemo(() => {
    const hours24 = now.getHours();
    const ampm = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 || 12;
    const hh = String(hours12).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const fullDate = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    return { hh, mm, ss, ampm, fullDate };
  }, [now]);

  const streakData = useMemo(() => {
    const toDateKey = (date: Date) => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };

    const activeDates = new Set<string>();
    for (const item of progress) {
      if (item.completedAt) {
        const dt = new Date(item.completedAt);
        if (!Number.isNaN(dt.getTime())) activeDates.add(toDateKey(dt));
      }
      if (item.lastOpenedAt) {
        const dt = new Date(item.lastOpenedAt);
        if (!Number.isNaN(dt.getTime())) activeDates.add(toDateKey(dt));
      }
    }

    const today = new Date();
    const todayKey = toDateKey(today);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const yesterdayKey = toDateKey(yesterday);

    let currentStreak = 0;
    if (activeDates.has(todayKey) || activeDates.has(yesterdayKey)) {
      const cursor = new Date(activeDates.has(todayKey) ? today : yesterday);
      while (activeDates.has(toDateKey(cursor))) {
        currentStreak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
    }

    const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const last7Days = Array.from({ length: 7 }, (_, idx) => {
      const dt = new Date(today);
      dt.setDate(today.getDate() - (6 - idx));
      const key = toDateKey(dt);
      return {
        key,
        label: dayLabels[dt.getDay()],
        active: activeDates.has(key),
        isToday: key === todayKey,
      };
    });

    return {
      currentStreak,
      studiedToday: activeDates.has(todayKey),
      last7Days,
    };
  }, [progress]);

  const publishedModules = useMemo(
    () => modules.filter((m) => m.status === 'published').sort((a, b) => a.order - b.order),
    [modules]
  );

  const weekCardStats = useMemo(() => {
    return WEEK_PROGRESS_CARDS.map((card) => {
      const slice = publishedModules.filter(
        (m) => m.order >= card.minOrder && m.order <= card.maxOrder
      );
      let totalLessons = 0;
      let completedLessons = 0;
      let completedModules = 0;

      for (const mod of slice) {
        const mp = moduleProgress[mod.moduleId];
        if (mp) {
          totalLessons += mp.totalLessons;
          completedLessons += mp.completedLessons;
          if (mp.status === 'Completed') completedModules += 1;
        }
      }

      const percentage =
        slice.length > 0 ? Math.round((completedModules / slice.length) * 100) : 0;

      return {
        ...card,
        moduleCount: slice.length,
        completedModules,
        completedLessons,
        totalLessons,
        percentage,
      };
    });
  }, [publishedModules, moduleProgress]);

  // Circular progress ring math
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (overallProgress.percentage / 100) * ringCircumference;
  const dailyQuote = getDailyFounderQuote(now);

  return (
    <AppShell title="Home">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
        {/* Welcome Header + Quote + Live Digital Clock */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F1E3E] tracking-tight">
              Welcome back, {displayName}
            </h1>
            <div className="flex items-start gap-2 text-slate-500">
              <Quote className="h-4 w-4 shrink-0 text-slate-400 mt-0.5 rotate-180" />
              <div>
                <p className="text-xs sm:text-sm italic text-slate-600 leading-relaxed">
                  {dailyQuote.text}
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  — {dailyQuote.author} · {dailyQuote.company}
                </p>
              </div>
            </div>
          </div>

          <div className="shrink-0 md:text-right">
            <div className="inline-flex items-baseline font-display tracking-tight">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0F1E3E]">
                {clockParts.hh}:{clockParts.mm}
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-[#FF5A5F] ml-0.5">
                :{clockParts.ss}
              </span>
              <span className="text-xs font-bold text-slate-400 ml-1.5 uppercase">
                {clockParts.ampm}
              </span>
            </div>
            <div className="mt-0.5 flex items-center md:justify-end gap-1.5 text-xs font-medium text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              <span>{clockParts.fullDate}</span>
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingSkeleton count={3} />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void refreshCurriculum()} />
        ) : (
          <>
            {/* 3 Week-Wise Course Progress Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {weekCardStats.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() =>
                      navigate(`/learn?week=${encodeURIComponent(card.weekFilter)}`)
                    }
                    className={`group rounded-2xl bg-gradient-to-br ${card.gradient} p-4 text-left text-white shadow-sm hover:shadow-md transition-all cursor-pointer`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs">
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                        {card.percentage}%
                      </span>
                    </div>
                    <p className="mt-3 font-display text-sm font-bold leading-snug">
                      {card.label}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-white/95 truncate">
                      {card.phaseTag}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-white/80">
                      {card.moduleRange} · {card.completedModules}/{card.moduleCount} done
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Circular Total Progress + Fire Streak */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                    <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                      <defs>
                        <linearGradient id="totalProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#6EE7B7" />
                          <stop offset="45%" stopColor="#38BDF8" />
                          <stop offset="100%" stopColor="#0C1D4A" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="48"
                        cy="48"
                        r={ringRadius}
                        fill="none"
                        stroke="#E6EEF8"
                        strokeWidth="8"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r={ringRadius}
                        fill="none"
                        stroke="url(#totalProgressGrad)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display text-lg font-extrabold text-[#0F1E3E] leading-none">
                        {overallProgress.percentage}%
                      </span>
                      <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Total
                      </span>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                      <Target className="h-3.5 w-3.5" />
                      Total Progress
                    </div>
                    <h2 className="mt-1 font-display text-base font-extrabold text-[#0F1E3E]">
                      {overallProgress.completedModules} of {overallProgress.totalModules} Modules
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {overallProgress.completedModules} of {overallProgress.totalModules} modules completed
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F] border border-[#FFD6D8]">
                      <Flame className="h-5 w-5 fill-[#FF5A5F]/20" />
                    </div>
                    <div>
                      <h2 className="font-display text-sm font-bold text-[#0F1E3E]">
                        Learning Streak
                      </h2>
                      <p className="text-xs text-slate-500">
                        {streakData.studiedToday
                          ? 'Active today — keep it going'
                          : 'Open a module to light today'}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1F1] border border-[#FFD6D8] px-2.5 py-1 font-display text-sm font-extrabold text-[#FF5A5F]">
                    {streakData.currentStreak}d
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-1.5">
                  {streakData.last7Days.map((day) => (
                    <div key={day.key} className="flex flex-col items-center gap-1 flex-1">
                      <div
                        className={
                          day.active
                            ? 'flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5A5F] text-white shadow-2xs'
                            : day.isToday
                              ? 'flex h-7 w-7 items-center justify-center rounded-full border-2 border-dashed border-[#FF5A5F]/50 bg-[#FFF1F1] text-[#FF5A5F]'
                              : 'flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-400'
                        }
                      >
                        <Flame className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={
                          day.isToday
                            ? 'text-[10px] font-bold text-[#FF5A5F]'
                            : 'text-[10px] font-semibold text-slate-400'
                        }
                      >
                        {day.label}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* 12-Week Course Overview Card */}
            <Card className="bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white border-none shadow-md">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F]">
                3-Month (12-Week) Completion Strategy · 2 Modules / Week
              </span>
              <h2 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold leading-snug">
                Course Overview, 24 Modules & Business Blueprint
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Designed for Students, Working Professionals, and Entrepreneurs.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => navigate('/learn/overview')}
                  className="bg-[#FF5A5F] text-white hover:bg-[#E0484D] shadow-none"
                >
                  Course Overview
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => navigate('/learn')}
                  className="bg-white/10 text-white hover:bg-white/20 border border-white/15 shadow-none"
                >
                  Open 24 Modules
                </Button>
              </div>
            </Card>

            {/* 12-Week Roadmap Blocks */}
            <section className="space-y-2.5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                12-Week Syllabus
              </h2>
              <div className="space-y-2.5">
                {WEEK_BLOCKS.map(({ week, phaseLabel, rangeLabel, summary }) => {
                  const count = publishedModules.filter(
                    (m) => getModuleWeekGroup(m) === week
                  ).length;

                  return (
                    <button
                      key={week}
                      type="button"
                      onClick={() => navigate(`/learn?week=${encodeURIComponent(week)}`)}
                      className="w-full rounded-2xl border border-[#E5E7EB] bg-white p-4 text-left hover:border-[#FF5A5F]/50 transition-all flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-extrabold text-[#111827]">
                              {week}
                            </span>
                            <span className="rounded-full bg-[#FFF1F1] px-2 py-0.5 text-[11px] font-bold text-[#FF5A5F]">
                              {rangeLabel} ({count})
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-[#1E293B]">
                            {phaseLabel}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">{summary}</p>
                        </div>
                      </div>
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F1] text-[#FF5A5F]">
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
