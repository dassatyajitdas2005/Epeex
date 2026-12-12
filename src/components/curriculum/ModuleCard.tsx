import React from 'react';
import { BookOpen, ChevronRight, Clock, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ACCENT_STYLES, cn } from '@/lib/utils';
import { Badge, Card, ProgressBar } from '@/components/ui/Primitives';
import type { Module, ModuleProgressSummary } from '@/types';

interface ModuleCardProps {
  module: Module;
  chapterCount: number;
  lessonCount: number;
  summary?: ModuleProgressSummary;
  locked?: boolean;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  chapterCount,
  lessonCount,
  summary,
  locked = false,
}) => {
  const navigate = useNavigate();
  const accent = ACCENT_STYLES[module.accentColor] ?? ACCENT_STYLES.purple;
  const pct = summary?.percentage ?? 0;
  const status = summary?.status ?? 'Not Started';

  const statusBadgeVariant =
    status === 'Completed' ? 'green' : status === 'In Progress' ? 'purple' : 'neutral';

  return (
    <Card
      onClick={() => navigate(`/learn/module/${module.moduleId}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/learn/module/${module.moduleId}`);
        }
      }}
      className={cn(
        'group p-5 transition-all duration-150 hover:shadow-md hover:border-purple-200 cursor-pointer flex flex-col justify-between',
        locked && 'bg-slate-50/60'
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold',
                accent.iconBg
              )}
            >
              {String(module.order).padStart(2, '0')}
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {module.level}
              </span>
              <div className="flex items-center gap-1.5">
                {locked ? (
                  <Badge variant="amber">
                    <Lock className="h-3 w-3" />
                    Pro
                  </Badge>
                ) : module.accessTier === 'free' ? (
                  <Badge variant="green">Free</Badge>
                ) : null}
                <Badge variant={statusBadgeVariant}>{status}</Badge>
              </div>
            </div>
          </div>

          <ChevronRight className="h-4.5 w-4.5 text-slate-400 group-hover:text-purple-700 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
        </div>

        <h3 className="mt-3.5 font-display text-base font-bold text-slate-900 group-hover:text-purple-800 transition-colors leading-snug">
          {module.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
          {module.description}
        </p>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5 text-slate-400" />
            {chapterCount} {chapterCount === 1 ? 'chapter' : 'chapters'} · {lessonCount}{' '}
            {lessonCount === 1 ? 'lesson' : 'lessons'}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {module.estimatedDuration}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <ProgressBar value={pct} colorClass={accent.progress} heightClass="h-1.5" />
          <span className="text-xs font-bold text-slate-700 w-9 text-right">{pct}%</span>
        </div>
      </div>
    </Card>
  );
};
