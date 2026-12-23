import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, Crown, Lock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { BookmarkButton } from '@/components/lesson/BookmarkButton';
import { CompletionButton } from '@/components/lesson/CompletionButton';
import { LessonReader } from '@/components/lesson/LessonReader';
import { PracticeQuiz } from '@/components/lesson/PracticeQuiz';
import { ReadingProgress } from '@/components/lesson/ReadingProgress';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';

export const LessonReaderPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { firebaseUser, effectiveRole } = useAuth();
  const {
    modules,
    chapters,
    lessons,
    settings,
    completedLessonIds,
    bookmarkedLessonIds,
    canAccessLesson,
    markLessonOpened,
    toggleLessonCompletion,
    toggleBookmark,
    loading,
  } = useCurriculum();

  const [savingCompletion, setSavingCompletion] = useState(false);

  const orderedPublishedLessons = useMemo(() => {
    const published = lessons.filter((l) => l.status === 'published');
    return [...published].sort((a, b) => {
      const modA = modules.find((m) => m.moduleId === a.moduleId)?.order ?? 99;
      const modB = modules.find((m) => m.moduleId === b.moduleId)?.order ?? 99;
      if (modA !== modB) return modA - modB;
      const chapA = chapters.find((c) => c.chapterId === a.chapterId)?.order ?? 99;
      const chapB = chapters.find((c) => c.chapterId === b.chapterId)?.order ?? 99;
      if (chapA !== chapB) return chapA - chapB;
      return a.order - b.order;
    });
  }, [lessons, modules, chapters]);

  const currentIndex = orderedPublishedLessons.findIndex((l) => l.lessonId === lessonId);
  const lesson = currentIndex >= 0 ? orderedPublishedLessons[currentIndex] : undefined;
  const prevLesson = currentIndex > 0 ? orderedPublishedLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < orderedPublishedLessons.length - 1
      ? orderedPublishedLessons[currentIndex + 1]
      : null;

  const module = lesson
    ? modules.find((m) => m.moduleId === lesson.moduleId)
    : undefined;

  const hasAccess = lesson ? canAccessLesson(lesson) : false;

  useEffect(() => {
    if (lesson && hasAccess) {
      void markLessonOpened(lesson);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.lessonId, hasAccess]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] p-6 max-w-3xl mx-auto">
        <LoadingSkeleton count={4} />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] p-6 max-w-3xl mx-auto">
        <EmptyState
          title="Topic not found"
          description="This lesson could not be found or is not published yet."
          actionLabel="Back to Learn"
          onAction={() => navigate('/learn')}
        />
      </div>
    );
  }

  const isCompleted = completedLessonIds.has(lesson.lessonId);
  const isBookmarked = bookmarkedLessonIds.has(lesson.lessonId);

  const handleToggleCompletion = async () => {
    setSavingCompletion(true);
    try {
      await toggleLessonCompletion(lesson);
    } finally {
      setSavingCompletion(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111827] pb-10">
      <ReadingProgress />

      {/* Slate Topic Header */}
      <header className="relative overflow-hidden bg-gradient-to-r from-[#1E293B] to-[#334155] text-white sticky top-0 z-30 shadow-md">
        <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/5" />
        <div className="relative mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/learn')}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              aria-label="Back to modules"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F] truncate">
                {module ? `Module ${module.order}` : 'Module'}
                {lesson.readingTime > 0 ? ` · ${lesson.readingTime} min read` : ''}
              </p>
              <h1 className="font-display text-base sm:text-xl font-extrabold leading-tight truncate">
                {lesson.title}
              </h1>
            </div>
          </div>

          <BookmarkButton
            bookmarked={isBookmarked}
            darkSurface
            onToggle={() => void toggleBookmark(lesson.lessonId)}
          />
        </div>
      </header>

      {/* Main Centered Reading Column */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 pt-5 space-y-5">
        {!hasAccess ? (
          <Card className="p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1F1] text-[#FF5A5F] border border-[#FFD6D8]">
              <Lock className="h-6 w-6" />
            </div>
            {effectiveRole === 'visitor' &&
            module &&
            module.order <= settings.accessRules.freeModuleLimit ? (
              <>
                <h2 className="mt-4 font-display text-xl font-extrabold text-[#0F1E3E]">
                  Sign In to Read Free Module {module.order}
                </h2>
                <p className="mt-2 max-w-md mx-auto text-sm text-slate-600 leading-relaxed">
                  Modules 01 &amp; 02 are free after login. Sign in or create an account to start
                  learning and save your progress.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Button
                    onClick={() =>
                      navigate(`/auth?redirect=${encodeURIComponent(window.location.pathname)}`)
                    }
                  >
                    Sign In / Create Account
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/learn')}>
                    Back to 24 Modules
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h2 className="mt-4 font-display text-xl font-extrabold text-[#0F1E3E]">
                  Pro Module Locked
                </h2>
                <p className="mt-2 max-w-md mx-auto text-sm text-slate-600 leading-relaxed">
                  Modules 01 &amp; 02 are free after login. Upgrade to Epeex Pro (₹
                  {settings.pricing.monthlyPriceInr} for 4 months) to unlock Modules 03–24 and the
                  Business Blueprint.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Button onClick={() => navigate('/pro')}>
                    <Crown className="h-4 w-4" />
                    Upgrade to Pro · ₹{settings.pricing.monthlyPriceInr}
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/learn')}>
                    Back to 24 Modules
                  </Button>
                </div>
              </>
            )}
          </Card>
        ) : lesson.contentBlocks.length === 0 ? (
          <EmptyState
            title="Module Content Coming Soon"
            description="Content for this module will be added soon."
            actionLabel="Back to 24 Modules"
            onAction={() => navigate('/learn')}
          />
        ) : (
          <>
            <LessonReader
              blocks={lesson.contentBlocks}
              summary={lesson.summary}
              references={lesson.references}
              studyMode={
                lesson.lessonId.endsWith('-07') ||
                lesson.title.toLowerCase().includes('revision')
              }
            />

            {/* Completion Bar right after Summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-1">
              <CompletionButton
                completed={isCompleted}
                loading={savingCompletion}
                onToggle={() => void handleToggleCompletion()}
              />
            </div>

            {/* Interactive Practice Quiz at the end of every lesson */}
            {lesson.quiz && lesson.quiz.length > 0 && (
              <PracticeQuiz
                lessonId={lesson.lessonId}
                userId={firebaseUser?.uid}
                questions={lesson.quiz}
              />
            )}
          </>
        )}

        {/* Simple Previous / Next Topic Navigation */}
        <footer className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => navigate(`/learn/lesson/${prevLesson.lessonId}`)}
              className="rounded-2xl border border-[#FF5A5F]/35 bg-white p-4 text-left hover:border-[#FF5A5F] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Module
              </span>
              <p className="mt-1 font-display text-sm font-bold text-[#0F1E3E] line-clamp-1">
                {prevLesson.title}
              </p>
            </button>
          ) : lesson.contentBlocks.length === 0 ? (
          <EmptyState
            title="Module Content Coming Soon"
            description="Content for this module will be added soon."
            actionLabel="Back to 24 Modules"
            onAction={() => navigate('/learn')}
          />
        ) : (
            <div className="hidden sm:block" />
          )}

          {nextLesson && (
            <button
              type="button"
              onClick={() => navigate(`/learn/lesson/${nextLesson.lessonId}`)}
              className="rounded-2xl border border-[#FF5A5F]/35 bg-white p-4 text-left sm:text-right hover:border-[#FF5A5F] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F] sm:justify-end">
                Next Module
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="mt-1 font-display text-sm font-bold text-[#0F1E3E] line-clamp-1">
                {nextLesson.title}
              </p>
            </button>
          )}
        </footer>
      </main>
    </div>
  );
};
