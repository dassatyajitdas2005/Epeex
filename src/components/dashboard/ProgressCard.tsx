import React from 'react';
import { Award, CheckCircle2, Layers } from 'lucide-react';
import { Card, ProgressBar } from '@/components/ui/Primitives';

interface ProgressCardProps {
  completedLessons: number;
  totalLessons: number;
  completedModules: number;
  totalModules: number;
  percentage: number;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  completedLessons,
  totalLessons,
  completedModules,
  totalModules,
  percentage,
}) => {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Overall Progress
          </p>
          <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
            {percentage}% Complete
          </h3>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Award className="h-5 w-5" />
        </div>
      </div>

      <ProgressBar
        value={percentage}
        colorClass="bg-emerald-600"
        heightClass="h-2.5"
        className="mt-3.5"
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span className="text-xs font-medium">Lessons</span>
          </div>
          <p className="mt-1 font-display text-base font-bold text-slate-900">
            {completedLessons}{' '}
            <span className="text-xs font-medium text-slate-400">/ {totalLessons}</span>
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Layers className="h-3.5 w-3.5 text-purple-600" />
            <span className="text-xs font-medium">Modules</span>
          </div>
          <p className="mt-1 font-display text-base font-bold text-slate-900">
            {completedModules}{' '}
            <span className="text-xs font-medium text-slate-400">/ {totalModules}</span>
          </p>
        </div>
      </div>
    </Card>
  );
};
