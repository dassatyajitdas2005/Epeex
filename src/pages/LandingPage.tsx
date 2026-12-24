import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Compass,
  GraduationCap,
  Lightbulb,
  Mail,
  Megaphone,
  Menu,
  MessageCircleHeart,
  Rocket,
  Scale,
  Star,
  Users,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickEmail, setQuickEmail] = useState('');

  const handleQuickStart = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/auth?mode=signup');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#111827] flex flex-col overflow-x-clip">
      {/* Clean Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E7EB]/80 bg-[#FAF8F5]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/logo-open-dark.png"
              alt="Epeex"
              className="h-8 w-auto object-contain"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#111827]">
              Epeex
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#curriculum" className="hover:text-[#FF5A5F] transition-colors">
              Curriculum
            </a>
            <a href="#categories" className="hover:text-[#FF5A5F] transition-colors">
              Categories
            </a>
            <a href="#how-it-works" className="hover:text-[#FF5A5F] transition-colors">
              Roadmap
            </a>
            <a href="#pricing" className="hover:text-[#FF5A5F] transition-colors">
              Pro Plan
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/auth?mode=signup')}
              className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#111827] hover:border-[#111827] transition-colors cursor-pointer"
            >
              Sign up
            </button>
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="rounded-xl border border-[#111827] bg-[#FF5A5F] px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_2px_0_#111827] hover:bg-[#E0484D] transition-colors cursor-pointer"
            >
              Login
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex sm:hidden h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-slate-700"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              <a href="#curriculum" onClick={() => setMobileMenuOpen(false)}>
                Curriculum
              </a>
              <a href="#categories" onClick={() => setMobileMenuOpen(false)}>
                Categories
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>
                Roadmap
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Pro Plan
              </a>
            </div>
            <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => navigate('/auth?mode=signup')}
                className="flex-1 rounded-xl border border-[#E5E7EB] py-2 text-xs font-bold text-[#111827]"
              >
                Sign up
              </button>
              <button
                type="button"
                onClick={() => navigate('/auth')}
                className="flex-1 rounded-xl border border-[#111827] bg-[#FF5A5F] py-2 text-xs font-bold text-white"
              >
                Login
              </button>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1 (Learnify-style Editorial Illustrated Hero) */}
      <section className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy + CTA + 3 Stat Cards */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#111827] leading-[1.06]">
                Find the right{' '}
                <span className="text-[#FF5A5F]">business</span> path for you
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
                Structured entrepreneurship learning built for Indian founders — 24 practical
                modules, real startup case studies, and your own Business Blueprint.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/auth?mode=signup')}
                  className="rounded-xl border border-[#111827] bg-[#FF5A5F] px-6 py-3 text-sm font-bold text-white shadow-[0_3px_0_#111827] hover:bg-[#E0484D] transition-all cursor-pointer"
                >
                  Start learning
                </button>
                <a
                  href="#categories"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#FF5A5F] hover:underline"
                >
                  Explore curriculum
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* 3 Learnify-style Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 max-w-xl">
                <div className="rounded-2xl border border-[#111827] bg-white p-4 shadow-[0_3px_0_#111827]">
                  <span className="inline-block rounded-full border border-[#111827]/20 bg-[#EDE9FE] px-2.5 py-0.5 text-[10px] font-bold text-[#4C1D95]">
                    Education
                  </span>
                  <p className="mt-2.5 text-xs text-slate-500 font-medium">modules</p>
                  <p className="font-display text-2xl font-extrabold text-[#111827]">+24</p>
                </div>

                <div className="rounded-2xl border border-[#111827] bg-[#DDD6FE] p-4 shadow-[0_3px_0_#111827]">
                  <span className="inline-block rounded-full border border-[#111827]/20 bg-[#FDE047] px-2.5 py-0.5 text-[10px] font-bold text-[#111827]">
                    Roadmap
                  </span>
                  <p className="mt-2.5 text-xs text-slate-700 font-medium">structured</p>
                  <p className="font-display text-2xl font-extrabold text-[#111827]">12 Weeks</p>
                </div>

                <div className="rounded-2xl border border-[#111827] bg-[#FCD34D] p-4 shadow-[0_3px_0_#111827]">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#111827]/20 bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#111827]">
                    <Star className="h-3 w-3 text-[#FF5A5F]" fill="currentColor" />
                    Pro · 4m
                  </span>
                  <p className="mt-2.5 text-xs text-slate-800 font-medium">full access</p>
                  <p className="font-display text-2xl font-extrabold text-[#111827]">₹89</p>
                </div>
              </div>
            </div>

            {/* Right Side: Founder Badge + Custom Pencil Illustration */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-between gap-6">
              <div className="text-center lg:text-right space-y-2">
                <p className="text-xs font-bold text-slate-700">Modules 01–02 free after login</p>
                <div className="inline-flex items-center -space-x-2">
                  {['SD', 'AK', 'RP', 'NK'].map((init, idx) => (
                    <span
                      key={init}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#111827] font-display text-xs font-extrabold ${
                        idx === 0
                          ? 'bg-[#FF5A5F] text-white'
                          : idx === 1
                            ? 'bg-[#FCD34D] text-[#111827]'
                            : idx === 2
                              ? 'bg-[#DDD6FE] text-[#111827]'
                              : 'bg-[#A7F3D0] text-[#111827]'
                      }`}
                    >
                      {init}
                    </span>
                  ))}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#111827] bg-[#FCD34D] font-display text-xs font-extrabold text-[#111827]">
                    24+
                  </span>
                </div>
              </div>

              {/* Hand-drawn Style SVG Illustration (Founder riding pencil with stars) */}
              <svg
                viewBox="0 0 360 270"
                className="w-full max-w-sm h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Sparkle Stars */}
                <path
                  d="M68 42 L73 56 L88 56 L76 65 L80 79 L68 70 L56 79 L60 65 L48 56 L63 56 Z"
                  fill="#FBBF24"
                />
                <path
                  d="M312 68 L315 76 L323 76 L317 81 L319 89 L312 84 L305 89 L307 81 L301 76 L309 76 Z"
                  fill="#FBBF24"
                />
                {/* Cloud */}
                <path
                  d="M262 172 H326 C334 172 340 166 340 158 C340 150 333 144 325 145 C322 134 311 127 299 129 C291 130 284 136 282 144 C272 144 264 152 262 162 Z"
                  fill="#FFFFFF"
                  stroke="#111827"
                  strokeWidth="2.5"
                />
                {/* Giant Tilted Pencil */}
                <g transform="rotate(14 195 190)">
                  <rect
                    x="85"
                    y="168"
                    width="220"
                    height="36"
                    rx="10"
                    fill="#FF5A5F"
                    stroke="#111827"
                    strokeWidth="3"
                  />
                  <polygon
                    points="85,168 45,186 85,204"
                    fill="#FFFFFF"
                    stroke="#111827"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <polygon points="58,180 45,186 58,192" fill="#111827" />
                </g>
                {/* Founder Character */}
                <circle
                  cx="188"
                  cy="66"
                  r="17"
                  fill="#FFFFFF"
                  stroke="#111827"
                  strokeWidth="3"
                />
                <path
                  d="M174 58 C178 46 198 44 205 56 C209 64 208 75 204 82"
                  stroke="#111827"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="184" cy="66" r="2" fill="#111827" />
                <path
                  d="M182 73 Q188 77 193 73"
                  stroke="#111827"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Torso & Arms */}
                <path
                  d="M175 84 L160 124 L204 128 L200 84 Z"
                  fill="#FFFFFF"
                  stroke="#111827"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M200 94 L242 114 L256 112"
                  stroke="#111827"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Legs standing on pencil */}
                <path
                  d="M168 124 L152 162 L166 164"
                  stroke="#111827"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M192 126 L218 166 L232 164"
                  stroke="#111827"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
      </section>

      {/* SECTION 2 (Oxzon-style Categories Grid) */}
      <section id="categories" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-2 flex items-center justify-center rounded-2xl bg-[#FFF1F1] border border-[#FFD6D8] py-4 px-3">
              <span className="font-display text-lg font-extrabold text-[#FF5A5F] lg:-rotate-90 whitespace-nowrap">
                Categories
              </span>
            </div>

            <div className="lg:col-span-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Briefcase,
                  title: 'Business & Models',
                  desc: 'Mindset, opportunity discovery, Lean design, and value creation frameworks.',
                  bg: 'bg-[#EDE9FE]',
                  iconBg: 'bg-white text-[#5B21B6]',
                },
                {
                  icon: BarChart3,
                  title: 'Finance & Accounting',
                  desc: 'Read financial statements, manage working capital, cash flow, and unit economics.',
                  bg: 'bg-[#D1FAE5]',
                  iconBg: 'bg-white text-[#047857]',
                },
                {
                  icon: Megaphone,
                  title: 'Marketing & Sales',
                  desc: 'Brand positioning, customer acquisition funnels, negotiation, and closing deals.',
                  bg: 'bg-[#FEF3C7]',
                  iconBg: 'bg-white text-[#B45309]',
                },
                {
                  icon: Scale,
                  title: 'Indian Law & Scaling',
                  desc: 'Company registration, GST, contracts, IP protection, leadership, and governance.',
                  bg: 'bg-[#FFE4E6]',
                  iconBg: 'bg-white text-[#BE123C]',
                },
              ].map((cat) => (
                <div
                  key={cat.title}
                  className={`rounded-2xl border border-[#111827]/15 ${cat.bg} p-5 flex items-start gap-4`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#111827]/15 shadow-xs ${cat.iconBg}`}
                  >
                    <cat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-extrabold text-[#111827]">
                      {cat.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
      </section>

      {/* SECTION 3 (Taskit / Azuran-style Stacked Pills + 3-Step Roadmap) */}
      <section id="how-it-works" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Stacked Colorful Pill Blocks */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-4">
              <div className="w-full max-w-sm space-y-3">
                <div className="-rotate-3 rounded-full border-2 border-[#111827] bg-[#FCD34D] px-6 py-4 text-center font-display text-lg font-extrabold text-[#111827] shadow-[0_4px_0_#111827]">
                  1. Discover &amp; Validate
                </div>
                <div className="rotate-2 rounded-full border-2 border-[#111827] bg-[#FF5A5F] px-6 py-4 text-center font-display text-lg font-extrabold text-white shadow-[0_4px_0_#111827]">
                  2. Build &amp; Strategise
                </div>
                <div className="-rotate-1 rounded-2xl border-2 border-[#111827] bg-[#4ADE80] px-6 py-4 text-center font-display text-lg font-extrabold text-[#111827] shadow-[0_4px_0_#111827]">
                  3. Execute &amp; Scale
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 pt-3 max-w-md">
                {[
                  { label: 'MINDSET', color: 'bg-[#10B981] text-white' },
                  { label: 'BUSINESS MODELS', color: 'bg-[#FBBF24] text-[#111827]' },
                  { label: 'FINANCE', color: 'bg-[#FF5A5F] text-white' },
                  { label: 'INDIAN LAW', color: 'bg-[#6366F1] text-white' },
                  { label: 'BLUEPRINT', color: 'bg-[#111827] text-white' },
                ].map((pill) => (
                  <span
                    key={pill.label}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide ${pill.color}`}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Copy + Email Get Started Pill */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827] leading-tight">
                Unlock the power of structured learning
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Start with Modules 01 &amp; 02 free after sign up. Upgrade anytime via UPI QR for
                ₹89 / 4 months to unlock all 24 modules, Business Blueprint, and Dark Mode.
              </p>

              <form
                onSubmit={handleQuickStart}
                className="flex items-center rounded-full border-2 border-[#111827] bg-white p-1.5 max-w-md shadow-[0_3px_0_#111827]"
              >
                <input
                  type="email"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent px-4 py-2 text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#FF5A5F] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#E0484D] transition-colors cursor-pointer shrink-0"
                >
                  Get started
                </button>
              </form>

              <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
                <div className="rounded-xl bg-[#FAF8F5] border border-[#E5E7EB] p-3">
                  <p className="font-extrabold text-[#111827]">Free Login</p>
                  <p className="text-slate-500 mt-0.5">Modules 01–02</p>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] border border-[#E5E7EB] p-3">
                  <p className="font-extrabold text-[#111827]">₹89 / 4m Pro</p>
                  <p className="text-slate-500 mt-0.5">All 24 Modules</p>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] border border-[#E5E7EB] p-3">
                  <p className="font-extrabold text-[#111827]">Blueprint</p>
                  <p className="text-slate-500 mt-0.5">Capstone Project</p>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* SECTION 4 (Claud-style 3-Step Bento Strip) */}
      <section id="curriculum" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-2 pb-10">
        <div id="pricing" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border-2 border-[#111827] bg-[#DDD6FE] p-6 shadow-[0_4px_0_#111827]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111827] text-xs font-extrabold text-white">
              1
            </span>
            <h3 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
              Create your founder account
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-700">
              Sign up with Google or Email and start Module 01 &amp; 02 immediately for free.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#111827] bg-white p-6 shadow-[0_4px_0_#111827]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111827] text-xs font-extrabold text-white">
              2
            </span>
            <h3 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
              Learn at your own pace
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
              Track your 12-week progress, save key frameworks, and switch devices anytime.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#111827] bg-[#FCD34D] p-6 shadow-[0_4px_0_#111827]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111827] text-xs font-extrabold text-white">
              3
            </span>
            <h3 className="mt-3 font-display text-lg font-extrabold text-[#111827]">
              Unlock Pro for ₹89 / 4m
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-800">
              Pay via any UPI app, unlock Modules 03–24, Business Blueprint, and Dark Mode.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: 1-to-1 Personal Feel, Real Case Studies & Weekly Business Ideas */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 1-to-1 Personal Interaction Feel */}
          <div className="rounded-3xl border-2 border-[#111827] bg-white p-6 shadow-[0_4px_0_#111827] space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#111827]/15 bg-[#FFF1F1] text-[#FF5A5F]">
              <MessageCircleHeart className="h-5 w-5" />
            </div>
            <span className="inline-block rounded-full bg-[#FFF1F1] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FF5A5F]">
              Personal 1-to-1 Feel
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#111827]">
              Simple, Direct &amp; Personal Learning
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every module is written like a 1-to-1 mentor conversation — simple language, clear
              examples, and practical questions so you actually understand how business works.
            </p>
          </div>

          {/* Real Case Study in Every Module */}
          <div className="rounded-3xl border-2 border-[#111827] bg-[#D1FAE5] p-6 shadow-[0_4px_0_#111827] space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#111827]/15 bg-white text-[#047857]">
              <Compass className="h-5 w-5" />
            </div>
            <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#047857]">
              Every Module
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#111827]">
              Real Case Studies for Real Capability
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Each module includes real-world company case studies (like Darwinbox, Zerodha, Amul,
              and SpaceX) so you build true business capability, not just textbook theory.
            </p>
          </div>

          {/* Weekly Business Ideas (BI) */}
          <div className="rounded-3xl border-2 border-[#111827] bg-[#FFE4E6] p-6 shadow-[0_4px_0_#111827] space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#111827]/15 bg-white text-[#FF5A5F]">
              <Lightbulb className="h-5 w-5" />
            </div>
            <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#BE123C]">
              BI · Weekly Ideas
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#111827]">
              New Business Idea Every Week
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Inside the app&apos;s Business Ideas (BI) section, get a new business idea every week
              with a complete start-to-grow plan, investment breakdown, and references.
            </p>
          </div>
        </div>

        {/* Who This Course Is Designed For */}
        <div className="rounded-3xl border-2 border-[#111827] bg-white p-6 sm:p-10 shadow-[0_4px_0_#111827]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                Built For Everyone Curious About Business
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
                Who is EPEEX designed for?
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/auth?mode=signup')}
              className="self-start md:self-auto rounded-xl border border-[#111827] bg-[#FF5A5F] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_2px_0_#111827] hover:bg-[#E0484D] transition-colors cursor-pointer"
            >
              Join Free Today
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: GraduationCap,
                title: 'Students',
                desc: 'College & school students interested in learning how real businesses are built.',
                bg: 'bg-[#EDE9FE]',
              },
              {
                icon: Rocket,
                title: 'New Entrepreneurs',
                desc: 'First-time founders turning a raw idea into a structured, launch-ready venture.',
                bg: 'bg-[#FEF3C7]',
              },
              {
                icon: Briefcase,
                title: 'Working Professionals',
                desc: 'Professionals planning a side venture or wanting sharp business & finance skills.',
                bg: 'bg-[#D1FAE5]',
              },
              {
                icon: Users,
                title: 'Business Enthusiasts',
                desc: 'Anyone interested in strategy, Indian compliance, marketing, and business growth.',
                bg: 'bg-[#FFF1F1]',
              },
            ].map((person) => (
              <div
                key={person.title}
                className={`rounded-2xl border border-[#111827]/15 ${person.bg} p-4 space-y-2`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-[#111827]/10 text-[#111827]">
                  <person.icon className="h-4.5 w-4.5" />
                </div>
                <h3 className="font-display text-sm sm:text-base font-extrabold text-[#111827]">
                  {person.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">{person.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: MERO-style Clean Footer (Rounded Top + Curriculum: 24 Modules & Business Blueprint) */}
      <footer className="mt-auto rounded-t-3xl border-t border-x border-[#E5E7EB] bg-white text-[#111827]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo-open-dark.png"
                  alt="Epeex"
                  className="h-8 w-auto object-contain"
                />
                <span className="font-display text-lg font-extrabold text-[#111827]">
                  EPEEX
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs">
                Empowering aspiring Indian founders with a structured 24-module entrepreneurship
                curriculum, real case studies, and execution blueprints.
              </p>
            </div>

            {/* Curriculum Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="font-display text-sm font-extrabold text-[#111827]">Curriculum</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-500">
                <li>
                  <a href="#categories" className="hover:text-[#FF5A5F] transition-colors">
                    24 Modules
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#FF5A5F] transition-colors">
                    Business Blueprint
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="font-display text-sm font-extrabold text-[#111827]">Company</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-500">
                <li>
                  <Link to="/auth" className="hover:text-[#FF5A5F] transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/auth?mode=signup" className="hover:text-[#FF5A5F] transition-colors">
                    Sign Up
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:epeexofficial@gmail.com"
                    className="hover:text-[#FF5A5F] transition-colors"
                  >
                    Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Stay Up to Date */}
            <div className="lg:col-span-4 space-y-2.5">
              <h4 className="font-display text-sm font-extrabold text-[#111827]">
                Stay up to date
              </h4>
              <form
                onSubmit={handleQuickStart}
                className="flex items-center rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] p-1"
              >
                <input
                  type="email"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#FF5A5F] px-4 py-2 text-xs font-bold text-white hover:bg-[#E0484D] transition-colors cursor-pointer shrink-0"
                >
                  Start Free
                </button>
              </form>
              <p className="text-[11px] text-slate-400">
                Join EPEEX to get started with Modules 01 &amp; 02 free.
              </p>
            </div>
          </div>

          {/* Bottom Bar with Larger Social Icons */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} EPEEX. Built for Indian founders.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="mailto:epeexofficial@gmail.com"
                aria-label="Email Support"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAF8F5] text-slate-600 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
              <Link
                to="/learn"
                aria-label="EPEEX Curriculum"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAF8F5] text-slate-600 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
              >
                <BookOpen className="h-5 w-5" />
              </Link>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAF8F5] text-slate-600 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAF8F5] text-slate-600 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#FAF8F5] text-slate-600 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
