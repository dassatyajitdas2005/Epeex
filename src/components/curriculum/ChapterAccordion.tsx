import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Badge, Card, ProgressBar } from '@/components/ui/Primitives';
import type { Chapter, ChapterProgressSummary, Lesson } from '@/types';
import { LessonCard } from './LessonCard';

interface ChapterAccordionProps {
  chapter: Chapter;
  lessons: Lesson[];
  chapterSummary?: ChapterProgressSummary;
  completedLessonIds: Set<string>;
  canAccessLesson: (lesson: Lesson) => boolean;
  defaultExpanded?: boolean;
}

export const ChapterAccordion: React.FC<ChapterAccordionProps> = ({
  chapter,
  lessons,
  chapterSummary,
  completedLessonIds,
  canAccessLesson,
  defaultExpanded = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const pct = chapterSummary?.percentage ?? 0;

  return (
    <Card className="overflow-hidden">
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-start gap-3 text-left flex-1 cursor-pointer"
            aria-expanded={expanded}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 font-display text-xs font-extrabold mt-0.5">
              {String(chapter.order).padStart(2, '0')}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {chapter.title}
                </h3>
                <Badge variant={pct === 100 ? 'green' : 'neutral'}>
                  {chapterSummary?.completedLessons ?? 0}/{lessons.length} done
                </Badge>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed">
                {chapter.description}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              to={`/learn/chapter/${chapter.chapterId}`}
              className="hidden sm:inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-purple-700 hover:bg-purple-50"
              title="Open chapter view"
            >
              <FolderOpen className="h-3.5 w-3.5" />
              Open
            </Link>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              aria-label={expanded ? 'Collapse chapter' : 'Expand chapter'}
            >
              <ChevronDown
                className={cn(
                  'h-4.5 w-4.5 transition-transform duration-150',
                  expanded && 'rotate-180'
                )}
              />
            </button>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-3">
          <ProgressBar
            value={pct}
            colorClass={pct === 100 ? 'bg-emerald-600' : 'bg-purple-600'}
            heightClass="h-1.5"
          />
          <span className="text-xs font-semibold text-slate-600 w-9 text-right">{pct}%</span>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/50 p-3 sm:p-4 space-y-2.5">
          {lessons.length === 0 ? (
            <p className="py-3 text-center text-xs text-slate-500">
              No published lessons in this chapter yet.
            </p>
          ) : (
            lessons.map((lesson) => (
              <LessonCard
                key={lesson.lessonId}
                lesson={lesson}
                completed={completedLessonIds.has(lesson.lessonId)}
                locked={!canAccessLesson(lesson)}
              />
            ))
          )}
          <div className="pt-1 sm:hidden">
            <Link
              to={`/learn/chapter/${chapter.chapterId}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700"
            >
              View full chapter page
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </Card>
  );
};
