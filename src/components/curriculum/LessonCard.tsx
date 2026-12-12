import React from 'react';
import { CheckCircle2, ChevronRight, Clock, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Primitives';
import type { Lesson } from '@/types';

interface LessonCardProps {
  lesson: Lesson;
  completed?: boolean;
  locked?: boolean;
}

export const LessonCard: React.FC<LessonCardProps> = ({
  lesson,
  completed = false,
  locked = false,
}) => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(`/learn/lesson/${lesson.lessonId}`)}
      className={cn(
        'w-full text-left rounded-xl border bg-white p-3.5 sm:p-4 transition-all hover:border-purple-300 hover:shadow-xs flex items-center justify-between gap-3 cursor-pointer',
        completed ? 'border-emerald-200/80 bg-emerald-50/20' : 'border-slate-200/80'
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={cn(
            'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
            completed
              ? 'bg-emerald-100 text-emerald-700'
              : locked
                ? 'bg-amber-100 text-amber-700'
                : 'bg-purple-50 text-purple-700'
          )}
        >
          {completed ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : locked ? (
            <Lock className="h-3.5 w-3.5" />
          ) : (
            lesson.order
          )}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <h4 className="font-display text-sm font-bold text-slate-900 leading-snug">
              {lesson.title}
            </h4>
            {locked && <Badge variant="amber">Pro</Badge>}
            {completed && <Badge variant="green">Completed</Badge>}
          </div>
          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {lesson.description}
          </p>
          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
            <Clock className="h-3 w-3" />
            {lesson.readingTime} min read
          </span>
        </div>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
    </button>
  );
};
