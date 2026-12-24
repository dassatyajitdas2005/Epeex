import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Layers,
  Quote,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { WeeklyStudyGraph } from '@/components/home/WeeklyStudyGraph';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { getDailyFounderQuote } from '@/data/founderQuotes';
import { getWeeklyStudyStats } from '@/lib/studyTime';
import type { WeekRange } from '@/types';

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
  const { profile, firebaseUser } = useAuth();
  const {
    modules,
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

  const [weeklyStudyStats, setWeeklyStudyStats] = useState(() =>
    getWeeklyStudyStats(firebaseUser?.uid)
  );

  useEffect(() => {
    const sync = () => setWeeklyStudyStats(getWeeklyStudyStats(firebaseUser?.uid));
    sync();
    window.addEventListener('epeex:study-time-updated', sync);
    return () => window.removeEventListener('epeex:study-time-updated', sync);
  }, [firebaseUser?.uid]);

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
                <WeeklyStudyGraph stats={weeklyStudyStats} />
              </Card>
            </div>

            {/* 12-Week Course Overview Card */}
            <Card className="bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white border-none shadow-md">
              <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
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
              </div>
            </Card>
          </>
        )}
      </div>
    </AppShell>
  );
};
