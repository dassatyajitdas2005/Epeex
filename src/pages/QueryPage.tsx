import React, { useMemo, useState } from 'react';
import { Calculator, ChevronRight, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Badge, Card } from '@/components/ui/Primitives';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { formatCurrencyInr } from '@/lib/utils';

const QUICK_TOPICS = ['Finance', 'Marketing', 'Sales', 'Supply Chain', 'Technology', 'Social Venture'];

export const QueryPage: React.FC = () => {
  const navigate = useNavigate();
  const { modules, lessons } = useCurriculum();
  const [query, setQuery] = useState('');

  // Interactive Break-Even Calculator state
  const [fixedCost, setFixedCost] = useState(50000);
  const [unitPrice, setUnitPrice] = useState(1500);
  const [variableCost, setVariableCost] = useState(500);

  const contributionMargin = Math.max(0, unitPrice - variableCost);
  const breakEvenUnits =
    contributionMargin > 0 ? Math.ceil(fixedCost / contributionMargin) : null;

  const publishedLessons = useMemo(
    () => lessons.filter((l) => l.status === 'published'),
    [lessons]
  );

  const publishedModules = useMemo(
    () => modules.filter((m) => m.status === 'published').sort((a, b) => a.order - b.order),
    [modules]
  );

  // Search across all 24 modules and any published lessons
  const matchedModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return publishedModules.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        `module ${m.order}`.includes(q) ||
        (m.weekGroup ?? '').toLowerCase().includes(q)
    );
  }, [publishedModules, query]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return publishedLessons
      .filter((les) => {
        if (
          les.title.toLowerCase().includes(q) ||
          les.description.toLowerCase().includes(q)
        ) {
          return true;
        }
        const inSummary = les.summary?.some((s) => s.toLowerCase().includes(q));
        if (inSummary) return true;
        return les.contentBlocks.some((b) => {
          if (b.type === 'paragraph' || b.type === 'heading') {
            return b.text.toLowerCase().includes(q);
          }
          if (b.type === 'terminology') {
            return b.terms.some(
              (t) =>
                t.term.toLowerCase().includes(q) ||
                t.definition.toLowerCase().includes(q)
            );
          }
          return false;
        });
      })
      .slice(0, 10);
  }, [publishedLessons, query]);

  return (
    <AppShell title="Query" hideHeader>
      <div className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-7">
          <p className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
            Instant Lookup & Tools
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold">
            Topic Query
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-blue-100/90">
            Search any business concept, term, or formula across all chapters.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Search Box */}
        <Card className="p-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search concepts, definitions, GST, MVP, valuation..."
              className="w-full rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] pl-10 pr-4 py-2.5 text-sm text-[#0F1E3E] placeholder:text-slate-400 focus:border-[#1D6CE0] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_TOPICS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="rounded-full border border-[#DCE6F2] bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:border-[#1D6CE0] hover:text-[#1D6CE0] cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </Card>

        {/* Search Results */}
        {query.trim() && (
          <section className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Matching Modules & Lessons ({matchedModules.length + searchResults.length})
            </p>
            {matchedModules.length === 0 && searchResults.length === 0 ? (
              <Card className="p-5 text-center text-sm text-slate-500">
                No modules or topics matched "{query}".
              </Card>
            ) : (
              <>
                {matchedModules.map((mod) => (
                  <button
                    key={mod.moduleId}
                    type="button"
                    onClick={() => navigate(`/learn/module/${mod.moduleId}`)}
                    className="w-full text-left rounded-2xl border border-[#DCE6F2] bg-white p-4 hover:border-[#9CC2F6] transition-all flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <Badge variant="blue" className="mb-1">
                        Module {mod.order} · {mod.weekGroup ?? '12 Weeks'}
                      </Badge>
                      <h3 className="font-display text-sm font-bold text-[#0F1E3E]">
                        {mod.title}
                      </h3>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#1D6CE0] shrink-0" />
                  </button>
                ))}
                {searchResults.map((les) => {
                const mod = modules.find((m) => m.moduleId === les.moduleId);
                return (
                  <button
                    key={les.lessonId}
                    type="button"
                    onClick={() => navigate(`/learn/lesson/${les.lessonId}`)}
                    className="w-full text-left rounded-2xl border border-[#DCE6F2] bg-white p-4 hover:border-[#9CC2F6] transition-all flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      {mod && (
                        <Badge variant="blue" className="mb-1">
                          Module {mod.order} · {mod.title}
                        </Badge>
                      )}
                      <h3 className="font-display text-sm font-bold text-[#0F1E3E]">
                        {les.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                        {les.description}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#1D6CE0] shrink-0" />
                  </button>
                );
              })}
              </>
            )}
          </section>
        )}

        {/* Practical Break-Even Calculator */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#1D6CE0]">
            <Calculator className="h-4.5 w-4.5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Quick Break-Even Calculator
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Monthly Fixed Costs (₹)
              </label>
              <input
                type="number"
                min={0}
                value={fixedCost}
                onChange={(e) => setFixedCost(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#DCE6F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Selling Price / Unit (₹)
              </label>
              <input
                type="number"
                min={0}
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#DCE6F2] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Variable Cost / Unit (₹)
              </label>
              <input
                type="number"
                min={0}
                value={variableCost}
                onChange={(e) => setVariableCost(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#DCE6F2] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#EEF5FF] border border-[#C9DDFB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs text-slate-600">
                Contribution Margin:{' '}
                <strong className="text-[#0F1E3E]">{formatCurrencyInr(contributionMargin)}</strong>{' '}
                / unit
              </p>
              <p className="font-display text-base font-extrabold text-[#0F1E3E] mt-0.5">
                {breakEvenUnits !== null
                  ? `Break-Even: ${breakEvenUnits} units / month`
                  : 'Selling price must exceed variable cost'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/learn/module/mod-06')}
              className="text-xs font-bold text-[#1D6CE0] hover:underline text-left sm:text-right cursor-pointer"
            >
              Open Finance Module (Module 6) →
            </button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
};
