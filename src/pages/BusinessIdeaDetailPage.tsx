import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  Coins,
  Layers,
  Megaphone,
  Milestone,
  Package,
  SearchCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Primitives';
import { PUBLISHED_BUSINESS_IDEAS } from '@/data/businessIdeas';
import { cn } from '@/lib/utils';

const SAVED_BI_STORAGE_KEY = 'epeex_saved_business_ideas_v1';

export const BusinessIdeaDetailPage: React.FC = () => {
  const { ideaId } = useParams<{ ideaId: string }>();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  const idea = PUBLISHED_BUSINESS_IDEAS.find((item) => item.id === ideaId);

  useEffect(() => {
    if (!idea) return;
    try {
      const raw = localStorage.getItem(SAVED_BI_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setIsSaved(parsed.includes(idea.id));
        }
      }
    } catch {
      // Ignore malformed storage
    }
  }, [idea]);

  const toggleSave = () => {
    if (!idea) return;
    try {
      const raw = localStorage.getItem(SAVED_BI_STORAGE_KEY);
      const current: string[] = raw ? JSON.parse(raw) : [];
      const next = current.includes(idea.id)
        ? current.filter((x) => x !== idea.id)
        : [...current, idea.id];
      localStorage.setItem(SAVED_BI_STORAGE_KEY, JSON.stringify(next));
      setIsSaved(next.includes(idea.id));
    } catch {
      setIsSaved((prev) => !prev);
    }
  };

  if (!idea) {
    return (
      <AppShell title="Business Idea">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <EmptyState
            title="Business idea not found"
            description="This business idea may have been unpublished or moved."
            actionLabel="Browse All Ideas"
            onAction={() => navigate('/bi')}
          />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={idea.title}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Top Back & Save Bar */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/bi')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#FF5A5F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            All Business Ideas
          </button>

          <button
            type="button"
            onClick={toggleSave}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer',
              isSaved
                ? 'border-[#FF5A5F] bg-[#FFF1F1] text-[#FF5A5F]'
                : 'border-[#E5E7EB] bg-white text-slate-700 hover:border-[#FF5A5F]/50'
            )}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isSaved ? 'currentColor' : 'none'}
            />
            {isSaved ? 'Selected / Saved' : 'Select Idea'}
          </button>
        </div>

        {/* Hero Blueprint Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3E] to-[#1E293B] p-6 text-white shadow-md space-y-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A5F]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
              <Sparkles className="h-3 w-3" />
              {idea.category} · Execution Blueprint
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {idea.title}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {idea.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Investment
              </p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-white">
                {idea.investmentRange}
              </p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Time to Launch
              </p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-white">
                {idea.timeToLaunch}
              </p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Complexity
              </p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-white">
                {idea.difficulty}
              </p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Margin Potential
              </p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-emerald-300">
                {idea.potentialMargin}
              </p>
            </div>
          </div>
        </div>

        {/* 1. Market Research */}
        <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
              <SearchCheck className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-[#111827]">
              1. Market Research
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {idea.marketResearch.overview}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-[#FAF8F5] p-3.5 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F1E3E]">
                Demand Drivers
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                {idea.marketResearch.demandDrivers.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A5F]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-[#FAF8F5] p-3.5 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F1E3E]">
                Key Insights
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                {idea.marketResearch.keyInsights.map((k, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        {/* 2. Target Audience */}
        <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-[#111827]">
              2. Target Audience
            </h2>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A5F]">
              Primary Segment
            </p>
            <p className="text-sm font-bold text-[#111827]">
              {idea.targetAudience.primarySegment}
            </p>
            <p className="text-xs text-slate-600">{idea.targetAudience.profile}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Customer Pain Points
            </p>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {idea.targetAudience.painPoints.map((p, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF5A5F] mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* 3. Investment & 4. Business Model + 5. Revenue Streams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
                  <Wallet className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-extrabold text-[#111827]">
                  3. Investment
                </h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                Est. {idea.investment.totalEstimate}
              </span>
            </div>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {idea.investment.breakdown.map((row, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs bg-white"
                >
                  <span className="text-slate-700 font-medium">{row.item}</span>
                  <span className="font-bold text-[#111827] shrink-0">
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
                <Layers className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#111827]">
                4. Business Model
              </h2>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              <p>
                <strong className="text-[#111827]">Value Proposition: </strong>
                {idea.businessModel.valueProposition}
              </p>
              <p>
                <strong className="text-[#111827]">Delivery Model: </strong>
                {idea.businessModel.deliveryModel}
              </p>
              <div className="rounded-xl bg-[#FAF8F5] border border-slate-200 p-3 text-xs text-slate-700">
                <strong className="text-[#0F1E3E]">Unit Economics: </strong>
                {idea.businessModel.unitEconomicsNote}
              </div>
            </div>
          </Card>
        </div>

        {/* 5. Revenue Streams & 6. Marketing Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Coins className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#111827]">
                5. Revenue Streams
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              {idea.revenueStreams.map((rev, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{rev}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
                <Megaphone className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#111827]">
                6. Marketing Strategy
              </h2>
            </div>
            <p className="text-xs font-semibold text-[#0F1E3E] bg-[#FAF8F5] rounded-xl p-3 border border-slate-200">
              Positioning: {idea.marketingStrategy.positioning}
            </p>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="font-bold uppercase tracking-wider text-slate-500">
                Channels & Launch Tactics
              </p>
              {[
                ...idea.marketingStrategy.channels,
                ...idea.marketingStrategy.launchTactics,
              ].map((m, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A5F]" />
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* 7. Required Resources */}
        <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
              <Package className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-[#111827]">
              7. Required Resources
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#FAF8F5] p-3.5 space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F1E3E]">
                Team & Skills
              </p>
              {idea.requiredResources.teamAndSkills.map((t, i) => (
                <p key={i} className="text-xs text-slate-700 leading-relaxed">
                  • {t}
                </p>
              ))}
            </div>
            <div className="rounded-xl bg-[#FAF8F5] p-3.5 space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F1E3E]">
                Tools & Tech
              </p>
              {idea.requiredResources.toolsAndTech.map((t, i) => (
                <p key={i} className="text-xs text-slate-700 leading-relaxed">
                  • {t}
                </p>
              ))}
            </div>
            <div className="rounded-xl bg-[#FAF8F5] p-3.5 space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F1E3E]">
                Suppliers & Compliance
              </p>
              {idea.requiredResources.suppliersAndCompliance.map((t, i) => (
                <p key={i} className="text-xs text-slate-700 leading-relaxed">
                  • {t}
                </p>
              ))}
            </div>
          </div>
        </Card>

        {/* 8. Key Challenges & Mitigation */}
        <Card className="p-5 sm:p-6 space-y-3 border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-[#111827]">
              8. Challenges & Risk Mitigation
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {idea.challenges.map((c, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5"
              >
                <p className="text-xs font-extrabold text-rose-700">
                  Challenge: {c.risk}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-emerald-700">Mitigation: </strong>
                  {c.mitigation}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* 9. Step-by-Step Execution Roadmap */}
        <Card className="p-5 sm:p-6 space-y-4 border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F1E3E] text-white">
              <Milestone className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-[#111827]">
              9. Step-by-Step Execution Roadmap
            </h2>
          </div>
          <div className="space-y-3">
            {idea.executionRoadmap.map((stage, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-[#FAF8F5] p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#FF5A5F] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {stage.phase}
                  </span>
                  <h3 className="font-display text-sm font-extrabold text-[#111827]">
                    {stage.title}
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {stage.steps.map((s, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF5A5F] mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
};
