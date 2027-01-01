import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { renderHighlightedPlainText, type HighlightState } from '@/lib/highlightText';
import { cn, parseInlineFormatting } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const variants = {
    primary:
      'bg-[#FF5A5F] text-white hover:bg-[#E0484D] active:bg-[#CC3B40] shadow-sm shadow-rose-500/15 disabled:bg-rose-300',
    secondary:
      'bg-[#FFF1F1] text-[#FF5A5F] hover:bg-[#FFE4E5] active:bg-[#FFD6D8] border border-[#FFD6D8]',
    outline:
      'bg-white text-[#111827] hover:bg-slate-50 border border-[#E5E7EB] shadow-2xs',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 shadow-sm',
  };

  const sizes = {
    sm: 'h-9 px-3.5 text-xs font-semibold rounded-xl gap-1.5',
    md: 'h-11 px-4.5 text-sm font-semibold rounded-xl gap-2',
    lg: 'h-12 px-6 text-sm font-semibold rounded-2xl gap-2',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A5F] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div
    className={cn(
      'bg-white rounded-2xl border border-[#E5E7EB] shadow-[0_2px_10px_-3px_rgba(17,24,39,0.06)]',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'neutral' | 'purple' | 'orange' | 'blue' | 'green' | 'amber' | 'danger';
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  className,
  children,
  ...props
}) => {
  const styles = {
    neutral: 'bg-slate-100 text-slate-700 border-slate-200/80',
    purple: 'bg-[#FFF1F1] text-[#E0484D] border-[#FFD6D8]',
    orange: 'bg-amber-50 text-amber-800 border-amber-200/80',
    blue: 'bg-[#FFF1F1] text-[#E0484D] border-[#FFD6D8]',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
    danger: 'bg-rose-50 text-rose-700 border-rose-200/80',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight',
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export const ProgressBar: React.FC<{
  value: number;
  colorClass?: string;
  heightClass?: string;
  className?: string;
}> = ({ value, colorClass = 'bg-[#FF5A5F]', heightClass = 'h-2', className }) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-[#E4EDF8]', heightClass, className)}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn('h-full rounded-full transition-all duration-300', colorClass)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};

const SmoothInlineArrow: React.FC = () => (
  <svg
    viewBox="0 0 22 14"
    fill="none"
    aria-hidden="true"
    className="inline-block w-4 h-3 text-[#FF5A5F] mx-1 -mt-0.5 shrink-0"
  >
    <path
      d="M2 7h16m0 0l-4.5-4.5M18 7l-4.5 4.5"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function renderSmoothDashes(
  text: string,
  isDark: boolean,
  highlightState?: HighlightState
): React.ReactNode {
  const renderPart = (segment: string) =>
    highlightState ? renderHighlightedPlainText(segment, highlightState, isDark, 3, 3) : segment;

  if (!text.includes(' — ')) return renderPart(text);
  const parts = text.split(' — ');
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {renderPart(part)}
      {idx < parts.length - 1 && <SmoothInlineArrow />}
    </React.Fragment>
  ));
}

export const HandDrawnTickDoodle: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={cn('w-5 h-5 shrink-0 select-none pointer-events-none', className)}
  >
    {/* Offset teal circle fill */}
    <circle cx="19" cy="19" r="12.5" fill="#00C4A7" />
    {/* Crisp dark-ink open circle */}
    <path
      d="M24.5 7.8A12.5 12.5 0 1 0 29.8 18"
      stroke="#0F1E3E"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    {/* Crisp dark-ink checkmark */}
    <path
      d="M12.5 18.2l4.2 4.3 9.8-10.5"
      stroke="#0F1E3E"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const InlineRichText: React.FC<{
  text: string;
  highlight?: boolean;
  onDarkSurface?: boolean;
}> = ({ text, highlight = true, onDarkSurface = false }) => {
  const { isDark } = useTheme();
  const useDarkText = isDark || onDarkSurface;
  const tokens = parseInlineFormatting(text);
  const highlightState: HighlightState | undefined = highlight
    ? { pillCount: 0, boldCount: 0, seen: new Set<string>() }
    : undefined;

  return (
    <>
      {tokens.map((token, i) => {
        if (token.bold) {
          return (
            <strong
              key={i}
              className={
                onDarkSurface
                  ? 'font-medium text-white'
                  : useDarkText
                    ? 'font-bold text-white'
                    : 'font-bold text-[#0F1E3E]'
              }
            >
              {renderSmoothDashes(token.text, useDarkText)}
            </strong>
          );
        }
        if (token.italic) {
          return (
            <em
              key={i}
              className={useDarkText ? 'italic text-slate-300' : 'italic text-slate-700'}
            >
              {renderSmoothDashes(token.text, useDarkText)}
            </em>
          );
        }
        return (
          <React.Fragment key={i}>
            {renderSmoothDashes(token.text, useDarkText, highlightState)}
          </React.Fragment>
        );
      })}
    </>
  );
};
