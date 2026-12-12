import React, { useMemo } from 'react';
import { BookOpen, Check, ChevronLeft, ChevronRight, Crown, Lock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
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

  const weekLabel = getModuleWeekGroup(currentModule);
  const isProLocked =
    effectiveRole !== 'pro' &&
    effectiveRole !== 'admin' &&
    currentModule.accessTier === 'pro' &&
    currentModule.order > settings.accessRules.freeModuleLimit;

  return (
    <AppShell title={`Module ${currentModule.order}`} hideHeader>
      {/* Navy Module Header */}
      <div className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-6 flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => navigate('/learn')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
            aria-label="Back to Learn"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
              Module {currentModule.order} · {weekLabel}
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
              {currentModule.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4">
        <Card className="p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D6CE0]">
              Module {currentModule.order} Overview
            </p>
            <Badge variant="blue">{weekLabel}</Badge>
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {moduleLessons.length > 0
              ? `This module contains ${moduleLessons.length} ${moduleLessons.length === 1 ? 'lesson' : 'lessons'}. Complete each lesson in order.`
              : `This is Module ${currentModule.order} of the 12-week Entrepreneurship Course. Lessons for "${currentModule.title}" will be added here next.`}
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

        {moduleLessons.length === 0 ? (
          <EmptyState
            icon={<BookOpen className="h-6 w-6" />}
            title="Lessons Coming Soon"
            description={`Module ${currentModule.order} (${currentModule.title}) is ready in the 12-week syllabus. Lesson content will be added next.`}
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
                      : 'bg-white border-[#DCE6F2] hover:border-[#9CC2F6]'
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold',
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-[#EEF5FF] text-[#1D6CE0]'
                      )}
                    >
                      {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-[15px] font-bold text-[#0F1E3E] leading-snug">
                          {lesson.title}
                        </h2>
                        {locked && (
                          <Badge variant="amber" className="py-0 px-2 text-[10px]">
                            <Lock className="h-2.5 w-2.5" />
                            Pro
                          </Badge>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                        {lesson.readingTime} min read · {lesson.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#EEF5FF] text-[#1D6CE0]'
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
