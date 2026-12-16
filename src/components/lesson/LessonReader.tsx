import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BookMarked,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  Info,
  ListChecks,
  Scale,
  Sparkles,
  Target,
} from 'lucide-react';
import { Card, InlineRichText, ProgressBar } from '@/components/ui/Primitives';
import { cn } from '@/lib/utils';
import type { ContentBlock, LessonReference } from '@/types';

const CELEBRATION_RE =
  /\b(congratulat\w*|milestone|hats off|your next chapter|completed?)\b/i;

function isCelebrationNote(label?: string, text?: string): boolean {
  return CELEBRATION_RE.test(label ?? '') || CELEBRATION_RE.test(text ?? '');
}

function Quote66Doodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 34"
      fill="none"
      aria-hidden="true"
      className={cn('w-9 h-7 select-none pointer-events-none', className)}
    >
      {/* Amber offset shadow layer */}
      <path
        d="M11.5 5.5C6.2 8.7 3.8 13.7 3.8 19.6c0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L11.5 5.5zm19.5 0c-5.3 3.2-7.7 8.2-7.7 14.1 0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L31 5.5z"
        fill="#FBBF24"
        transform="translate(2.5, 2)"
      />
      {/* Crisp dark ink outline */}
      <path
        d="M11.5 5.5C6.2 8.7 3.8 13.7 3.8 19.6c0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L11.5 5.5zm19.5 0c-5.3 3.2-7.7 8.2-7.7 14.1 0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L31 5.5z"
        stroke="#0F1E3E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrushUnderlineDoodle({
  color = '#FF5A5F',
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 10"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('w-24 h-2 mt-1 select-none pointer-events-none', className)}
    >
      <path
        d="M2 6.5C32 3.2 76 2.8 117 5.2"
        stroke={color}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CelebrationRaysDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden="true"
      className={cn('w-14 h-9 select-none pointer-events-none', className)}
    >
      {/* Golden starburst rays */}
      <path
        d="M16 24L8 12M28 20L27 6M40 23L50 11"
        stroke="#F59E0B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Mint sparkle star */}
      <path
        d="M54 22l1.8 4.2 4.2 1.8-4.2 1.8L54 34l-1.8-4.2L48 28l4.2-1.8L54 22z"
        fill="#00C4A7"
      />
      {/* Coral accent dot */}
      <circle cx="8" cy="30" r="2.5" fill="#FF5A5F" />
    </svg>
  );
}

function SparkleAccentDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn('w-11 h-11 select-none pointer-events-none', className)}
    >
      <path
        d="M32 6l2.1 5.4 5.4 2.1-5.4 2.1L32 21l-2.1-5.4-5.4-2.1 5.4-2.1L32 6z"
        fill="#00C4A7"
      />
      <path
        d="M14 22l1.4 3.6 3.6 1.4-3.6 1.4L14 32l-1.4-3.6L9 27l3.6-1.4L14 22z"
        fill="#FBBF24"
      />
      <circle cx="38" cy="33" r="2.2" fill="#FF5A5F" />
    </svg>
  );
}

function StarPointDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn('w-4 h-4 shrink-0 select-none pointer-events-none', className)}
    >
      {/* Offset golden-amber star fill */}
      <path
        d="M18 4.5l3.9 7.9 8.7 1.3-6.3 6.1 1.5 8.7L18 24.4l-7.8 4.1 1.5-8.7-6.3-6.1 8.7-1.3L18 4.5z"
        fill="#FBBF24"
        transform="translate(1.8, 1.5)"
      />
      {/* Crisp dark-ink hand-drawn outline */}
      <path
        d="M18 4.5l3.9 7.9 8.7 1.3-6.3 6.1 1.5 8.7L18 24.4l-7.8 4.1 1.5-8.7-6.3-6.1 8.7-1.3L18 4.5z"
        stroke="#0F1E3E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarRibbonBadge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'inline-flex h-10 w-9 items-center justify-center rounded-b-full bg-white/95 shadow-sm border border-amber-200/70',
        className
      )}
    >
      <StarPointDoodle className="w-5 h-5" />
    </div>
  );
}

function RedMarkerHighlightDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 34"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none absolute -inset-x-1.5 inset-y-0.5 w-[calc(100%+12px)] h-[calc(100%-4px)] z-0',
        className
      )}
    >
      <path
        d="M6 10.5C38 9 82 8.2 114 9.5"
        stroke="#FF7B80"
        strokeWidth="9.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M4 17.5C40 16.2 86 15.8 117 17"
        stroke="#FF6B70"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M9 24.5C42 23.2 78 22.8 111 24"
        stroke="#FF7B80"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

function CircledHeadingText({
  text,
  enableCircle,
}: {
  text: string;
  enableCircle: boolean;
}) {
  if (!enableCircle) return <>{text}</>;
  const words = text.trim().split(/\s+/);
  const last = words[words.length - 1] ?? '';
  if (words.length < 3 || last.replace(/[^a-zA-Z0-9]/g, '').length < 4) {
    return <>{text}</>;
  }
  const prefix = words.slice(0, -1).join(' ');
  return (
    <>
      {prefix}{' '}
      <span className="relative inline-block px-1">
        <span className="relative z-10">{last}</span>
        <RedMarkerHighlightDoodle />
      </span>
    </>
  );
}

interface LessonReaderProps {
  blocks: ContentBlock[];
  summary?: string[];
  references: LessonReference[];
  studyMode?: boolean;
}

interface SectionGroup {
  id: string;
  label: string;
  title?: string;
  items: ContentBlock[];
}

/**
 * Groups consecutive blocks under H2 headings into clean, easy-to-scan cards.
 * H3 subheadings, tables, flow diagrams, notes, and lists stay cleanly inside their parent section card.
 */
function groupContentBlocks(blocks: ContentBlock[]): SectionGroup[] {
  const groups: SectionGroup[] = [];
  let current: SectionGroup | null = null;

  for (const block of blocks) {
    if (block.type === 'heading' && block.level === 2) {
      if (current && current.items.length > 0) {
        groups.push(current);
      }
      current = {
        id: block.id,
        label: block.text.toUpperCase(),
        title: block.text,
        items: [],
      };
    } else if (
      block.type === 'example' ||
      block.type === 'callout' ||
      block.type === 'terminology' ||
      block.type === 'takeaway' ||
      block.type === 'objectives' ||
      (block.type === 'checklist' && !current)
    ) {
      if (current && current.items.length > 0) {
        groups.push(current);
        current = null;
      }
      groups.push({
        id: block.id,
        label: block.type.toUpperCase(),
        items: [block],
      });
    } else {
      if (!current) {
        current = {
          id: block.id,
          label: 'DEFINITION & INTRO',
          items: [],
        };
      }
      current.items.push(block);
    }
  }

  if (current && current.items.length > 0) {
    groups.push(current);
  }

  return groups;
}

