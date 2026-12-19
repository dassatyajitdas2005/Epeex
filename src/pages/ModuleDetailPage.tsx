import React, { useMemo } from 'react';
import { BookOpen, Check, ChevronLeft, ChevronRight, Crown, Lock } from 'lucide-react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { cn, getModuleWeekGroup } from '@/lib/utils';

export const ModuleDetailPage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const { effectiveRole } = useAuth();
  const {
    modules,
    chapters,
    lessons,
    settings,
    completedLessonIds,
    canAccessLesson,
    loading,
  } = useCurriculum();

  const currentModule = useMemo(
    () => modules.find((m) => m.moduleId === moduleId),
    [modules, moduleId]
  );

  const moduleLessons = useMemo(() => {
    const modChaps = chapters.filter((c) => c.moduleId === moduleId);
    return lessons
      .filter((l) => l.moduleId === moduleId && l.status === 'published')
      .sort((a, b) => {
        const cA = modChaps.find((c) => c.chapterId === a.chapterId)?.order ?? 99;
        const cB = modChaps.find((c) => c.chapterId === b.chapterId)?.order ?? 99;
        if (cA !== cB) return cA - cB;
        return a.order - b.order;
      });
  }, [chapters, lessons, moduleId]);

  if (loading) {
    return (
      <AppShell title="Module" hideHeader>
        <div className="max-w-3xl mx-auto p-6">
          <LoadingSkeleton count={3} />
        </div>
      </AppShell>
    );
  }

  if (!currentModule) {
    return (
      <AppShell title="Module Not Found">
        <div className="max-w-3xl mx-auto p-6">
          <EmptyState
            title="Module not found"
            description="This module may have been moved or is unavailable."
            actionLabel="Back to Learn"
            onAction={() => navigate('/learn')}
          />
        </div>
      </AppShell>
    );
  }

  if (moduleLessons.length === 1 && moduleLessons[0].contentBlocks.length > 0) {
    return <Navigate to={`/learn/lesson/${moduleLessons[0].lessonId}`} replace />;
  }

  const weekLabel = getModuleWeekGroup(currentModule);
  const isProLocked =
    effectiveRole !== 'pro' &&
    effectiveRole !== 'admin' &&
    currentModule.accessTier === 'pro' &&
    currentModule.order > settings.accessRules.freeModuleLimit;

  return (
    <AppShell title={`Module ${currentModule.order}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4">
        {/* Charcoal Module Header Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white shadow-md flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => navigate('/learn')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
            aria-label="Back to Learn"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F]">
              Module {currentModule.order} · {weekLabel}
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
              {currentModule.title}
            </h1>
          </div>
        </div>
        <Card className="p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
              Module {currentModule.order} Overview
            </p>
            <Badge variant="blue">{weekLabel}</Badge>
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {currentModule.phase ? `${currentModule.phase} · ` : ''}
            {`This is Module ${currentModule.order} of the 12-week Entrepreneurship Course.`}
          </p>

          {isProLocked && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-900">
                <Crown className="h-4 w-4 text-amber-700 shrink-0" />
                <span>
                  Unlock all 24 modules with Epeex Pro (₹{settings.pricing.monthlyPriceInr}/mo).
                </span>
              </div>
              <Button size="sm" onClick={() => navigate('/pro')} className="shrink-0">
                Upgrade
              </Button>
            </div>
          )}
        </Card>

        {moduleLessons.length === 0 || moduleLessons.every((l) => l.contentBlocks.length === 0) ? (
          <EmptyState
            icon={<BookOpen className="h-6 w-6" />}
            title="Module Content Coming Soon"
            description={`Module ${currentModule.order} (${currentModule.title}) is ready in the 12-week syllabus. Content will be added next.`}
            actionLabel="Back to 24 Modules"
            onAction={() => navigate('/learn')}
          />
        ) : (
          <div className="space-y-3">
            {moduleLessons.map((lesson, index) => {
              const isCompleted = completedLessonIds.has(lesson.lessonId);
              const locked = !canAccessLesson(lesson);

              return (
                <button
                  key={lesson.lessonId}
                  type="button"
                  onClick={() => navigate(`/learn/lesson/${lesson.lessonId}`)}
                  className={cn(
                    'w-full text-left rounded-2xl border p-4 transition-all flex items-center justify-between gap-3 cursor-pointer shadow-[0_2px_8px_-2px_rgba(15,30,62,0.04)]',
                    isCompleted
                      ? 'bg-[#F0FDF4] border-emerald-200 hover:border-emerald-300'
                      : 'bg-white border-[#E5E7EB] hover:border-[#FF5A5F]/50'
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold',
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-[#FFF1F1] text-[#FF5A5F]'
                      )}
                    >
                      {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-[15px] font-bold text-[#111827] leading-snug">
                          {lesson.title}
                        </h2>
                        {locked && (
                          <Badge variant="amber" className="py-0 px-2 text-[10px]">
                            <Lock className="h-2.5 w-2.5" />
                            Pro
                          </Badge>
                        )}
                      </div>
                      {lesson.readingTime > 0 && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          {lesson.readingTime} min read
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#FFF1F1] text-[#FF5A5F]'
                    )}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
};
