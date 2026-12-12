import React from 'react';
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
      'bg-[#1D6CE0] text-white hover:bg-[#1759BD] active:bg-[#144CA3] shadow-sm shadow-blue-700/15 disabled:bg-blue-300',
    secondary:
      'bg-[#EEF5FF] text-[#1D6CE0] hover:bg-[#DFECFF] active:bg-[#CFE2FF] border border-[#C9DDFB]',
    outline:
      'bg-white text-[#0F1E3E] hover:bg-slate-50 border border-[#DCE6F2] shadow-2xs',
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
        'inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6CE0] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer',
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
      'bg-white rounded-2xl border border-[#DCE6F2] shadow-[0_2px_10px_-3px_rgba(15,30,62,0.06)]',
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
    purple: 'bg-[#EEF5FF] text-[#1D6CE0] border-[#C9DDFB]',
    orange: 'bg-amber-50 text-amber-800 border-amber-200/80',
    blue: 'bg-[#EEF5FF] text-[#1D6CE0] border-[#C9DDFB]',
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
}> = ({ value, colorClass = 'bg-[#1D6CE0]', heightClass = 'h-2', className }) => {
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

export const InlineRichText: React.FC<{ text: string }> = ({ text }) => {
  const tokens = parseInlineFormatting(text);
  return (
    <>
      {tokens.map((token, i) => {
        if (token.bold) {
          return (
            <strong key={i} className="font-semibold text-[#0F1E3E]">
              {token.text}
            </strong>
          );
        }
        if (token.italic) {
          return (
            <em key={i} className="italic text-slate-700">
              {token.text}
            </em>
          );
        }
        return <React.Fragment key={i}>{token.text}</React.Fragment>;
      })}
    </>
  );
};
