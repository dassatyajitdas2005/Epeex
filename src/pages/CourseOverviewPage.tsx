import React from 'react';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Card } from '@/components/ui/Primitives';
import { useTheme } from '@/contexts/ThemeContext';

const MONTH_SUMMARY = [
  {
    title: 'Month 1 — Foundation & Business Creation',
    description:
      'Entrepreneurial Mindset, Business Fundamentals, Opportunity Discovery, Creative Innovation, Market Intelligence, Customer Discovery, Business Models and Lean Business Design.',
  },
  {
    title: 'Month 2 — Product, Strategy & Operations',
    description:
      'Product Development, Competitive Strategy, Strategic Management, Marketing & Branding, Sales & Acquisition, Financial Intelligence, Financial Management and Operations Management.',
  },
  {
    title: 'Month 3 — Management & Business Growth',
    description:
      'Business Law & Compliance, Leadership & People, Business Communication, Digital Transformation, Business Analytics, Risk & Resilience, Business Expansion and Governance & Sustainability.',
  },
];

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

export const CourseOverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  return (
    <AppShell title="Course Overview">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-6">
        {/* Charcoal Top Header Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-6 text-white shadow-md">
          <div className="flex items-start gap-3.5 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/learn')}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer mt-0.5"
              aria-label="Back to Learn"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-lg sm:text-2xl font-extrabold leading-tight">
                Welcome to EPEEX — Your Business Learning Journey
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-amber-200">
                A Personal Message from Satyajit
              </p>
            </div>
          </div>
        </div>

        {/* Founder Introduction */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <p className="font-bold text-[#0F1E3E]">Hi Founder,</p>
          <p>I&apos;m Satyajit Das, the founder of EPEEX.</p>
          <p>Before you begin, I want you to understand why EPEEX exists.</p>
          <p>
            I believe entrepreneurship is much more than starting a company or making money.
            It&apos;s about identifying problems, creating value, making decisions and building
            something meaningful.
          </p>
          <p>
            Over nearly three years of learning, research, studying successful companies and
            understanding business failures, I realised something important:
          </p>
          <p>
            Knowing business concepts is one thing. Understanding how to apply them in the real
            world is another.
          </p>
          <div className="relative mt-3 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF5A5F] bg-[#F8FAFC] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#0F1E3E]">
            <Quote66Doodle className="absolute -top-3.5 left-4" />
            <p className="font-bold">That&apos;s what I want to help you learn through EPEEX.</p>
          </div>
        </Card>

        {/* 1. Your Learning Journey */}
        <Card className="p-5 sm:p-6 space-y-4 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              1. Your Learning Journey
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            EPEEX takes you from the fundamentals of entrepreneurship to understanding how
            businesses operate, compete and grow.
          </p>
          <p>
            The course is structured into{' '}
            <strong className="text-[#0F1E3E]">24 modules across three months.</strong>
          </p>

          <div className="space-y-3">
            {MONTH_SUMMARY.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] p-4 space-y-1.5"
              >
                <p className="font-display text-sm font-extrabold text-[#0F1E3E]">{item.title}</p>
                <p className="text-sm text-slate-700 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <p>
            By the end, you will have explored the essential areas of understanding, building and
            managing a business.
          </p>
        </Card>

        {/* 2. Learn Beyond Theory */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              2. Learn Beyond Theory
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            I don&apos;t want you to memorise definitions. I want you to understand why concepts
            matter and how companies use them.
          </p>
          <p>
            Through business frameworks, research, books and real company examples, you will explore
            how entrepreneurs identify opportunities, build business models, manage finances,
            develop strategies and grow organisations.
          </p>
          <p>
            Our learning approach draws on established business education concepts associated with
            Harvard, Stanford and IIMs.
          </p>
          <div className="relative mt-2 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF5A5F] bg-[#F8FAFC] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#0F1E3E]">
            <Quote66Doodle className="absolute -top-3.5 left-4" />
            <p className="font-bold">The goal is simple: Understand, Analyse and Apply.</p>
          </div>
        </Card>

        {/* 3. Three Resources to Explore */}
        <Card className="p-5 sm:p-6 space-y-4 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              3. Three Resources to Explore
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>EPEEX brings three complementary learning resources together.</p>

          <div className="space-y-3">
            <div className="rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] p-4 space-y-1">
              <p className="font-display text-sm font-extrabold text-[#0F1E3E]">
                Core Modules — Learn the Business
              </p>
              <p className="text-sm text-slate-700">
                Your structured journey through 24 essential areas of entrepreneurship.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] p-4 space-y-1">
              <p className="font-display text-sm font-extrabold text-[#0F1E3E]">
                Business Dictionary — Understand Business Terms
              </p>
              <p className="text-sm text-slate-700">
                Explore terms such as ROI, EBITDA, Revenue, Cash Flow, CAC and LTV with simple
                meanings, detailed explanations and practical examples.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] p-4 space-y-1">
              <p className="font-display text-sm font-extrabold text-[#0F1E3E]">
                Business Blueprints — Explore in Depth
              </p>
              <p className="text-sm text-slate-700">
                Study specific business subjects through detailed concepts, frameworks, processes,
                company examples and practical applications.
              </p>
            </div>
          </div>

          <p>
            Together, these resources help you understand both individual concepts and how
            businesses work as a whole.
          </p>
        </Card>

        {/* 4. One Thing You Should Know */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              4. One Thing You Should Know
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            Founder, completing EPEEX will not automatically make you a billionaire or guarantee
            business success.
          </p>
          <p>No course can promise that.</p>
          <p>
            What you do with your knowledge matters more than simply completing a course.
          </p>
          <p>
            Your consistency, decisions, execution and willingness to learn from failure will shape
            your progress.
          </p>
          <div className="relative mt-2 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF5A5F] bg-[#F8FAFC] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#0F1E3E]">
            <Quote66Doodle className="absolute -top-3.5 left-4" />
            <p className="font-bold">Knowledge gives you direction. Execution creates progress.</p>
          </div>
        </Card>

        {/* 5. Why Just ₹89? */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              5. Why Just ₹89?
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            I priced EPEEX at ₹89 to make structured business learning accessible to serious learners
            without a high entry cost.
          </p>
          <p>
            The platform represents my learning, research and effort, and your payment supports its
            continued development.
          </p>
          <p>
            But I expect you to invest something more valuable than money: your time, curiosity and
            consistency.
          </p>
        </Card>

        {/* 6. My Expectations From You */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              6. My Expectations From You
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>I don&apos;t expect you to know everything before starting.</p>
          <p>I only expect three things:</p>
          <ul className="space-y-2 text-[15px]">
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 h-2 w-2 rounded-full bg-[#FF5A5F] shrink-0" />
              <span>
                <strong className="text-[#0F1E3E]">Consistency:</strong> Keep learning.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 h-2 w-2 rounded-full bg-[#FF5A5F] shrink-0" />
              <span>
                <strong className="text-[#0F1E3E]">Curiosity:</strong> Ask questions and explore
                ideas.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 h-2 w-2 rounded-full bg-[#FF5A5F] shrink-0" />
              <span>
                <strong className="text-[#0F1E3E]">Execution:</strong> Apply what you understand.
              </span>
            </li>
          </ul>
          <p>Don&apos;t rush through 24 modules just to finish. Focus on understanding.</p>
        </Card>

        {/* A Final Message From Me */}
        <Card
          className={`p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] border ${isDark
            ? 'border-[#F59E0B]/35 bg-gradient-to-br from-[#1C1917] to-[#111827] text-slate-200'
            : 'border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] to-[#FFFDF5] text-slate-700'
            }`}
        >
          <div>
            <h2
              className={`font-display text-lg sm:text-xl font-extrabold leading-snug ${isDark ? 'text-[#FEF3C7]' : 'text-[#0F1E3E]'
                }`}
            >
              A Final Message From Me
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>Founder, I want EPEEX to be more than a collection of lessons.</p>
          <p>
            I want it to help you think independently, understand business decisions, recognise
            opportunities and develop the confidence to create meaningful value.
          </p>
          <p>
            I&apos;m not here to promise you success. I&apos;m here to share the knowledge,
            frameworks and practical understanding I&apos;ve gathered through my own learning
            journey.
          </p>
          <div
            className={`rounded-xl border px-4 py-3 text-[14.5px] font-bold ${isDark
              ? 'border-[#F59E0B]/45 bg-[#241D0D]/90 text-[#FEF3C7]'
              : 'border-[#FDE68A] bg-white/90 text-[#0F1E3E]'
              }`}
          >
            You don&apos;t need to become a billionaire to make this journey worthwhile. You need to
            become someone who can identify problems, make informed decisions and build something
            meaningful.
          </div>
          <p>So, Founder, are you ready?</p>
          <p className={`font-bold ${isDark ? 'text-slate-100' : 'text-[#0F1E3E]'}`}>
            Let&apos;s build your understanding of business, one lesson at a time.
          </p>
          <p className={`text-lg font-extrabold ${isDark ? 'text-[#FDE68A]' : 'text-[#0F1E3E]'}`}>
            Welcome to EPEEX.
          </p>
          <div
            className={`pt-2 border-t text-sm ${isDark
              ? 'border-amber-500/25 text-[#FEF3C7]'
              : 'border-amber-200/70 text-[#0F1E3E]'
              }`}
          >
            <p className="italic font-semibold">— Satyajit Das</p>
            <p className={`italic ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Founder, EPEEX
            </p>
          </div>
        </Card>

        <Button size="lg" className="w-full" onClick={() => navigate('/learn')}>
          Browse All 24 Modules
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </AppShell>
  );
};
