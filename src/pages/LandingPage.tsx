import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Menu,
  Moon,
  Sparkles,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col overflow-x-clip">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/logo-open-dark.png"
              alt="Epeex"
              className="h-8 w-auto object-contain"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0F1E3E]">
              Epeex
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#screens" className="hover:text-[#FF5A5F] transition-colors">
              Every Screen
            </a>
            <a href="#workflow" className="hover:text-[#FF5A5F] transition-colors">
              Curriculum
            </a>
            <a href="#stories" className="hover:text-[#FF5A5F] transition-colors">
              Case Studies
            </a>
            <a href="#blueprint" className="hover:text-[#FF5A5F] transition-colors">
              Blueprint
            </a>
            <Link to="/terms" className="hover:text-[#FF5A5F] transition-colors">
              Terms
            </Link>
          </nav>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="rounded-full px-4 py-2 text-xs sm:text-sm font-bold text-[#0F1E3E] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('/auth?mode=signup')}
              className="rounded-full bg-[#FF5A5F] px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#E0484D] transition-colors cursor-pointer"
            >
              Sign Up
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex sm:hidden h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] text-slate-700"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              <a href="#screens" onClick={() => setMobileMenuOpen(false)}>
                Every Screen
              </a>
              <a href="#workflow" onClick={() => setMobileMenuOpen(false)}>
                Curriculum
              </a>
              <a href="#stories" onClick={() => setMobileMenuOpen(false)}>
                Case Studies
              </a>
              <a href="#blueprint" onClick={() => setMobileMenuOpen(false)}>
                Blueprint
              </a>
            </div>
            <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => navigate('/auth')}
                className="flex-1 rounded-full border border-[#E5E7EB] py-2 text-xs font-bold text-[#0F1E3E]"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => navigate('/auth?mode=signup')}
                className="flex-1 rounded-full bg-[#FF5A5F] py-2 text-xs font-bold text-white"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1 (Flutter.dev Screenshot 5): Multi-Card Hero Collage */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#FF5A5F]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#FF5A5F]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side: Hero Copy */}
            <div className="lg:col-span-5 text-center lg:text-left space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F]">
                <Sparkles className="h-3.5 w-3.5" />
                EPEEX · 12-Week Entrepreneurship Platform
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                Build a real business from anywhere
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                24 structured modules, Indian startup case studies, and your Business Blueprint —
                Modules 01–02 free after sign up, Pro for ₹89 / 4 months.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/auth?mode=signup')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5A5F] px-7 py-3 text-xs sm:text-sm font-bold text-white shadow-lg hover:bg-[#E0484D] transition-colors cursor-pointer"
                >
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/auth')}
                  className="rounded-full border border-white/25 bg-white/10 px-7 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  Sign In
                </button>
              </div>
            </div>

            {/* Right Side: Phone + Floating EPEEX Cards Collage */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Center Hero Phone Mockup */}
              <div className="sm:col-span-6 flex justify-center">
                <div className="w-full max-w-[270px] rounded-[30px] border-4 border-slate-700 bg-[#0B1120] p-4 shadow-2xl">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pb-2 border-b border-white/10">
                    <span className="font-bold text-white">9:41</span>
                    <span className="font-bold text-[#FF5A5F]">EPEEX PRO</span>
                  </div>

                  <div className="mt-3 rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#334155] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                      12-Week Roadmap
                    </p>
                    <p className="mt-1 font-display text-base font-extrabold text-white leading-tight">
                      ALL GOOD.
                      <br />
                      24 MODULES
                    </p>
                    <div className="mt-2.5 h-2 w-full rounded-full bg-white/15 overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-[#FF5A5F]" />
                    </div>
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-white/10 bg-[#111827] p-2.5">
                      <Flame className="h-3.5 w-3.5 text-[#FF5A5F]" />
                      <p className="mt-1 text-[11px] font-bold text-white">Daily Streak</p>
                      <p className="text-[9.5px] text-slate-400">Active learning</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#111827] p-2.5">
                      <Moon className="h-3.5 w-3.5 text-amber-400" />
                      <p className="mt-1 text-[11px] font-bold text-white">Dark Mode</p>
                      <p className="text-[9.5px] text-slate-400">Included in Pro</p>
                    </div>
                  </div>

                  <div className="mt-2.5 rounded-xl border border-[#FF5A5F]/40 bg-[#161F30] p-2.5 flex items-center justify-between">
                    <div>
                      <p className="text-[9.5px] font-bold text-[#FF5A5F]">CAPSTONE</p>
                      <p className="text-[11px] font-extrabold text-white">Business Blueprint</p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FF5A5F]" />
                  </div>
                </div>
              </div>

              {/* Right Stacked EPEEX Cards */}
              <div className="sm:col-span-6 flex flex-col gap-3">
                <div className="rounded-2xl border border-[#FF5A5F]/50 bg-[#161F30] p-4 shadow-xl">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                    Real-World Example · Darwinbox
                  </p>
                  <p className="mt-1 font-hand text-base font-bold text-white">
                    Case Study: Darwinbox → Organisational Problem
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Enterprise HR platform solving payroll &amp; B2B coordination.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-[#FF5A5F] p-3.5 text-white shadow-lg">
                    <p className="text-[10px] font-bold uppercase opacity-90">Month 1</p>
                    <p className="mt-0.5 font-display text-sm font-extrabold">Foundation</p>
                    <p className="mt-1.5 text-[10px] opacity-90">Modules 01–08</p>
                  </div>
                  <div className="rounded-2xl bg-[#10B981] p-3.5 text-white shadow-lg">
                    <p className="text-[10px] font-bold uppercase opacity-90">Month 3</p>
                    <p className="mt-0.5 font-display text-sm font-extrabold">Scaling &amp; Law</p>
                    <p className="mt-1.5 text-[10px] opacity-90">Modules 17–24</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white text-[#111827] p-3.5 shadow-xl flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-[#FF5A5F]">Epeex Pro</p>
                    <p className="font-display text-lg font-extrabold">
                      ₹89 <span className="text-xs font-medium text-slate-500">/ 4 months</span>
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FFF1F1] px-3 py-1 text-xs font-bold text-[#FF5A5F]">
                    24 Modules
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 (Flutter.dev Screenshot 4): "Reach users on every screen" -> "Learn on every screen" */}
      <section id="screens" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-display text-sm font-extrabold text-[#FF5A5F]">
              Every Device
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] leading-[1.08]">
              Learn on every screen
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Study from a single synced account across mobile, tablet, and desktop — with your
              module completion, bookmarks, and Business Blueprint always saved.
            </p>
            <button
              type="button"
              onClick={() => navigate('/auth?mode=signup')}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF5A5F] px-6 py-2.5 text-sm font-bold text-[#FF5A5F] hover:bg-[#FFF1F1] transition-colors cursor-pointer"
            >
              Start learning free
            </button>
          </div>

          <div className="lg:col-span-7 relative">
            {/* Diagonal coral triangle accent (like Flutter.dev blue triangle) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-6 h-80 w-80 bg-gradient-to-br from-[#FF5A5F]/20 to-[#FF5A5F]/45 rotate-12 rounded-3xl"
            />
            <div className="relative grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              {/* Laptop Frame */}
              <div className="sm:col-span-8 rounded-2xl border-4 border-[#1E293B] bg-[#0B1120] p-4 text-white shadow-xl">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-[11px] font-bold text-white">Learn Entrepreneurship</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold">
                    24 Modules
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-[#FF5A5F] p-2.5 text-[10px] font-bold">
                    01–08
                    <span className="block font-normal opacity-90">Foundation</span>
                  </div>
                  <div className="rounded-lg bg-[#334155] p-2.5 text-[10px] font-bold">
                    09–16
                    <span className="block font-normal opacity-90">Strategy</span>
                  </div>
                  <div className="rounded-lg bg-[#10B981] p-2.5 text-[10px] font-bold">
                    17–24
                    <span className="block font-normal opacity-90">Scaling</span>
                  </div>
                </div>
                <div className="mt-3 rounded-lg bg-[#161F30] p-2.5 text-[11px] text-slate-300 flex items-center justify-between">
                  <span>Course Overview &amp; Roadmap</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                </div>
              </div>

              {/* Mobile Frame */}
              <div className="sm:col-span-4 rounded-2xl border-4 border-[#1E293B] bg-white p-3.5 shadow-xl">
                <p className="text-[10px] font-bold uppercase text-[#FF5A5F]">Mobile App</p>
                <p className="mt-1 font-display text-lg font-extrabold text-[#111827]">₹89</p>
                <p className="text-[11px] text-slate-500">4 Months Pro Access</p>
                <div className="mt-3 space-y-1.5 text-[10px] text-slate-600">
                  <div className="rounded-lg bg-[#FAF8F5] px-2.5 py-1.5 font-semibold">
                    ✓ All 24 Modules
                  </div>
                  <div className="rounded-lg bg-[#FAF8F5] px-2.5 py-1.5 font-semibold">
                    ✓ Business Blueprint
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 (Flutter.dev Screenshot 3): "Transform your workflow" -> "Transform your thinking" */}
      <section id="workflow" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Phone + Overlapping Dark Framework Box */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 -top-6 h-56 w-56 rounded-full bg-[#FFF1F1]"
            />
            <div className="relative w-72 rounded-[28px] border-4 border-[#FF5A5F] bg-white p-5 shadow-xl">
              <p className="text-[10px] font-bold uppercase text-slate-400">Module 03 · Lesson</p>
              <h3 className="mt-1 font-display text-lg font-extrabold text-[#0F1E3E]">
                Opportunity Discovery
              </h3>
              <div className="mt-4 mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#FF5A5F]/30">
                <div className="text-center">
                  <p className="font-display text-2xl font-extrabold text-[#FF5A5F]">24</p>
                  <p className="text-[10px] font-semibold text-slate-500">Modules</p>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-slate-500">
                Problem → Idea → Opportunity
              </p>
            </div>

            {/* Overlapping Dark Card (like Flutter's Dart code overlay) */}
            <div className="hidden sm:block absolute -bottom-6 right-0 lg:right-4 w-72 rounded-2xl bg-[#0F172A] p-4 text-xs text-slate-200 shadow-2xl border border-slate-700 font-mono">
              <p className="text-[#FF5A5F] font-bold">// EPEEX Execution Loop</p>
              <p className="mt-1.5">
                <span className="text-emerald-400">1.</span> Listen → Customer pain
              </p>
              <p>
                <span className="text-emerald-400">2.</span> Locate → Root cause
              </p>
              <p>
                <span className="text-emerald-400">3.</span> Link → Value model
              </p>
              <p>
                <span className="text-emerald-400">4.</span> Prove → Real traction
              </p>
            </div>
          </div>

          {/* Right Copy */}
          <div className="lg:col-span-6 space-y-5">
            <p className="font-display text-sm font-extrabold text-[#10B981]">
              Founder Experience
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827] leading-[1.08]">
              Transform your thinking
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-lg">
              Move beyond guesswork with structured frameworks, real Indian compliance lessons,
              financial literacy, and lesson summaries built for practical execution.
            </p>
            <button
              type="button"
              onClick={() => navigate('/auth?mode=signup')}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF5A5F] px-6 py-2.5 text-sm font-bold text-[#FF5A5F] hover:bg-[#FFF1F1] transition-colors cursor-pointer"
            >
              Epeex for founders
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4 (Flutter.dev Screenshot 2): Coral-to-Cream Gradient Card with Pop-Out Phone */}
      <section id="stories" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#FF5A5F] via-[#FF8A8E] to-[#FFF3D6] px-6 py-10 sm:px-12 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-[#111827]">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F1E3E]">
                Real-World Case Studies
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">
                See how top Indian &amp; global startups solve real problems
              </h2>
              <button
                type="button"
                onClick={() => navigate('/auth?mode=signup')}
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#111827] hover:translate-x-1 transition-transform cursor-pointer"
              >
                Explore case studies
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Pop-out Phone Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-64 rounded-[28px] border-4 border-[#111827] bg-white p-4 shadow-2xl lg:-my-16">
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>10:00</span>
                  <span className="font-bold text-[#FF5A5F]">EPEEX PRO</span>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-[11px] font-semibold text-slate-500">4-Month Access</p>
                  <p className="font-display text-3xl font-extrabold text-[#111827]">₹89</p>
                  <span className="mt-1 inline-block rounded-full bg-[#FAF8F5] border border-[#E5E7EB] px-3 py-1 text-[10px] font-semibold text-slate-600">
                    All 24 Modules + Blueprint
                  </span>
                </div>
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">Darwinbox Case</span>
                    <span className="text-emerald-600 font-bold">Included</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">SpaceX &amp; Zerodha</span>
                    <span className="text-emerald-600 font-bold">Included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 (Flutter.dev Screenshot 1): Soft Gradient Card with Geometric Wing */}
      <section id="blueprint" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#FFE4E6] via-[#FFF1F1] to-[#FAF8F5] px-6 py-10 sm:px-12 sm:py-14">
          {/* Geometric folded wing on the right (EPEEX coral + navy, matching Dart wing) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-12 -top-10 h-80 w-80 rotate-45 bg-[#FF5A5F] rounded-3xl opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute right-10 top-12 h-64 w-64 rotate-12 bg-[#1E293B] rounded-2xl opacity-95"
          />

          <div className="relative z-10 max-w-xl space-y-5">
            <p className="font-display text-sm font-extrabold text-[#111827]">
              Business Blueprint
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827] leading-tight">
              EPEEX is powered by a 12-week roadmap built for founders
            </h2>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigate('/auth?mode=signup')}
                className="rounded-full border border-[#111827] px-6 py-2.5 text-xs sm:text-sm font-bold text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
              >
                Create Free Account
              </button>
              <button
                type="button"
                onClick={() => navigate('/auth')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#111827] hover:text-[#FF5A5F] transition-colors cursor-pointer"
              >
                Sign in
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#0F172A] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-7">
          <div className="flex items-center gap-3">
            <img
              src="/logo-open-white.png"
              alt="Epeex"
              className="h-7 w-auto object-contain"
            />
            <span className="text-xs text-slate-400">
              © {new Date().getFullYear()} EPEEX · Learn. Plan. Execute. Grow.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <Link to="/terms" className="hover:text-[#FF5A5F] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy" className="hover:text-[#FF5A5F] transition-colors">
              Privacy Policy
            </Link>
            <a
              href="mailto:epeexofficial@gmail.com"
              className="hover:text-[#FF5A5F] transition-colors"
            >
              epeexofficial@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
