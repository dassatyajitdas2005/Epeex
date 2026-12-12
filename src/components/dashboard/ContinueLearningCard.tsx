import React from 'react';
import { ArrowRight, BookOpenCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card, ProgressBar } from '@/components/ui/Primitives';
import type { Chapter, Lesson, Module, ModuleProgressSummary } from '@/types';

interface ContinueLearningCardProps {
  lesson: Lesson | null;
  module?: Module;
  chapter?: Chapter;
  moduleSummary?: ModuleProgressSummary;
}

export const ContinueLearningCard: React.FC<ContinueLearningCardProps> = ({
  lesson,
  module,
  chapter,
  moduleSummary,
}) => {
  const navigate = useNavigate();

  if (!lesson || !module) {
    return (
      <Card className="p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Continue Learning
          </p>
          <p className="mt-1 font-display text-base font-bold text-slate-900">
            Start your entrepreneurship roadmap
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Begin with Module 01: Entrepreneurial Mindset.
          </p>
        </div>
        <Button size="sm" onClick={() => navigate('/learn')}>
          Explore
        </Button>
      </Card>
    );
  }

  const pct = moduleSummary?.percentage ?? 0;

  return (
    <Card className="p-5 border-slate-200/90">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
            <BookOpenCheck className="h-4.5 w-4.5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Continue Learning
            </p>
            <p className="text-xs font-semibold text-slate-700">
              Module {String(module.order).padStart(2, '0')} · {module.title}
            </p>
          </div>
        </div>
        <Badge variant="orange">{pct}%</Badge>
      </div>

      <div className="mt-3.5">
        {chapter && (
          <p className="text-xs font-medium text-slate-500">{chapter.title}</p>
        )}
        <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
          {lesson.title}
        </h3>
      </div>

      <div className="mt-3.5 space-y-2">
        <ProgressBar value={pct} colorClass="bg-orange-500" heightClass="h-1.5" />
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-slate-500">
            {moduleSummary?.completedLessons ?? 0} of {moduleSummary?.totalLessons ?? 0} lessons completed
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate(`/learn/lesson/${lesson.lessonId}`)}
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
