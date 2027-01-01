import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, ChevronDown, ChevronUp, Crown, Lock, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Card, InlineRichText } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { useTheme } from '@/contexts/ThemeContext';
import {
  BUSINESS_DICTIONARY_ENTRIES,
  DICTIONARY_SECTIONS,
} from '@/data/businessDictionary';

const STORAGE_PREFIX = 'epeex_dict_done_v1_';

export const BusinessDictionaryPage: React.FC = () => {
  const navigate = useNavigate();
  const { firebaseUser, effectiveRole } = useAuth();
  const { settings } = useCurriculum();
  const { isDark } = useTheme();
  const hasDictionaryAccess = effectiveRole === 'pro' || effectiveRole === 'admin';
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('001');
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${firebaseUser?.uid || 'guest'}`);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw) as unknown;
      return Array.isArray(parsed) ? new Set(parsed.filter((x): x is string => typeof x === 'string')) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${firebaseUser?.uid || 'guest'}`);
      if (!raw) {
        setCompletedIds(new Set());
        return;
      }
      const parsed = JSON.parse(raw) as unknown;
      setCompletedIds(
        Array.isArray(parsed)
          ? new Set(parsed.filter((x): x is string => typeof x === 'string'))
          : new Set()
      );
    } catch {
      setCompletedIds(new Set());
    }
  }, [firebaseUser?.uid]);

  const toggleCompleted = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        localStorage.setItem(
          `${STORAGE_PREFIX}${firebaseUser?.uid || 'guest'}`,
          JSON.stringify(Array.from(next))
        );
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BUSINESS_DICTIONARY_ENTRIES;
    return BUSINESS_DICTIONARY_ENTRIES.filter(
      (entry) =>
        entry.code.includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.meaning.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q) ||
        entry.application.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const groupedSections = useMemo(() => {
    return DICTIONARY_SECTIONS.map((sec) => ({
      ...sec,
      entries: filteredEntries.filter((e) => e.section === sec.id),
    })).filter((g) => g.entries.length > 0);
  }, [filteredEntries]);

  if (!hasDictionaryAccess) {
    return (
      <AppShell title="EPEEX Business Dictionary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-5">
          <button
            type="button"
            onClick={() => navigate('/learn')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#FF5A5F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Learn
          </button>

          <Card className="p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1F1] text-[#FF5A5F] border border-[#FFD6D8]">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-extrabold text-[#0F1E3E]">
              EPEEX Business Dictionary Locked
            </h2>
            <p className="mt-2 max-w-md mx-auto text-sm text-slate-600 leading-relaxed">
              The 100+ term EPEEX Business Dictionary is included with Epeex Pro (₹
              {settings.pricing.monthlyPriceInr} for 4 months), along with Modules 03–24 and Epeex Blue Print.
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
    <AppShell title="EPEEX Business Dictionary">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <button
          type="button"
          onClick={() => navigate('/learn')}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            isDark
              ? 'text-slate-400 hover:text-white'
              : 'text-slate-500 hover:text-[#111827]'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Learn
        </button>

        {/* Minimal Header */}
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h1
            className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-[#111827]'
            }`}
          >
            EPEEX Business Dictionary
          </h1>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold border ${
              isDark
                ? 'border-slate-700 bg-slate-800/70 text-slate-200'
                : 'border-[#E5E7EB] bg-white text-slate-700'
            }`}
          >
            {completedIds.size}/{BUSINESS_DICTIONARY_ENTRIES.length} Done
          </span>
        </header>

        {/* Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any term (e.g. Revenue, Equity, MRR, SOP)..."
            className={`w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm focus:border-[#FF5A5F] focus:outline-none ${
              isDark
                ? 'border-slate-800 bg-[#0E1525] text-white placeholder:text-slate-500'
                : 'border-[#E5E7EB] bg-white text-[#111827] placeholder:text-slate-400'
            }`}
          />
        </div>

        {/* Sectioned Dictionary List */}
        {groupedSections.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-sm text-slate-500">
              No business terms matched &ldquo;{searchQuery}&rdquo;.
            </p>
          </Card>
        ) : (
          <div className="space-y-7">
            {groupedSections.map((group) => (
              <section key={group.id} className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2 px-0.5">
                  <h2
                    className={`font-display text-xs font-extrabold uppercase tracking-wider ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Section {group.id} — {group.title}
                  </h2>
                  <span className="text-[11px] font-medium text-slate-400">
                    {group.range}
                  </span>
                </div>

                <Card
                  className={`divide-y overflow-hidden p-0 ${
                    isDark
                      ? 'divide-slate-800 border-slate-800 bg-[#0E1525]'
                      : 'divide-slate-100 border-[#E5E7EB] bg-white'
                  }`}
                >
                  {group.entries.map((entry) => {
                    const isOpen =
                      expandedId === entry.id || searchQuery.trim().length > 0;
                    const isDone = completedIds.has(entry.id);

                    return (
                      <div key={entry.id}>
                        <div className="w-full px-4 py-3.5 sm:px-5 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId((prev) => (prev === entry.id ? null : entry.id))
                            }
                            className="flex-1 min-w-0 text-left flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <div className="flex items-baseline gap-2.5 min-w-0">
                              <span className="font-mono text-xs font-bold text-[#FF5A5F] shrink-0">
                                {entry.code}.
                              </span>
                              <span
                                className={`font-display text-sm sm:text-[15px] font-bold truncate ${
                                  isDark ? 'text-slate-100' : 'text-[#111827]'
                                }`}
                              >
                                {entry.title}
                              </span>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4 text-slate-400 shrink-0" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                            )}
                          </button>

                          {/* Right-side Complete Tick Button */}
                          <button
                            type="button"
                            onClick={(e) => toggleCompleted(entry.id, e)}
                            aria-label={
                              isDone
                                ? `Mark ${entry.title} as incomplete`
                                : `Mark ${entry.title} as complete`
                            }
                            title={isDone ? 'Completed' : 'Mark as complete'}
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all cursor-pointer ${
                              isDone
                                ? 'border-emerald-500 bg-emerald-500 text-white shadow-xs'
                                : isDark
                                  ? 'border-slate-700 bg-slate-800/70 text-slate-500 hover:border-emerald-500/60 hover:text-emerald-400'
                                  : 'border-slate-300 bg-[#FAF8F5] text-slate-400 hover:border-emerald-500 hover:text-emerald-600'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                          </button>
                        </div>

                        {isOpen && (
                          <div
                            className={`px-4 pb-4 pt-1 sm:px-5 sm:pb-5 space-y-2.5 text-[13.5px] leading-relaxed ${
                              isDark ? 'text-slate-300' : 'text-slate-700'
                            }`}
                          >
                            <p>
                              <strong className={isDark ? 'text-white' : 'text-[#111827]'}>
                                Meaning:{' '}
                              </strong>
                              <InlineRichText text={entry.meaning} />
                            </p>

                            <p>
                              <strong className={isDark ? 'text-white' : 'text-[#111827]'}>
                                Example:{' '}
                              </strong>
                              <InlineRichText text={entry.example} />
                            </p>

                            {entry.formula && (
                              <p
                                className={`rounded-lg px-3 py-2 font-mono text-xs ${
                                  isDark
                                    ? 'bg-[#070B14] text-slate-200 border border-slate-800'
                                    : 'bg-[#FAF8F5] text-[#111827] border border-slate-200/70'
                                }`}
                              >
                                <strong className="font-sans">
                                  {entry.formulaLabel || 'Formula'}:{' '}
                                </strong>
                                {entry.formula}
                              </p>
                            )}

                            <p>
                              <strong className={isDark ? 'text-white' : 'text-[#111827]'}>
                                Business Application:{' '}
                              </strong>
                              <InlineRichText text={entry.application} />
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </Card>
              </section>
            ))}
          </div>
        )}

        {/* End of Part 01 Summary */}
        <Card
          className={`p-5 space-y-1.5 text-xs sm:text-sm ${
            isDark
              ? 'border-slate-800 bg-[#0E1525] text-slate-300'
              : 'border-[#E5E7EB] bg-white text-slate-600'
          }`}
        >
          <p className="font-display font-bold text-[#FF5A5F]">
            Completion: 100 / 1,000 Business Terms
          </p>
          <p>
            <strong className={isDark ? 'text-white' : 'text-[#111827]'}>
              Learning Outcome:{' '}
            </strong>
            After completing this section, learners should understand the essential vocabulary
            used in business fundamentals, accounting, finance, startup investments, revenue
            models, sales and organizational management.
          </p>
        </Card>
      </div>
    </AppShell>
  );
};
