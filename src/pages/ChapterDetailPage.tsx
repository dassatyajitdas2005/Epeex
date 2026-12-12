import React, { useMemo } from 'react';
import { Check, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { Badge, Card } from '@/components/ui/Primitives';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { cn } from '@/lib/utils';

export const ChapterDetailPage: React.FC = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();
  const {
    modules,
    chapters,
    lessons,
    completedLessonIds,
    canAccessLesson,
    loading,
  } = useCurriculum();

  const chapter = useMemo(
    () => chapters.find((c) => c.chapterId === chapterId),
    [chapters, chapterId]
  );

  const module = useMemo(
    () => (chapter ? modules.find((m) => m.moduleId === chapter.moduleId) : undefined),
    [modules, chapter]
  );

  const chapterLessons = useMemo(
    () =>
      lessons
        .filter((l) => l.chapterId === chapterId && l.status === 'published')
        .sort((a, b) => a.order - b.order),
    [lessons, chapterId]
  );

  if (loading) {
    return (
      <AppShell title="Chapter" hideHeader>
        <div className="max-w-3xl mx-auto p-6">
          <LoadingSkeleton count={3} />
        </div>
      </AppShell>
    );
  }

  if (!chapter) {
    return (
      <AppShell title="Chapter Not Found">
        <div className="max-w-3xl mx-auto p-6">
          <EmptyState
            title="Section not found"
            description="We could not locate this section."
            actionLabel="Back to Learn"
            onAction={() => navigate('/learn')}
          />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={chapter.title} hideHeader>
      <div className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-6 flex items-center gap-3.5">
          <button
            type="button"
            onClick={() =>
              module ? navigate(`/learn/module/${module.moduleId}`) : navigate('/learn')
            }
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
              {module ? `Chapter ${module.order}` : 'Section'}
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
              {chapter.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4">
        <Card className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D6CE0]">
            Overview
          </p>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {chapter.description} ({chapterLessons.length}{' '}
            {chapterLessons.length === 1 ? 'topic' : 'topics'})
          </p>
        </Card>

        <div className="space-y-3">
          {chapterLessons.map((topic, index) => {
            const isCompleted = completedLessonIds.has(topic.lessonId);
            const locked = !canAccessLesson(topic);
            return (
              <button
                key={topic.lessonId}
                type="button"
                onClick={() => navigate(`/learn/lesson/${topic.lessonId}`)}
                className={cn(
                  'w-full text-left rounded-2xl border p-4 transition-all flex items-center justify-between gap-3 cursor-pointer',
                  isCompleted
                    ? 'bg-[#F0FDF4] border-emerald-200'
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
                      <h2 className="font-display text-[15px] font-bold text-[#0F1E3E]">
                        {topic.title}
                      </h2>
                      {locked && (
                        <Badge variant="amber" className="py-0 px-2 text-[10px]">
                          <Lock className="h-2.5 w-2.5" /> Pro
                        </Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                      {topic.readingTime} min read · {topic.description}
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
      </div>
    </AppShell>
  );
};
