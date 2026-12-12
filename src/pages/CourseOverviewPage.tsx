import React from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  ChevronLeft,
  Compass,
  GraduationCap,
  Lightbulb,
  Rocket,
  TrendingUp,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Card } from '@/components/ui/Primitives';
import { COURSE_OVERVIEW } from '@/data/courseOverview';

const PARTICIPANT_ICONS = [GraduationCap, Briefcase, Lightbulb];
const BENEFIT_ICONS = [Compass, TrendingUp, Rocket];

export const CourseOverviewPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <AppShell title="Course Overview" hideHeader>
      {/* Navy Top Header */}
      <div className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <button
                type="button"
                onClick={() => navigate('/learn')}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
                aria-label="Back to Learn"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
                  {COURSE_OVERVIEW.totalWeeks} Weeks Course · {COURSE_OVERVIEW.totalModules} Modules
                </p>
                <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                  Course Overview
                </h1>
              </div>
            </div>

            <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-50">
              12 Weeks
            </span>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-blue-100/90 leading-relaxed">
            {COURSE_OVERVIEW.description}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-6">
        {/* 12-Week Structure Breakdown */}
        <Card className="p-5 space-y-3.5">
          <div className="flex items-center gap-2 text-[#1D6CE0]">
            <Calendar className="h-4.5 w-4.5" />
            <span className="text-[11px] font-bold uppercase tracking-wider">
              12-Week Program Structure
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { week: 'Weeks 1 - 4', modules: 'Modules 01 – 08', focus: 'Business Core & Finance' },
              { week: 'Weeks 5 - 8', modules: 'Modules 09 – 16', focus: 'Market, Sales & Supply Chain' },
              { week: 'Weeks 9 - 12', modules: 'Modules 17 – 24', focus: 'Risk, Ventures & Case Study' },
            ].map((item) => (
              <button
                key={item.week}
                type="button"
                onClick={() => navigate(`/learn?week=${encodeURIComponent(item.week)}`)}
                className="rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] p-3.5 text-left hover:border-[#9CC2F6] transition-colors cursor-pointer"
              >
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#1D6CE0]">
                  {item.week}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#0F1E3E]">
                  {item.modules}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{item.focus}</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Course Participants */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0C1D4A]">
            Course Participants
          </h2>
          <div className="space-y-2.5">
            {COURSE_OVERVIEW.participants.map((item, idx) => {
              const Icon = PARTICIPANT_ICONS[idx] ?? GraduationCap;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-gradient-to-r from-[#0C1D4A] to-[#1D3E84] p-4 text-white flex items-center gap-4 shadow-xs"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#0C1D4A]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-extrabold tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Course Benefits */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0C1D4A]">
            Course Benefits
          </h2>

          <Card className="p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0C1D4A] text-white">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D6CE0]">
                  Outcome
                </p>
                <h3 className="font-display text-base font-extrabold text-[#0F1E3E]">
                  {COURSE_OVERVIEW.benefitsCenterLabel}
                </h3>
              </div>
            </div>

            <div className="space-y-2.5">
              {COURSE_OVERVIEW.benefits.map((benefit, idx) => {
                const Icon = BENEFIT_ICONS[idx] ?? Compass;
                return (
                  <div
                    key={benefit.id}
                    className="rounded-xl bg-[#0C1D4A] px-4 py-3.5 text-white flex items-center gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0C1D4A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-xs sm:text-sm font-extrabold tracking-wide">
                        {benefit.title}
                      </h4>
                      <p className="text-xs text-blue-100">{benefit.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </section>

        {/* Course Follow Up */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0C1D4A]">
            Course Follow Up
          </h2>

          <Card className="p-5 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white">
              {COURSE_OVERVIEW.followUpLabel}
            </div>

            <div className="space-y-2.5">
              {COURSE_OVERVIEW.followUpSteps.map((step, idx) => (
                <div
                  key={idx}
                  className={
                    idx === 0
                      ? 'rounded-xl bg-[#0F3D73] text-white px-4 py-3.5 text-sm font-semibold'
                      : idx === 1
                        ? 'rounded-xl bg-[#9BC8EE] text-[#0F1E3E] px-4 py-3.5 text-sm font-semibold'
                        : 'rounded-xl bg-[#8FB2EC] text-[#0F1E3E] px-4 py-3.5 text-sm font-semibold'
                  }
                >
                  {step}
                </div>
              ))}
            </div>
          </Card>
        </section>

        <Button size="lg" className="w-full" onClick={() => navigate('/learn')}>
          Browse All 24 Modules
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </AppShell>
  );
};
