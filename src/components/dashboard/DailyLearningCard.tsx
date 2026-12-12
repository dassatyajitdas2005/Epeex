import React from 'react';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import type { Lesson, Module } from '@/types';

interface DailyLearningCardProps {
  lesson: Lesson | null;
  module?: Module;
}

export const DailyLearningCard: React.FC<DailyLearningCardProps> = ({ lesson, module }) => {
  const navigate = useNavigate();

  if (!lesson) return null;

  return (
    <Card className="relative overflow-hidden border-purple-200/80 bg-gradient-to-br from-purple-700 via-purple-700 to-indigo-800 p-5 sm:p-6 text-white shadow-md shadow-purple-700/15">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-xs">
          <Sparkles className="h-3 w-3" />
          Daily Recommendation
        </Badge>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-purple-100">
          <Clock className="h-3.5 w-3.5" />
          {lesson.readingTime} min read
        </span>
      </div>

      <div className="mt-4">
        {module && (
          <p className="text-xs font-semibold uppercase tracking-wider text-purple-200">
            Module {String(module.order).padStart(2, '0')} · {module.title}
          </p>
        )}
        <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-white leading-snug">
          {lesson.title}
        </h2>
        <p className="mt-1.5 text-sm text-purple-100/90 line-clamp-2 leading-relaxed">
          {lesson.description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <Button
          type="button"
          onClick={() => navigate(`/learn/lesson/${lesson.lessonId}`)}
          className="bg-white text-purple-800 hover:bg-purple-50 active:bg-purple-100 shadow-none"
          size="sm"
        >
          Read Today’s Lesson
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};
