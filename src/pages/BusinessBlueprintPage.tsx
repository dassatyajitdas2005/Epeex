import React, { useMemo } from 'react';
import {
  ChevronLeft,
  Crown,
  Download,
  Lock,
  Printer,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { useTheme } from '@/contexts/ThemeContext';
import { CONSUMER_BRAND_BLUEPRINT_CONTENT } from '@/data/consumerBrandBlueprint';

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#111827] dark-inline-strong">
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
  | { type: 'h1'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'hr' }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'p'; text: string };

function parseBlueprintMarkdown(md: string): Block[] {
  const lines = md.split('\n');
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line === '---') {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    if (line.startsWith('# ')) {
      blocks.push({ type: 'h1', text: line.slice(2).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
      i += 1;
      continue;
    }

    // Markdown table
    if (line.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
      const parseCells = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseCells(line);
      i += 2; // skip separator row
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseCells(lines[i]));
        i += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Bullet list
    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Numbered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    blocks.push({ type: 'p', text: line });
    i += 1;
  }

  return blocks;
}

export const BusinessBlueprintPage: React.FC = () => {
  const navigate = useNavigate();
  const { effectiveRole } = useAuth();
  const { settings } = useCurriculum();
  const { isDark } = useTheme();

  const hasBlueprintAccess = effectiveRole === 'pro' || effectiveRole === 'admin';
  const blocks = useMemo(() => parseBlueprintMarkdown(CONSUMER_BRAND_BLUEPRINT_CONTENT), []);

  const handleDownloadMarkdown = () => {
    const blob = new Blob([CONSUMER_BRAND_BLUEPRINT_CONTENT], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Epeex-Consumer-Brand-Blueprint.md';
    a.click();
    URL.revokeObjectURL(url);
  };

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
      {/* Subtle Print-Only EPEEX Watermark */}
      <div
        aria-hidden="true"
        className="hidden print:flex fixed inset-0 items-center justify-center pointer-events-none select-none z-0"
      >
        <span className="font-display text-[110px] font-black tracking-[0.22em] text-slate-900/[0.045] -rotate-[28deg]">
          EPEEX
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-5 print:max-w-none print:px-0 print:py-0">
        {/* Top Controls (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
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

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadMarkdown}
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => window.print()}
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </Button>
          </div>
        </div>

        {/* Ultra-Premium Pro Executive Cover */}
        <div className="relative overflow-hidden rounded-3xl border border-[#FF5A5F]/40 bg-gradient-to-br from-[#0B1120] via-[#192848] to-[#2B1D36] p-6 sm:p-8 text-white shadow-xl print:border print:border-slate-300 print:bg-white print:text-[#111827] print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/40 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FDE68A] print:text-[#111827] print:border-slate-300">
              <Crown className="h-3.5 w-3.5" />
              Epeex Pro · Executive Edition
            </span>
            <span className="text-[11px] font-semibold text-slate-300 print:text-slate-600">
              EPEEX
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Epeex Blue Print
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl print:text-slate-700">
            The Complete Consumer Brand Blueprint — From Finding a Market Opportunity to
            Building, Funding and Scaling a Powerful Consumer Brand.
          </p>
        </div>

        {/* Premium Editorial Document Body */}
        <Card
          className={`p-6 sm:p-10 space-y-4 leading-relaxed print:border-none print:shadow-none print:p-0 ${
            isDark
              ? 'border-[#263248] bg-[#0E1525] text-slate-200'
              : 'border-[#E5E7EB] bg-white text-[#1F2937]'
          }`}
        >
          {blocks.map((block, idx) => {
            if (block.type === 'hr') {
              return (
                <hr
                  key={idx}
                  className={`my-6 ${
                    isDark ? 'border-slate-800' : 'border-slate-200'
                  } print:border-slate-300`}
                />
              );
            }

            if (block.type === 'h1') {
              if (idx === 0) return null; // Covered by executive banner
              return (
                <h2
                  key={idx}
                  className={`pt-4 font-display text-xl sm:text-2xl font-extrabold tracking-tight border-b pb-2 ${
                    isDark
                      ? 'text-white border-slate-800'
                      : 'text-[#0F1E3E] border-slate-200'
                  } print:text-[#111827] print:border-slate-300`}
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'h2') {
              if (idx === 1) return null; // Subtitle covered by executive banner
              return (
                <h3
                  key={idx}
                  className={`pt-3 font-display text-base sm:text-lg font-bold ${
                    isDark ? 'text-[#FDA4AF]' : 'text-[#FF5A5F]'
                  } print:text-[#111827]`}
                >
                  {block.text}
                </h3>
              );
            }

            if (block.type === 'h3') {
              return (
                <h4
                  key={idx}
                  className={`pt-2 font-display text-sm sm:text-base font-bold ${
                    isDark ? 'text-slate-100' : 'text-[#111827]'
                  }`}
                >
                  {block.text}
                </h4>
              );
            }

            if (block.type === 'ul') {
              return (
                <ul
                  key={idx}
                  className={`list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  } print:text-[#1F2937]`}
                >
                  {block.items.map((item, j) => (
                    <li key={j}>{renderInlineBold(item)}</li>
                  ))}
                </ul>
              );
            }

            if (block.type === 'ol') {
              return (
                <ol
                  key={idx}
                  className={`list-decimal pl-5 space-y-1.5 text-sm sm:text-[15px] ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  } print:text-[#1F2937]`}
                >
                  {block.items.map((item, j) => (
                    <li key={j}>{renderInlineBold(item)}</li>
                  ))}
                </ol>
              );
            }

            if (block.type === 'table') {
              return (
                <div
                  key={idx}
                  className={`my-3 overflow-x-auto rounded-xl border ${
                    isDark ? 'border-slate-800' : 'border-slate-200'
                  } print:border-slate-300`}
                >
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr
                        className={
                          isDark
                            ? 'bg-slate-800/80 text-white'
                            : 'bg-[#FAF8F5] text-[#111827]'
                        }
                      >
                        {block.headers.map((h, hi) => (
                          <th key={hi} className="px-3.5 py-2.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody
                      className={`divide-y ${
                        isDark ? 'divide-slate-800' : 'divide-slate-100'
                      }`}
                    >
                      {block.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-3.5 py-2.5 ${
                                ci === 0 ? 'font-semibold' : ''
                              }`}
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

            return (
              <p
                key={idx}
                className={`text-sm sm:text-[15.5px] leading-[1.75] ${
                  isDark ? 'text-slate-200' : 'text-slate-700'
                } print:text-[#1F2937]`}
              >
                {renderInlineBold(block.text)}
              </p>
            );
          })}
        </Card>
      </div>
    </AppShell>
  );
};
