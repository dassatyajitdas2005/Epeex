import React, { useMemo } from 'react';
import { ChevronLeft, Crown, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { useTheme } from '@/contexts/ThemeContext';
import { CONSUMER_BRAND_BLUEPRINT_CONTENT } from '@/data/consumerBrandBlueprint';

function BrushUnderline({ color = '#FF5A5F' }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 120 10"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="w-24 h-2 mt-1 select-none pointer-events-none"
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

function Quote66Doodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 34"
      fill="none"
      aria-hidden="true"
      className={`w-9 h-7 select-none pointer-events-none ${className ?? ''}`}
    >
      <path
        d="M11.5 5.5C6.2 8.7 3.8 13.7 3.8 19.6c0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L11.5 5.5zm19.5 0c-5.3 3.2-7.7 8.2-7.7 14.1 0 5.3 3.2 8.9 7.6 8.9 3.7 0 6.4-2.7 6.4-6.3 0-3.4-2.5-5.9-5.8-5.9-1.1 0-2.1.3-2.9.8.5-3.4 2.4-6.4 5.8-8.6L31 5.5z"
        fill="#FBBF24"
        transform="translate(2.5, 2)"
      />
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

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#0F1E3E]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; text: string }
  | { type: 'p'; text: string };

interface ChapterCardData {
  id: string;
  heading: string;
  blocks: Block[];
}

function isCalloutParagraph(line: string): boolean {
  return (
    line.startsWith('**Founder takeaway:') ||
    line.startsWith('**Founder principle:') ||
    line.startsWith('**Remember:') ||
    line.startsWith('**Important:') ||
    line.startsWith('**A product satisfies a need.') ||
    line.startsWith('**Now, Founder,')
  );
}

function parseBlueprintChapters(md: string): ChapterCardData[] {
  const lines = md.split('\n');
  const chapters: ChapterCardData[] = [];
  let current: ChapterCardData | null = null;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line || line === '---') {
      i += 1;
      continue;
    }

    // Skip top cover title/subtitle lines (rendered in executive banner)
    if (
      line === '# THE COMPLETE CONSUMER BRAND BLUEPRINT' ||
      line.startsWith('## From Finding a Market Opportunity')
    ) {
      i += 1;
      continue;
    }

    if (line.startsWith('# ')) {
      current = {
        id: `chapter-${chapters.length + 1}`,
        heading: line.slice(2).trim(),
        blocks: [],
      };
      chapters.push(current);
      i += 1;
      continue;
    }

    if (!current) {
      current = { id: 'intro', heading: 'Overview', blocks: [] };
      chapters.push(current);
    }

    if (line.startsWith('## ')) {
      current.blocks.push({ type: 'h2', text: line.slice(3).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      current.blocks.push({ type: 'h3', text: line.slice(4).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
      const parseCells = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseCells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseCells(lines[i]));
        i += 1;
      }
      current.blocks.push({ type: 'table', headers, rows });
      continue;
    }

    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      current.blocks.push({ type: 'ul', items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      current.blocks.push({ type: 'ol', items });
      continue;
    }

    if (isCalloutParagraph(line)) {
      current.blocks.push({ type: 'callout', text: line });
      i += 1;
      continue;
    }

    current.blocks.push({ type: 'p', text: line });
    i += 1;
  }

  return chapters;
}

export const BusinessBlueprintPage: React.FC = () => {
  const navigate = useNavigate();
  const { effectiveRole } = useAuth();
  const { settings } = useCurriculum();
  const { isDark } = useTheme();

  const hasBlueprintAccess = effectiveRole === 'pro' || effectiveRole === 'admin';
  const chapters = useMemo(
    () => parseBlueprintChapters(CONSUMER_BRAND_BLUEPRINT_CONTENT),
    []
  );

  if (!hasBlueprintAccess) {
    return (
      <AppShell title="Epeex Blue Print">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-5">
          <button
            type="button"
            onClick={() => navigate('/learn')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#FF5A5F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Learn
          </button>

          <Card className="p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F1E3E] to-[#2B1D36] text-[#FBBF24] border border-[#FF5A5F]/40">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-extrabold text-[#0F1E3E]">
              Epeex Blue Print Locked
            </h2>
            <p className="mt-2 max-w-md mx-auto text-sm text-slate-600 leading-relaxed">
              The Complete Consumer Brand Blueprint is included with Epeex Pro (₹
              {settings.pricing.monthlyPriceInr} for 4 months), along with Modules 03–24.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => navigate('/pro')}>
                <Crown className="h-4 w-4" />
                Upgrade to Pro · ₹{settings.pricing.monthlyPriceInr}
              </Button>
              <Button variant="outline" onClick={() => navigate('/learn')}>
                Back to Modules
              </Button>
            </div>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Epeex Blue Print">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-6">
        <button
          type="button"
          onClick={() => navigate('/learn')}
          className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
            isDark
              ? 'text-slate-300 hover:text-[#FF5A5F]'
              : 'text-slate-500 hover:text-[#FF5A5F]'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Learn
        </button>

        {/* Premium Charcoal Header Card (Module Style) */}
        <div className="relative overflow-hidden rounded-2xl border border-[#FF5A5F]/35 bg-gradient-to-br from-[#0F1E3E] via-[#192848] to-[#2B1D36] p-5 sm:p-7 text-white shadow-lg">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/35 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
            <Crown className="h-3.5 w-3.5" />
            Epeex Pro · Blueprint
          </span>
          <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Epeex Blue Print
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
            The Complete Consumer Brand Blueprint — From Finding a Market Opportunity to
            Building, Funding and Scaling a Powerful Consumer Brand.
          </p>
        </div>

        {/* Module-Style Chapter Cards */}
        <div className="space-y-6">
          {chapters.map((chapter) => (
            <Card
              key={chapter.id}
              className="p-5 sm:p-7 space-y-4 text-[15.5px] leading-[1.75] text-slate-700"
            >
              <div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
                  {chapter.heading}
                </h2>
                <BrushUnderline color="#FF5A5F" />
              </div>

              {chapter.blocks.map((block, bIdx) => {
                if (block.type === 'h2') {
                  return (
                    <h3
                      key={bIdx}
                      className="pt-3 font-display text-base sm:text-[17px] font-extrabold text-[#0F1E3E]"
                    >
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === 'h3') {
                  return (
                    <h4
                      key={bIdx}
                      className="pt-2 font-display text-sm sm:text-base font-bold text-[#FF5A5F]"
                    >
                      {block.text}
                    </h4>
                  );
                }

                if (block.type === 'callout') {
                  return (
                    <div
                      key={bIdx}
                      className="relative mt-3 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF5A5F] bg-[#F8FAFC] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#0F1E3E]"
                    >
                      <Quote66Doodle className="absolute -top-3.5 left-4" />
                      <p className="font-semibold">{renderInlineBold(block.text)}</p>
                    </div>
                  );
                }

                if (block.type === 'ul') {
                  return (
                    <ul key={bIdx} className="space-y-2 text-[15px]">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#FF5A5F] shrink-0" />
                          <span>{renderInlineBold(item)}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'ol') {
                  return (
                    <ol key={bIdx} className="space-y-2 text-[15px]">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span
                            className={`mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                              isDark
                                ? 'bg-[#FF5A5F]/20 text-[#FDA4AF]'
                                : 'bg-[#FFF1F1] text-[#FF5A5F]'
                            }`}
                          >
                            {j + 1}
                          </span>
                          <span>{renderInlineBold(item)}</span>
                        </li>
                      ))}
                    </ol>
                  );
                }

                if (block.type === 'table') {
                  return (
                    <div
                      key={bIdx}
                      className="my-3 overflow-x-auto rounded-xl border border-[#E5E7EB]"
                    >
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#FAF8F5] text-[#0F1E3E]">
                            {block.headers.map((h, hi) => (
                              <th key={hi} className="px-3.5 py-2.5 font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {block.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className={`px-3.5 py-2.5 ${ci === 0 ? 'font-semibold' : ''}`}
                                >
                                  {renderInlineBold(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                return <p key={bIdx}>{renderInlineBold(block.text)}</p>;
              })}
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
