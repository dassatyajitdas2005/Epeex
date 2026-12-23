import React from 'react';
import { Bookmark } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BookmarkButtonProps {
  bookmarked: boolean;
  onToggle: () => void;
  disabled?: boolean;
  darkSurface?: boolean;
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  bookmarked,
  onToggle,
  disabled = false,
  darkSurface = false,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-pressed={bookmarked}
      aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50',
        darkSurface
          ? bookmarked
            ? 'border-white/30 bg-white text-[#0C1D4A]'
            : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
          : bookmarked
            ? 'border-[#FFD6D8] bg-[#FFF1F1] text-[#FF5A5F]'
            : 'border-[#E5E7EB] bg-white text-slate-600 hover:bg-slate-50'
      )}
    >
      <Bookmark
        className={cn(
          'h-3.5 w-3.5',
          bookmarked
            ? darkSurface
              ? 'fill-[#FF5A5F] text-[#FF5A5F]'
              : 'fill-[#FF5A5F] text-[#FF5A5F]'
            : ''
        )}
      />
      <span>{bookmarked ? 'Saved' : 'Save'}</span>
    </button>
  );
};
