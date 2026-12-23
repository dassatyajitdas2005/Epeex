import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  Crown,
  FileText,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';

interface BlueprintSection {
  id: string;
  monthLabel: string;
  title: string;
  prompt: string;
  placeholder: string;
}

const BLUEPRINT_SECTIONS: BlueprintSection[] = [
  {
    id: 'foundation',
    monthLabel: 'Month 1 · Foundation & Business Creation (Modules 01–08)',
    title: '1. Problem, Customer & Business Model',
    prompt:
      'Define the real customer problem you discovered, your Ideal Customer Profile (ICP), core value proposition, and how your business creates, delivers, and captures value.',
    placeholder:
      'e.g. Target customer, core problem, Business Model Canvas summary, and key MVP assumption...',
  },
  {
    id: 'product-strategy',
    monthLabel: 'Month 2 · Product, Strategy, Growth & Operations (Modules 09–16)',
    title: '2. Product Architecture, Competitive Moat & Go-To-Market',
    prompt:
      'Outline your V1 product scope (MoSCoW), your competitive positioning & economic moat, marketing/sales acquisition funnel, and unit economics / break-even plan.',
    placeholder:
      'e.g. V1 core features, differentiation/moat, acquisition channel, pricing & cash-flow plan...',
  },
  {
    id: 'operations-scaling',
    monthLabel: 'Month 3 · Management, Technology & Scaling (Modules 17–24)',
    title: '3. Legal, Leadership, Tech Stack, Risk & Scaling Roadmap',
    prompt:
      'Detail your legal & compliance structure, team & leadership plan, digital tools & analytics KPIs, top business risks, and 12-month expansion & sustainability plan.',
    placeholder:
      'e.g. Legal structure, key roles, KPIs, top 3 risks & mitigations, and Year 1 scaling milestones...',
  },
];

const STORAGE_KEY = 'epeex_business_blueprint_v1';

export const BusinessBlueprintPage: React.FC = () => {
  const navigate = useNavigate();
  const { effectiveRole } = useAuth();
  const { settings } = useCurriculum();
  const { overallProgress } = useCurriculum();

  const [projectTitle, setProjectTitle] = useState<string>('');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          projectTitle?: string;
          notes?: Record<string, string>;
        };
        if (parsed.projectTitle) setProjectTitle(parsed.projectTitle);
        if (parsed.notes) setNotes(parsed.notes);
      }
    } catch {
      // Ignore malformed local storage
    }
  }, []);

  const completedSections = useMemo(
    () =>
      BLUEPRINT_SECTIONS.filter((s) => (notes[s.id] ?? '').trim().length >= 20)
        .length,
    [notes]
  );

  const blueprintPercent = Math.round(
    (completedSections / BLUEPRINT_SECTIONS.length) * 100
  );

  const handleSave = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ projectTitle, notes, updatedAt: new Date().toISOString() })
    );
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleReset = () => {
    setProjectTitle('');
    setNotes({});
    localStorage.removeItem(STORAGE_KEY);
  };

  const hasBlueprintAccess = effectiveRole === 'pro' || effectiveRole === 'admin';

  if (!hasBlueprintAccess) {
    return (
      <AppShell title="Business Blueprint Project">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-5">
          <button
            type="button"
            onClick={() => navigate('/learn')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#FF5A5F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to 12-Week Curriculum
          </button>

          <Card className="p-6 sm:p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1F1] text-[#FF5A5F] border border-[#FFD6D8]">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-extrabold text-[#0F1E3E]">
              Business Blueprint Locked
            </h2>
            <p className="mt-2 max-w-md mx-auto text-sm text-slate-600 leading-relaxed">
              The Business Blueprint Capstone Project is included with Epeex Pro (₹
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
    <AppShell title="Business Blueprint Project">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        <button
          type="button"
          onClick={() => navigate('/learn')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#FF5A5F] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to 12-Week Curriculum
        </button>

        {/* Capstone Header Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3E] to-[#1E293B] p-6 text-white shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A5F]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                <Sparkles className="h-3.5 w-3.5" />
                Final Capstone · After Module 24
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Business Blueprint Project
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Bring together everything from your 3-Month (12-Week) EPEEX journey
                into one complete, investor- and execution-ready Business Blueprint.
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-left sm:text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Course Progress
              </p>
              <p className="font-display text-lg font-extrabold text-white">
                {overallProgress.completedModules} / {overallProgress.totalModules} Modules
              </p>
              <p className="text-[11px] text-emerald-300 font-semibold">
                Blueprint {blueprintPercent}% Complete
              </p>
            </div>
          </div>
        </div>

        {/* Venture Name */}
        <Card className="p-5 space-y-2 border-[#E5E7EB]">
          <label
            htmlFor="blueprint-title"
            className="block font-display text-sm font-bold text-[#111827]"
          >
            Venture / Business Name
          </label>
          <input
            id="blueprint-title"
            type="text"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            placeholder="Enter your startup or business name..."
            className="w-full rounded-xl border border-[#E5E7EB] bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#FF5A5F] focus:bg-white focus:outline-none transition-colors"
          />
        </Card>

        {/* 3-Stage Blueprint Sections */}
        <div className="space-y-4">
          {BLUEPRINT_SECTIONS.map((section) => {
            const val = notes[section.id] ?? '';
            const isDone = val.trim().length >= 20;

            return (
              <Card key={section.id} className="p-5 space-y-3 border-[#E5E7EB]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                      {section.monthLabel}
                    </p>
                    <h2 className="mt-0.5 font-display text-base sm:text-lg font-extrabold text-[#111827]">
                      {section.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      {section.prompt}
                    </p>
                  </div>
                  {isDone && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Drafted
                    </span>
                  )}
                </div>

                <textarea
                  rows={5}
                  value={val}
                  onChange={(e) =>
                    setNotes((prev) => ({ ...prev, [section.id]: e.target.value }))
                  }
                  placeholder={section.placeholder}
                  className="w-full rounded-xl border border-[#E5E7EB] bg-slate-50/70 p-3.5 text-sm text-[#111827] focus:border-[#FF5A5F] focus:bg-white focus:outline-none transition-colors leading-relaxed"
                />
              </Card>
            );
          })}
        </div>

        {/* Save / Reset Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleReset}
            className="text-slate-600"
          >
            <RotateCcw className="h-4 w-4" />
            Clear Draft
          </Button>

          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="text-xs font-bold text-emerald-600">
                Blueprint saved locally!
              </span>
            )}
            <Button
              type="button"
              size="sm"
              onClick={handleSave}
              className="bg-[#FF5A5F] text-white hover:bg-[#E0484D]"
            >
              <FileText className="h-4 w-4" />
              Save Business Blueprint
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