const StudyChecklistCard: React.FC<{ title?: string; items: string[] }> = ({
  title = 'Lesson Completion Checklist',
  items,
}) => {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggle = (idx: number) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <Card className="p-5 border-[#C9DDFB] bg-[#F8FBFF]">
      <div className="flex items-center gap-2 text-[#1D6CE0]">
        <ListChecks className="h-4.5 w-4.5 shrink-0" />
        <span className="text-[11px] font-bold uppercase tracking-wider">{title}</span>
      </div>
      <p className="mt-1.5 text-xs text-slate-500">
        Tick each item once you can explain it confidently:
      </p>
      <div className="mt-3 space-y-2">
        {items.map((item, idx) => {
          const isChecked = Boolean(checked[idx]);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggle(idx)}
              className={cn(
                'w-full text-left flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors cursor-pointer',
                isChecked
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border-[#DCE6F2] bg-white text-slate-700 hover:border-[#9CC2F6]'
              )}
            >
              <span
                className={cn(
                  'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border',
                  isChecked
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-300 bg-white'
                )}
              >
                {isChecked && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className={cn('leading-snug', isChecked && 'line-through opacity-80')}>
                <InlineRichText text={item} />
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export const LessonReader: React.FC<LessonReaderProps> = ({
  blocks,
  summary,
  references,
  studyMode = false,
}) => {
  const groups = groupContentBlocks(blocks);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>(() => {
    try {
      const saved = localStorage.getItem('epeex_reader_font_scale');
      if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    } catch {
      // ignore storage errors
    }
    return 'md';
  });

  const handleFontScale = (next: 'sm' | 'md' | 'lg') => {
    setFontScale(next);
    try {
      localStorage.setItem('epeex_reader_font_scale', next);
    } catch {
      // ignore storage errors
    }
  };
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [revisedIds, setRevisedIds] = useState<Record<string, boolean>>({});

  const sectionGroups = groups.filter((g) => Boolean(g.title));
  const revisedCount = sectionGroups.filter((g) => revisedIds[g.id]).length;
  const revisedPct =
    sectionGroups.length > 0
      ? Math.round((revisedCount / sectionGroups.length) * 100)
      : 0;

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRevised = (id: string) => {
    setRevisedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => setCollapsedIds({});
  const collapseAll = () => {
    const next: Record<string, boolean> = {};
    sectionGroups.forEach((g) => {
      next[g.id] = true;
    });
    setCollapsedIds(next);
  };

  const textScaleClass =
    fontScale === 'sm'
      ? 'text-[14.5px] leading-[1.65]'
      : fontScale === 'lg'
        ? 'text-[17px] sm:text-[18px] leading-[1.75]'
        : 'text-[15.5px] sm:text-[16px] leading-[1.7]';

  const renderInnerBlock = (block: ContentBlock) => {
    switch (block.type) {
      case 'heading':
        return (
          <h3
            key={block.id}
            className="pt-2.5 font-display text-base sm:text-[17px] font-bold text-[#B45309] border-t border-slate-100 first:border-t-0 first:pt-0"
          >
            {block.text}
          </h3>
        );

      case 'paragraph':
        return (
          <p key={block.id} className={cn('text-slate-700', textScaleClass)}>
            <InlineRichText text={block.text} />
          </p>
        );

      case 'note': {
        if (isCelebrationNote(block.label, block.text)) {
          return (
            <div
              key={block.id}
              className="relative overflow-hidden rounded-2xl border border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] via-white to-[#ECFDF5] px-5 py-4 text-[14.5px] leading-relaxed text-[#0F1E3E] shadow-xs"
            >
              <CelebrationRaysDoodle className="absolute right-3 top-2 opacity-90" />
              {block.label && (
                <span className="inline-block rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-2">
                  {block.label}
                </span>
              )}
              <div className="pr-10 [&_strong]:bg-[#FEF3C7] [&_strong]:px-1 [&_strong]:py-0.5 [&_strong]:rounded [&_strong]:text-[#92400E]">
                <InlineRichText text={block.text} />
              </div>
            </div>
          );
        }
        if (block.variant === 'amber') {
          return (
            <div
              key={block.id}
              className="relative mt-3 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#78350F]"
            >
              <Quote66Doodle className="absolute -top-3.5 left-4" />
              {block.label && (
                <span className="inline-block rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] mb-1.5">
                  {block.label}
                </span>
              )}
              <div className="[&_strong]:bg-[#FDE68A]/70 [&_strong]:px-1 [&_strong]:rounded [&_strong]:text-[#78350F]">
                <InlineRichText text={block.text} />
              </div>
            </div>
          );
        }
        return (
          <div
            key={block.id}
            className="relative mt-3 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF5A5F] bg-[#F8FAFC] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#0F1E3E]"
          >
            <Quote66Doodle className="absolute -top-3.5 left-4" />
            {block.label && (
              <span className="inline-block rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-1.5">
                {block.label}
              </span>
            )}
            <div className="[&_strong]:bg-[#FFE4E6]/80 [&_strong]:px-1 [&_strong]:rounded [&_strong]:text-[#0F1E3E]">
              <InlineRichText text={block.text} />
            </div>
          </div>
        );
      }

      case 'flow':
        return (
          <div
            key={block.id}
            className="rounded-xl border border-[#C9DDFB] bg-[#F5F9FE] p-4 space-y-3"
          >
            {block.title && (
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                {block.title}
              </p>
            )}
            {block.steps.length > 4 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {block.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-2xs flex items-start gap-2.5"
                  >
                    <span className="inline-flex h-5 px-2 shrink-0 items-center justify-center rounded-full bg-[#FFF1F1] text-[10px] font-extrabold text-[#FF5A5F] mt-0.5">
                      Step {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#0F1E3E] leading-snug">
                        {step.label}
                      </p>
                      {step.detail && (
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-stretch gap-2">
                {block.steps.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 min-w-0 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-2xs">
                      <span className="inline-flex h-5 px-2 items-center justify-center rounded-full bg-[#FFF1F1] text-[10px] font-extrabold text-[#FF5A5F]">
                        Step {idx + 1}
                      </span>
                      <p className="mt-1.5 font-display text-sm font-bold text-[#0F1E3E]">
                        {step.label}
                      </p>
                      {step.detail && (
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                          {step.detail}
                        </p>
                      )}
                    </div>
                    {idx < block.steps.length - 1 && (
                      <div className="flex items-center justify-center text-[#FF5A5F] shrink-0 py-0.5 sm:px-0.5">
                        <ArrowDown className="h-4 w-4 sm:hidden" />
                        <ArrowRight className="h-4 w-4 hidden sm:block" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        );

      case 'list':
        if (block.style === 'numbered') {
          return (
            <ol key={block.id} className="space-y-2.5">
              {block.items.map((item, idx) => (
                <li
                  key={idx}
                  className={cn(
                    'flex items-start gap-3 text-slate-700 [&_strong]:text-[#B45309] [&_strong]:font-bold',
                    textScaleClass
                  )}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F1] text-xs font-bold text-[#FF5A5F] mt-0.5">
                    {idx + 1}
                  </span>
                  <span><InlineRichText text={item} /></span>
                </li>
              ))}
            </ol>
          );
        }
        return (
          <ul key={block.id} className="space-y-2">
            {block.items.map((item, idx) => (
              <li
                key={idx}
                className={cn(
                  'flex items-start gap-2.5 text-slate-700 [&_strong]:text-[#B45309] [&_strong]:font-bold',
                  textScaleClass
                )}
              >
                <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#D97706] shrink-0" />
                <span><InlineRichText text={item} /></span>
              </li>
            ))}
          </ul>
        );

      case 'table':
        return (
          <div
            key={block.id}
            className="rounded-xl border border-[#CBEFD9] bg-[#F2FBF6] p-3 sm:p-4 overflow-x-auto"
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#DCFCE7] text-[#14532D]">
                  {block.headers.map((header, idx) => (
                    <th
                      key={idx}
                      className={cn(
                        'px-3.5 py-2 font-bold',
                        idx === 0 && 'rounded-l-lg',
                        idx === block.headers.length - 1 && 'rounded-r-lg'
                      )}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDF3E6]">
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={cn(
                          'px-3.5 py-2.5 text-slate-700',
                          cIdx === 0 && 'font-semibold text-[#0F1E3E]'
                        )}
                      >
                        <InlineRichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'image':
        return (
          <figure key={block.id} className="space-y-2">
            <img
              src={block.url}
              alt={block.alt}
              className="w-full rounded-xl border border-[#DCE6F2] object-cover max-h-80"
            />
            {block.caption && (
              <figcaption className="text-xs text-center text-slate-500">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );

      case 'cards':
        return (
          <div key={block.id} className="space-y-2.5">
            {block.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] p-3.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E293B] text-xs font-extrabold text-white mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#0F1E3E]">{item.title}</p>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <InlineRichText text={item.description} />
                  </p>
                  {item.highlight && (
                    <p className="mt-1 text-xs font-semibold text-[#0E7490]">{item.highlight}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        );

      case 'chips':
        return (
          <div key={block.id} className="space-y-2">
            {block.label && (
              <p className="text-xs font-bold text-[#0F1E3E]">{block.label}</p>
            )}
            <div className="flex flex-wrap gap-2">
              {block.items.map((chip, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded-full border border-[#C9DDFB] bg-[#EEF5FF] px-3 py-1 text-xs font-semibold text-[#0F1E3E]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        );

      case 'compare': {
        const toneMap = {
          green: {
            wrap: 'border-[#BBF7D0] bg-[#F0FDF4]',
            head: 'bg-[#DCFCE7] text-[#166534]',
            divider: 'divide-[#DCFCE7]',
          },
          rose: {
            wrap: 'border-[#FECDD3] bg-[#FFF5F6]',
            head: 'bg-[#FFE4E6] text-[#9F1239]',
            divider: 'divide-[#FFE4E6]',
          },
          blue: {
            wrap: 'border-[#BFDBFE] bg-[#EFF6FF]',
            head: 'bg-[#DBEAFE] text-[#1E3A8A]',
            divider: 'divide-[#DBEAFE]',
          },
        };
        const leftStyle = toneMap[block.leftTone ?? 'green'];
        const rightStyle = toneMap[block.rightTone ?? 'rose'];

        return (
          <div key={block.id} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className={cn('rounded-xl border overflow-hidden', leftStyle.wrap)}>
              <div className={cn('px-3.5 py-2 text-xs font-bold text-center', leftStyle.head)}>
                {block.leftTitle}
              </div>
              <ul className={cn('divide-y', leftStyle.divider)}>
                {block.leftItems.map((item, idx) => (
                  <li key={idx} className="px-3.5 py-2 text-xs sm:text-sm text-slate-700">
                    <InlineRichText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className={cn('rounded-xl border overflow-hidden', rightStyle.wrap)}>
              <div className={cn('px-3.5 py-2 text-xs font-bold text-center', rightStyle.head)}>
                {block.rightTitle}
              </div>
              <ul className={cn('divide-y', rightStyle.divider)}>
                {block.rightItems.map((item, idx) => (
                  <li key={idx} className="px-3.5 py-2 text-xs sm:text-sm text-slate-700">
                    <InlineRichText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      }

      case 'formula':
        return (
          <div
            key={block.id}
            className="rounded-xl bg-[#1E293B] p-4 sm:p-5 text-white shadow-sm space-y-2"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#38BDF8]">
              {block.label}
            </p>
            <div className="space-y-1.5 font-mono text-xs sm:text-[13.5px] leading-relaxed">
              {block.lines.map((line, idx) => (
                <div key={idx} className="flex flex-wrap items-baseline gap-x-2">
                  {line.label && (
                    <span className="text-[#7DD3FC] font-semibold">{line.label}</span>
                  )}
                  <span
                    className={cn(
                      line.tone === 'green'
                        ? 'text-[#6EE7B7] font-semibold'
                        : line.tone === 'blue'
                          ? 'text-[#93C5FD]'
                          : 'text-white'
                    )}
                  >
                    {line.expression}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'checklist':
        return <StudyChecklistCard key={block.id} title={block.title} items={block.items} />;

      default:
        return null;
    }
  };

  const fontControl = (
    <div
      className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-[#FAF8F5] p-0.5 text-[11px] font-bold"
      role="group"
      aria-label="Font size"
    >
      {(['sm', 'md', 'lg'] as const).map((sz) => (
        <button
          key={sz}
          type="button"
          onClick={() => handleFontScale(sz)}
          className={cn(
            'px-2.5 py-1 rounded-md transition-colors cursor-pointer',
            fontScale === sz
              ? 'bg-[#FF5A5F] text-white'
              : 'text-slate-600 hover:text-[#111827]'
          )}
          title={
            sz === 'sm' ? 'Small text' : sz === 'md' ? 'Medium text' : 'Large text'
          }
        >
          {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
        </button>
      ))}
    </div>
  );

  return (
    <article className="space-y-4">
      {!studyMode && (
        <div className="flex items-center justify-end gap-2">
          <span className="text-[11px] font-semibold text-slate-500">Text size</span>
          {fontControl}
        </div>
      )}

      {studyMode && sectionGroups.length > 0 && (
        <Card className="p-4 sm:p-5 border-[#E5E7EB] bg-white space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E293B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3 w-3 text-[#FF5A5F]" />
                Smart Study Mode
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {revisedCount} / {sectionGroups.length} parts revised
              </span>
            </div>

            <div className="flex items-center gap-2">
              {fontControl}

              <button
                type="button"
                onClick={
                  Object.values(collapsedIds).some(Boolean) ? expandAll : collapseAll
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#FF5A5F] hover:bg-[#FFF1F1] cursor-pointer"
              >
                <BookOpen className="h-3 w-3" />
                {Object.values(collapsedIds).some(Boolean)
                  ? 'Expand All'
                  : 'Collapse All'}
              </button>
            </div>
          </div>

          <ProgressBar
            value={revisedPct}
            colorClass="bg-emerald-500"
            heightClass="h-1.5"
          />

          {/* Quick Section Jump Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {sectionGroups.map((sec, idx) => {
              const isRev = Boolean(revisedIds[sec.id]);
              const shortLabel = sec.title?.split('—')[0]?.trim() || `Part ${idx + 1}`;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setCollapsedIds((prev) => ({ ...prev, [sec.id]: false }));
                    document
                      .getElementById(sec.id)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={cn(
                    'shrink-0 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                    isRev
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-[#DCE6F2] bg-[#F7FAFE] text-[#0F1E3E] hover:border-[#1D6CE0] hover:text-[#1D6CE0]'
                  )}
                >
                  {isRev && <Check className="h-3 w-3 text-emerald-600" />}
                  <span>{shortLabel}</span>
                </button>
              );
            })}
          </div>
        </Card>
      )}

      {groups.map((group, groupIdx) => {
        const single = group.items.length === 1 ? group.items[0] : null;

        if (single?.type === 'objectives') {
          return (
            <Card key={group.id} className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[#0E7490]">
                <Target className="h-4 w-4" />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  Learning Objectives
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {single.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><InlineRichText text={item} /></span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        }

        if (single?.type === 'checklist') {
          return (
            <StudyChecklistCard
              key={group.id}
              title={single.title}
              items={single.items}
            />
          );
        }

        if (single?.type === 'example') {
          return (
            <Card key={group.id} className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[#0E7490]">
                <Building2 className="h-4 w-4 shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  Real-World Example · {single.company}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E]">
                {single.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
                <InlineRichText text={single.text} />
              </p>
              {single.source && (
                <p className="mt-3 text-xs text-slate-400">Source: {single.source}</p>
              )}
            </Card>
          );
        }

        if (single?.type === 'callout') {
          const isLegal = single.variant === 'legal' || single.variant === 'warning';
          const Icon =
            single.variant === 'legal'
              ? Scale
              : single.variant === 'warning'
                ? AlertTriangle
                : single.variant === 'application'
                  ? Compass
                  : Info;

          return (
            <Card
              key={group.id}
              className={
                isLegal
                  ? 'p-5 sm:p-6 border-amber-200 bg-amber-50/70'
                  : 'p-5 sm:p-6'
              }
            >
              <div
                className={`flex items-center gap-2 ${isLegal ? 'text-amber-800' : 'text-[#0E7490]'
                  }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  {single.title}
                </span>
              </div>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-700 border-l-4 border-[#1D6CE0] bg-[#F5F9FE] px-4 py-3 rounded-r-xl">
                <InlineRichText text={single.text} />
              </p>
            </Card>
          );
        }

        if (single?.type === 'terminology') {
          return (
            <Card key={group.id} className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[#0E7490]">
                <BookMarked className="h-4 w-4" />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  Key Terms
                </span>
              </div>
              <dl className="mt-3 divide-y divide-slate-100">
                {single.terms.map((item, idx) => (
                  <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                    <dt className="text-sm font-bold text-[#0F1E3E]">{item.term}</dt>
                    <dd className="mt-0.5 text-sm text-slate-600 leading-relaxed">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          );
        }

        if (single?.type === 'takeaway') {
          if (summary && summary.length > 0) return null;
          return (
            <Card
              key={group.id}
              className="relative overflow-hidden bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white border-none shadow-md"
            >
              <SparkleAccentDoodle className="absolute right-3 top-3 opacity-85" />
              <div className="flex items-start gap-3 pr-10">
                <StarRibbonBadge className="-mt-5 shrink-0" />
                <div>
                  <h2 className="font-display text-lg font-extrabold text-white">
                    {single.title ?? 'Lesson Summary & Key Takeaways'}
                  </h2>
                  <BrushUnderlineDoodle color="#FF5A5F" className="w-20" />
                </div>
              </div>
              <ul className="mt-3 divide-y divide-white/15">
                {single.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 py-2.5 first:pt-1 last:pb-0 text-sm leading-relaxed text-slate-100"
                  >
                    <StarPointDoodle className="mt-1" />
                    <span><InlineRichText text={pt} /></span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        }

        const isCollapsed = studyMode && Boolean(collapsedIds[group.id]);
        const isRevised = studyMode && Boolean(revisedIds[group.id]);

        return (
          <Card
            key={group.id}
            id={group.id}
            className={cn(
              'p-5 sm:p-6 space-y-3.5 scroll-mt-20 transition-colors',
              isRevised && 'border-emerald-200 bg-[#FAFFFC]'
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                {group.title ? (
                  <>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
                      <CircledHeadingText
                        text={group.title}
                        enableCircle={groupIdx % 2 === 1}
                      />
                    </h2>
                    {groupIdx % 2 === 0 && <BrushUnderlineDoodle color="#FF5A5F" />}
                  </>
                ) : (
                  <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#0E7490]">
                    {group.label}
                  </span>
                )}
              </div>

              {studyMode && group.title && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleRevised(group.id)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer',
                      isRevised
                        ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
                        : 'border-[#DCE6F2] bg-white text-slate-600 hover:border-[#1D6CE0] hover:text-[#1D6CE0]'
                    )}
                  >
                    <Check className="h-3 w-3" />
                    <span>{isRevised ? 'Revised' : 'Mark Revised'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCollapse(group.id)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
                    aria-label={isCollapsed ? 'Expand section' : 'Collapse section'}
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-150',
                        isCollapsed && '-rotate-90'
                      )}
                    />
                  </button>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <div className="space-y-3.5">
                {group.items.map((item) => renderInnerBlock(item))}
              </div>
            )}
          </Card>
        );
      })}

      {/* Slate Lesson Summary Card — shown at the end of every lesson */}
      {summary && summary.length > 0 && (
        <Card className="relative overflow-hidden bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white border-none shadow-md">
          <SparkleAccentDoodle className="absolute right-3 top-3 opacity-85" />
          <div className="flex items-start gap-3 pr-10">
            <StarRibbonBadge className="-mt-5 shrink-0" />
            <div>
              <h2 className="font-display text-lg font-extrabold text-white">
                Lesson Summary & Key Takeaways
              </h2>
              <BrushUnderlineDoodle color="#FF5A5F" className="w-20" />
            </div>
          </div>
          <ul className="mt-3 divide-y divide-white/15">
            {summary.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 py-2.5 first:pt-1 last:pb-0 text-sm leading-relaxed text-slate-100"
              >
                <StarPointDoodle className="mt-1" />
                <span><InlineRichText text={point} /></span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {references.length > 0 && (
        <Card className="p-4 sm:p-5 bg-white">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Further Reading
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {references.map((ref, idx) => (
              <li key={idx}>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1D6CE0] hover:underline"
                >
                  <span>{ref.title}</span>
                  {ref.source && <span className="text-xs text-slate-400">({ref.source})</span>}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </article>
  );
};
