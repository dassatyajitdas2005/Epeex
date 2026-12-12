import React from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Primitives';

interface CompletionButtonProps {
  completed: boolean;
  loading?: boolean;
  onToggle: () => void;
}

export const CompletionButton: React.FC<CompletionButtonProps> = ({
  completed,
  loading = false,
  onToggle,
}) => {
  if (completed) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs sm:text-sm font-bold text-emerald-700">
          <Check className="h-4 w-4" />
          Completed
        </span>
        <Button
          type="button"
          onClick={onToggle}
          disabled={loading}
          variant="outline"
          size="sm"
        >
          {loading ? 'Updating...' : 'Mark as Unread'}
        </Button>
      </div>
    );
  }

  return (
    <Button
      type="button"
      onClick={onToggle}
      disabled={loading}
      variant="primary"
      size="md"
      className="w-full sm:w-auto"
    >
      <CheckCircle2 className="h-4.5 w-4.5" />
      <span>{loading ? 'Saving...' : 'Mark as Complete'}</span>
    </Button>
  );
};
