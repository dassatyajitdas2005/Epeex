import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BookMarked,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  ExternalLink,
  Info,
  ListChecks,
  Scale,
  Target,
} from 'lucide-react';
import { Card, InlineRichText } from '@/components/ui/Primitives';
import { cn } from '@/lib/utils';
import type { ContentBlock, LessonReference } from '@/types';

interface LessonReaderProps {
  blocks: ContentBlock[];
  summary?: string[];
  references: LessonReference[];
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
      block.type === 'checklist'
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
}) => {
  const groups = groupContentBlocks(blocks);

  const renderInnerBlock = (block: ContentBlock) => {
    switch (block.type) {
      case 'heading':
        return (
          <h3
            key={block.id}
            className="pt-2 font-display text-base sm:text-[17px] font-bold text-[#0F1E3E] border-t border-slate-100 first:border-t-0 first:pt-0"
          >
            {block.text}
          </h3>
        );

      case 'paragraph':
        return (
          <p key={block.id} className="text-[15.5px] sm:text-[16px] leading-[1.7] text-slate-700">
            <InlineRichText text={block.text} />
          </p>
        );

      case 'note':
        if (block.variant === 'amber') {
          return (
            <div
              key={block.id}
              className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3.5 text-[14.5px] leading-relaxed text-[#78350F]"
            >
              {block.label && (
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] mb-1">
                  {block.label}
                </span>
              )}
              <InlineRichText text={block.text} />
            </div>
          );
        }
        return (
          <div
            key={block.id}
            className="border-l-4 border-[#1D6CE0] bg-[#EFF6FF] px-4 py-3 rounded-r-xl text-[14.5px] leading-relaxed text-[#0F1E3E] italic"
          >
            {block.label && (
              <span className="not-italic block text-[10px] font-extrabold uppercase tracking-wider text-[#1D6CE0] mb-1">
                {block.label}
              </span>
            )}
            <InlineRichText text={block.text} />
          </div>
        );

      case 'flow':
        return (
          <div
            key={block.id}
            className="rounded-xl border border-[#C9DDFB] bg-[#F5F9FE] p-4 space-y-3"
          >
            {block.title && (
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D6CE0]">
                {block.title}
              </p>
            )}
            <div className="flex flex-col sm:flex-row sm:items-stretch gap-2">
              {block.steps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex-1 rounded-xl border border-[#DCE6F2] bg-white p-3 shadow-2xs">
                    <span className="inline-flex h-5 px-2 items-center justify-center rounded-full bg-[#EEF5FF] text-[10px] font-extrabold text-[#1D6CE0]">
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
                    <div className="flex items-center justify-center text-[#1D6CE0] shrink-0 py-0.5 sm:px-0.5">
                      <ArrowDown className="h-4 w-4 sm:hidden" />
                      <ArrowRight className="h-4 w-4 hidden sm:block" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        );

      case 'list':
        if (block.style === 'numbered') {
          return (
            <ol key={block.id} className="space-y-2.5">
              {block.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EEF5FF] text-xs font-bold text-[#1D6CE0] mt-0.5">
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
                className="flex items-start gap-2.5 text-[15px] leading-relaxed text-slate-700"
              >
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D6CE0] shrink-0" />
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

      default:
        return null;
    }
  };

  return (
    <article className="space-y-4">
      {groups.map((group) => {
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
                className={`flex items-center gap-2 ${
                  isLegal ? 'text-amber-800' : 'text-[#0E7490]'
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
              className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] p-5 text-white border-none"
            >
              <h3 className="font-display text-base font-extrabold">
                {single.title ?? 'Lesson Summary'}
              </h3>
              <ul className="mt-3 divide-y divide-white/15">
                {single.points.map((pt, idx) => (
                  <li key={idx} className="py-2.5 first:pt-0 last:pb-0 text-sm text-blue-50">
                    <InlineRichText text={pt} />
                  </li>
                ))}
              </ul>
            </Card>
          );
        }

        return (
          <Card key={group.id} className="p-5 sm:p-6 space-y-3.5">
            <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#0E7490]">
              {group.label}
            </span>
            {group.title && (
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
                {group.title}
              </h2>
            )}
            <div className="space-y-3.5">
              {group.items.map((item) => renderInnerBlock(item))}
            </div>
          </Card>
        );
      })}

      {/* Dark Navy Lesson Summary Card — shown at the end of every lesson */}
      {summary && summary.length > 0 && (
        <Card className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] p-5 sm:p-6 text-white border-none shadow-md">
          <h2 className="font-display text-lg font-extrabold text-white">
            Lesson Summary & Key Takeaways
          </h2>
          <ul className="mt-3 divide-y divide-white/15">
            {summary.map((point, idx) => (
              <li
                key={idx}
                className="py-2.5 first:pt-1 last:pb-0 text-sm leading-relaxed text-blue-50/95"
              >
                <InlineRichText text={point} />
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
