import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Crown,
  FileText,
  Layers,
  Moon,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const STAGES = [
  {
    stage: 'Month 1 · Weeks 1–4',
    title: 'Foundation & Business Creation',
    modules: 'Modules 01–08',
    summary:
      'Entrepreneurial Mindset, Business Fundamentals, Opportunity Discovery, Creative Innovation, Market Intelligence, Customer Discovery, Business Models & Lean Design.',
  },
  {
    stage: 'Month 2 · Weeks 5–8',
    title: 'Product, Strategy, Growth & Operations',
    modules: 'Modules 09–16',
    summary:
      'Product Development, Competitive Strategy, Strategic Management, Marketing & Branding, Sales & Acquisition, Financial Literacy, Financial Management & Operations.',
  },
  {
    stage: 'Month 3 · Weeks 9–12',
    title: 'Management, Technology & Scaling',
    modules: 'Modules 17–24',
    summary:
      'Indian Business Law & Compliance, Leadership & People, Business Communication, Digital Transformation, Business Analytics, Risk & Resilience, Expansion & Governance.',
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111827] flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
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
            <a href="#about" className="hover:text-[#FF5A5F] transition-colors">
              About
            </a>
            <a href="#curriculum" className="hover:text-[#FF5A5F] transition-colors">
              Curriculum
            </a>
            <a href="#pricing" className="hover:text-[#FF5A5F] transition-colors">
              Pricing
            </a>
            <Link to="/terms" className="hover:text-[#FF5A5F] transition-colors">
              Terms
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="rounded-full px-4 py-2 text-xs sm:text-sm font-bold text-[#0F1E3E] hover:text-[#FF5A5F] transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('/auth?mode=signup')}
              className="rounded-full bg-[#FF5A5F] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#E0484D] transition-colors cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-6 sm:pt-10 pb-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155] px-6 py-12 sm:px-12 sm:py-16 text-white shadow-xl">
          {/* Subtle decorative geometric glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#FF5A5F]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 bottom-8 hidden lg:flex h-52 w-52 items-center justify-center rounded-3xl border border-white/10 bg-white/5 rotate-12"
          >
            <div className="h-32 w-32 rounded-2xl border border-[#FF5A5F]/40 bg-gradient-to-br from-[#FF5A5F]/25 to-transparent -rotate-12 flex items-center justify-center">
              <Sparkles className="h-10 w-10 text-[#FF5A5F]" />
            </div>
          </div>

          <div className="relative z-10 max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F]">
              EPEEX · 12-Week Entrepreneurship Program
            </span>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Learn Entrepreneurship. Build With Clarity.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Master business fundamentals, competitive strategy, finance, Indian compliance, and
              execution through a structured 24-module curriculum built for aspiring founders.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/auth?mode=signup')}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A5F] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#E0484D] transition-colors cursor-pointer"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                Explore 24 Modules
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About / Value Pillars */}
      <section id="about" className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: BookOpen,
              title: '24 Structured Modules',
              desc: 'Step-by-step lessons from mindset and idea discovery to scaling and governance.',
            },
            {
              icon: FileText,
              title: 'Business Blueprint',
              desc: 'Turn what you learn into an execution-ready blueprint for your own venture.',
            },
            {
              icon: ShieldCheck,
              title: 'India-Ready Compliance',
              desc: 'Practical coverage of Indian business structures, GST, contracts, and IP.',
            },
            {
              icon: Moon,
              title: 'Cloud Sync & Dark Mode',
              desc: 'Save progress across devices with optional Dark Mode on Epeex Pro.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_10px_-2px_rgba(17,24,39,0.05)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1F1] text-[#FF5A5F]">
                <item.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-3.5 font-display text-base font-extrabold text-[#111827]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Month Curriculum Section */}
      <section id="curriculum" className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 space-y-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF5A5F]">
            <Layers className="h-4 w-4" />
            12-Week Roadmap
          </span>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#0F1E3E]">
            Structured from First Idea to Scale
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Start with Modules 01–02 free after sign up, then unlock the full 24-module journey and
            Business Blueprint Capstone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STAGES.map((item) => (
            <div
              key={item.stage}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_10px_-2px_rgba(17,24,39,0.05)] flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                  {item.stage}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 text-xs font-bold text-[#0F1E3E]">
                {item.modules}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing & CTA Banner */}
      <section id="pricing" className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-4 pb-12">
        <div className="rounded-3xl bg-[#1E293B] px-6 py-10 sm:px-12 sm:py-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-lg">
          <div className="space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF5A5F]">
              <Crown className="h-4 w-4" />
              Simple Access
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              Start Free. Unlock Everything for ₹89 / 4 Months.
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Free after login: Course Overview + Modules 01 &amp; 02
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Epeex Pro (₹89 / 4 months): All 24 Modules + Business Blueprint + Dark Mode
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/auth?mode=signup')}
              className="rounded-full bg-[#FF5A5F] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-[#E0484D] transition-colors cursor-pointer"
            >
              Create Free Account
            </button>
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Dark Charcoal Footer */}
      <footer className="mt-auto bg-[#0F172A] text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-7">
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
