import React from 'react';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Card } from '@/components/ui/Primitives';
import { useTheme } from '@/contexts/ThemeContext';

const MODULE_PHASES = [
  {
    num: '01',
    title: 'Month 1: Foundation & Business Creation (Modules 01–08 · Weeks 1–4)',
    modules: [
      'Entrepreneurial Mindset',
      'Business Fundamentals',
      'Opportunity Discovery',
      'Creative Innovation',
      'Market Intelligence',
      'Customer Discovery',
      'Business Models',
      'Lean Business Design',
    ],
  },
  {
    num: '02',
    title: 'Month 2: Product, Strategy, Growth & Operations (Modules 09–16 · Weeks 5–8)',
    modules: [
      'Product Development',
      'Competitive Strategy',
      'Strategic Management',
      'Marketing & Branding',
      'Sales & Acquisition',
      'Financial Intelligence',
      'Financial Management',
      'Operations Management',
    ],
  },
  {
    num: '03',
    title: 'Month 3: Management, Technology & Scaling (Modules 17–24 · Weeks 9–12)',
    modules: [
      'Business Law & Compliance',
      'Leadership & People',
      'Business Communication',
      'Digital Transformation',
      'Business Analytics',
      'Risk & Resilience',
      'Business Expansion',
      'Governance & Sustainability',
    ],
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

function StarPointDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`w-4 h-4 shrink-0 select-none pointer-events-none ${className ?? ''}`}
    >
      <path
        d="M18 4.5l3.9 7.9 8.7 1.3-6.3 6.1 1.5 8.7L18 24.4l-7.8 4.1 1.5-8.7-6.3-6.1 8.7-1.3L18 4.5z"
        fill="#FBBF24"
        transform="translate(1.8, 1.5)"
      />
      <path
        d="M18 4.5l3.9 7.9 8.7 1.3-6.3 6.1 1.5 8.7L18 24.4l-7.8 4.1 1.5-8.7-6.3-6.1 8.7-1.3L18 4.5z"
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
          <div className="flex items-start justify-between gap-3">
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
                  WELCOME TO EPEEX
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-amber-200">
                  A Personal Message from Satyajit
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Founder Introduction */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <p className="font-semibold text-[#0F1E3E]">Hi Founder,</p>
          <p>I&apos;m Satyajit Das, the founder of EPEEX.</p>
          <p>
            Before you begin this journey, I don&apos;t want you to look at EPEEX as just another
            online business course. I want you to understand why I created it, what you are going to
            learn here, and what I genuinely expect from you.
          </p>
          <p className="font-bold text-[#0F1E3E]">Let me introduce myself first.</p>
          <p>
            I&apos;m someone who believes that entrepreneurship is not just about starting a
            company, becoming a CEO, or making money. It is about understanding problems, creating
            value, making decisions, managing people, taking responsibility and building something
            that matters.
          </p>
          <p>
            My journey of learning entrepreneurship has involved nearly three years of learning,
            research, exploring business concepts, studying successful companies, understanding
            failures and connecting ideas with real-world business situations.
          </p>
          <p>During this journey, I realised something important:</p>
          <p>
            We often learn what a business is, what marketing means, what leadership is and how
            companies operate. But understanding a definition and knowing how to use that knowledge
            in a real business are two very different things.
          </p>
          <div className="relative mt-3 rounded-2xl border border-slate-200/90 border-l-4 border-l-[#FF5A5F] bg-[#F8FAFC] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#0F1E3E]">
            <Quote66Doodle className="absolute -top-3.5 left-4" />
            <p className="font-semibold">That&apos;s one of the reasons EPEEX exists.</p>
          </div>
        </Card>

        {/* What Are You Actually Going to Learn? */}
        <Card className="p-5 sm:p-6 space-y-4 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              What Are You Actually Going to Learn?
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            EPEEX is designed to take you from the fundamentals of entrepreneurship to the practical
            knowledge required to understand, build, manage and grow a business.
          </p>
          <p>
            You will not simply memorise definitions. You will learn what these concepts mean, why
            they matter, how businesses use them and how you can apply them.
          </p>
          <p className="font-semibold text-[#0F1E3E]">
            Our learning journey covers 24 carefully structured modules:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {MODULE_PHASES.map((phase) => (
              <div
                key={phase.num}
                className="rounded-xl border border-[#DCE6F2] bg-[#F7FAFE] p-4 space-y-2"
              >
                <p className="font-display text-sm font-extrabold text-[#0F1E3E]">
                  {phase.num}. {phase.title}
                </p>
                <ul className="space-y-1 text-sm text-slate-700">
                  {phase.modules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FF5A5F] shrink-0" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p>
            By the end, you will have explored the essential areas involved in understanding and
            operating a business, from identifying an opportunity to managing its growth.
          </p>
        </Card>

        {/* This Is Not Just About Definitions */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              This Is Not Just About Definitions
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            In EPEEX, you will encounter concepts and frameworks taught and discussed in leading
            business education environments, including those associated with Harvard, Stanford and
            IIMs.
          </p>
          <p className="font-semibold text-[#0F1E3E]">For example:</p>
          <ul className="space-y-2 text-[15px]">
            {[
              'What entrepreneurship actually means, beyond a simple textbook definition.',
              'How businesses identify and evaluate opportunities.',
              'How companies create and deliver customer value.',
              'How business models work in the real world.',
              'How founders make decisions under uncertainty.',
              'How financial, marketing and operational decisions affect a company.',
              'How organisations build competitive advantages and scale.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <StarPointDoodle className="mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            We will use established business frameworks, credible academic concepts, business books,
            research and real company examples.
          </p>
          <p>
            You will learn the concepts in original, easy-to-understand explanations. We will not
            simply copy pages from copyrighted books or pretend that EPEEX is affiliated with any
            university.
          </p>
          <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-[14.5px] font-bold text-[#78350F]">
            The objective is simple: understand the concept, connect it with reality and learn how
            to apply it.
          </div>
        </Card>

        {/* How Will You Learn? */}
        <Card className="p-5 sm:p-6 space-y-4 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              How Will You Learn?
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            I don&apos;t want you to spend hours reading complicated paragraphs without understanding
            their purpose.
          </p>
          <p className="font-semibold text-[#0F1E3E]">Our approach is built around three things:</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                num: '1',
                title: 'Understand',
                desc: 'Learn the actual concept, its meaning, importance and business applications. Difficult terminology will be explained in simple language.',
              },
              {
                num: '2',
                title: 'Analyse',
                desc: 'Explore how real companies and entrepreneurs use these concepts. Understand their decisions, strategies, challenges and mistakes.',
              },
              {
                num: '3',
                title: 'Apply',
                desc: 'Work with practical situations, founder exercises, business problems and decision-making activities. Learn to think beyond theory.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 space-y-1.5"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FFE4E6] text-xs font-extrabold text-[#BE123C]">
                  {step.num}
                </span>
                <p className="font-display text-sm font-extrabold text-[#0F1E3E]">
                  {step.num}. {step.title}
                </p>
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <p>
            You will also encounter companies such as Apple, Amazon, SpaceX, Tesla, Airbnb, Netflix,
            Zerodha and many others, wherever their experiences genuinely help explain a concept.
          </p>
          <p>
            The goal is not to admire successful companies blindly. It is to understand the
            thinking and decisions behind them.
          </p>
        </Card>

        {/* Explore the EPEEX Business Dictionary */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              Explore the EPEEX Business Dictionary
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            While learning business, you will frequently encounter terms such as Revenue, Profit,
            Cash Flow, ROI, CAC, LTV, Gross Margin and many others.
          </p>
          <p>
            Sometimes, understanding these terms is just as important as understanding the main
            concept.
          </p>
          <p>
            That&apos;s why EPEEX includes a <strong className="text-[#0F1E3E]">Business Dictionary</strong> — a dedicated
            reference library to help you understand the language of business.
          </p>
          <p className="font-semibold text-[#0F1E3E]">What will you find in the Dictionary?</p>
          <ul className="space-y-2 text-[15px]">
            {[
              { label: 'Business Terms:', text: 'Important terminology used in entrepreneurship and management.' },
              { label: 'Meaning:', text: 'Simple and clear definitions of each term.' },
              { label: 'Detailed Explanation:', text: 'Understand what a term actually means and why it matters.' },
              { label: 'Real-World Examples:', text: 'Connect terminology with actual business situations.' },
              { label: 'Business Applications:', text: 'Understand how companies and founders use these concepts.' },
              { label: 'Related Terms:', text: 'Discover other concepts connected to what you are learning.' },
            ].map((item) => (
              <li key={item.label} className="flex items-start gap-2.5">
                <StarPointDoodle className="mt-1" />
                <span>
                  <strong className="text-[#0F1E3E]">{item.label}</strong> {item.text}
                </span>
              </li>
            ))}
          </ul>
          <p className="font-semibold text-[#0F1E3E]">How should you use it?</p>
          <p>
            Whenever you encounter an unfamiliar business term in a module, explore it in the
            Dictionary. You can also use it for revision, improving your business vocabulary and
            understanding professional business conversations.
          </p>
          <p>
            For example, if you are learning Marketing and come across Customer Acquisition Cost
            (CAC), you can explore its meaning, calculation and practical importance in the
            Dictionary.
          </p>
          <p>
            Think of it as your personal business reference library. You don&apos;t need to
            complete it separately; use it whenever you need clarity.
          </p>
        </Card>

        {/* Discover EPEEX Business Blueprints */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              Discover EPEEX Business Blueprints
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>
            Learning individual business concepts is important. But understanding how multiple
            concepts connect and work together in a real business is even more valuable.
          </p>
          <p>
            That&apos;s where <strong className="text-[#0F1E3E]">EPEEX Business Blueprints</strong> come in.
          </p>
          <p>
            A Blueprint is a detailed learning resource focused on a particular business subject,
            industry or process. It takes you beyond basic definitions and helps you understand the
            bigger picture.
          </p>
          <p className="font-semibold text-[#0F1E3E]">What can a Blueprint include?</p>
          <ul className="space-y-2 text-[15px]">
            {[
              'Introduction and fundamentals.',
              'Important business terminology.',
              'Core concepts and detailed explanations.',
              'Step-by-step processes.',
              'Business frameworks and strategic models.',
              'Real company examples and case studies.',
              'Financial calculations and practical methods.',
              'Common mistakes and business challenges.',
              'Practical applications for founders.',
              'Key takeaways and learning points.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <StarPointDoodle className="mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="font-semibold text-[#0F1E3E]">For example: Consumer Brand Blueprint</p>
          <p>
            Instead of learning branding, marketing, pricing and distribution as completely separate
            topics, this Blueprint connects them to explain how a consumer brand is built and
            scaled.
          </p>
          <p>
            You can explore market opportunities, customer behaviour, product positioning, brand
            differentiation, customer acquisition, distribution, unit economics, profitability and
            business expansion together.
          </p>
          <p className="font-semibold text-[#0F1E3E]">How should you use Blueprints?</p>
          <p>
            Choose a subject you want to explore more deeply. Start with its fundamentals,
            understand the terminology, study the frameworks and real company examples, and then
            connect the learning with practical business situations.
          </p>
          <p>
            Blueprints are designed for deeper exploration. They are not simply fill-in-the-blank
            business plan templates or replacements for the 24 core modules.
          </p>
        </Card>

        {/* How These Three Learning Resources Work Together */}
        <Card className="p-5 sm:p-6 space-y-4 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              How These Three Learning Resources Work Together
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>EPEEX brings three complementary learning resources together:</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                num: '1',
                title: 'Core Modules — Learn the Business',
                desc: 'Your structured learning journey through 24 essential areas of entrepreneurship.',
              },
              {
                num: '2',
                title: 'Business Dictionary — Understand the Language of Business',
                desc: 'Your reference library for learning business terminology and concepts.',
              },
              {
                num: '3',
                title: 'Business Blueprints — Explore Business in Depth',
                desc: 'Detailed learning resources that connect multiple concepts, frameworks and real-world applications.',
              },
            ].map((res) => (
              <div
                key={res.num}
                className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 space-y-1.5"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FFE4E6] text-xs font-extrabold text-[#BE123C]">
                  {res.num}
                </span>
                <p className="font-display text-sm font-extrabold text-[#0F1E3E]">
                  {res.num}. {res.title}
                </p>
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                  {res.desc}
                </p>
              </div>
            ))}
          </div>

          <p>
            For example, while studying Marketing &amp; Branding, you can use the Dictionary to
            understand marketing terminology and explore a relevant Blueprint to understand how
            branding, positioning, customer acquisition and business growth connect.
          </p>
          <p>
            Together, these resources help you move from understanding individual concepts to seeing
            how businesses actually work.
          </p>
        </Card>

        {/* One Thing I Want You to Understand */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              One Thing I Want You to Understand
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>Let me be very honest with you.</p>
          <p className="font-bold text-[#0F1E3E]">
            Completing EPEEX will not automatically make you a billionaire. It will not guarantee
            that you will build a million-dollar or billion-dollar company.
          </p>
          <p>No course can honestly promise that.</p>
          <p>
            You can learn the fundamentals, understand advanced business concepts, study successful
            founders and develop a stronger way of thinking.
          </p>
          <p>But what you do with that knowledge depends on you.</p>
          <p>
            Your consistency, execution, decisions, patience, ability to learn from failure and
            willingness to work will matter far beyond the completion of any course.
          </p>
          <p>
            You might complete EPEEX and never start a company. You might start one and fail. You
            might discover a completely different opportunity along the way.
          </p>
          <p>That is part of the entrepreneurial journey.</p>
          <div className="relative mt-3 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] px-5 pt-5 pb-4 text-[14.5px] leading-relaxed text-[#78350F]">
            <Quote66Doodle className="absolute -top-3.5 left-4" />
            <p className="font-bold">
              Knowledge gives you direction. Execution creates progress. Consistency keeps you
              moving.
            </p>
          </div>
        </Card>

        {/* Why Is EPEEX Priced at Just ₹89? */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              Why Is EPEEX Priced at Just ₹89?
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>I want to address this personally.</p>
          <p>
            EPEEX is priced at ₹89 because I want serious learners to have access to structured
            business education without facing a high entry cost.
          </p>
          <p>
            I understand that ₹89 may seem like a very small amount for the amount of learning,
            research and structure involved.
          </p>
          <p>
            But I also want to be transparent: creating and maintaining a learning platform takes
            time, effort, research and resources. I have my own responsibilities and a life to
            support as well.
          </p>
          <p>
            I believe knowledge should be accessible, but that does not mean the work behind
            creating it has no value.
          </p>
          <p>
            Your payment supports the effort involved in building and improving EPEEX. It also helps
            me continue this journey.
          </p>
          <p>And if you purchase the course, I expect you to take your learning seriously.</p>
          <p>
            If you are not willing to invest your time, effort and consistency, then honestly, this
            course may not be right for you.
          </p>
          <p>
            Not because you are incapable, but because no learning platform can create results
            without your participation.
          </p>
        </Card>

        {/* My Expectation From You */}
        <Card className="p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] text-slate-700">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0F1E3E] leading-snug">
              My Expectation From You
            </h2>
            <BrushUnderline color="#FF5A5F" />
          </div>
          <p>I don&apos;t expect you to understand everything immediately.</p>
          <p>I don&apos;t expect you to become an expert in every business function.</p>
          <p>I don&apos;t expect you to have a business idea ready before starting.</p>
          <p className="font-semibold text-[#0F1E3E]">But I do expect three things:</p>
          <ul className="space-y-2 text-[15px]">
            <li className="flex items-start gap-2.5">
              <StarPointDoodle className="mt-1" />
              <span>
                <strong className="text-[#0F1E3E]">Consistency:</strong> Keep learning, even when
                progress feels slow.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <StarPointDoodle className="mt-1" />
              <span>
                <strong className="text-[#0F1E3E]">Curiosity:</strong> Question concepts instead of
                blindly accepting everything.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <StarPointDoodle className="mt-1" />
              <span>
                <strong className="text-[#0F1E3E]">Execution:</strong> Try applying what you learn
                to real situations.
              </span>
            </li>
          </ul>
          <p>
            Don&apos;t rush through all 24 modules just to complete the course. Take time to
            understand what you are learning.
          </p>
          <p>
            A single concept applied correctly can be more valuable than completing ten lessons
            without understanding them.
          </p>
        </Card>

        {/* A Final Message From Me */}
        <Card
          className={`p-5 sm:p-6 space-y-3.5 text-[15.5px] leading-[1.7] ${isDark
            ? 'bg-gradient-to-br from-[#2B2310] via-[#161923] to-[#10231E] border-[#F59E0B]/45 text-slate-200'
            : 'bg-gradient-to-br from-[#FFFBEB] via-white to-[#ECFDF5] border-[#FDE68A] text-slate-700'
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
          <p>Founder, I want you to see EPEEX as more than a collection of lessons.</p>
          <p>
            Think of it as a structured learning journey where you can develop your understanding of
            business, one concept at a time.
          </p>
          <p>I&apos;m not here to tell you that entrepreneurship is easy. It isn&apos;t.</p>
          <p>I&apos;m not here to promise you success. I cannot.</p>
          <p>
            I&apos;m here to share the knowledge, frameworks, research and practical understanding
            that I have gathered through my own learning journey, and to help you build a stronger
            foundation.
          </p>
          <p>
            There will be concepts that challenge your thinking. There will be examples that change
            how you look at businesses. And there will be moments when you realise that something
            you once considered simple is actually much more complex.
          </p>
          <p>That&apos;s how learning should feel.</p>
          <div
            className={`rounded-xl border px-4 py-3 text-[14.5px] font-bold ${isDark
              ? 'border-[#F59E0B]/45 bg-[#241D0D]/90 text-[#FEF3C7]'
              : 'border-[#FDE68A] bg-white/90 text-[#0F1E3E]'
              }`}
          >
            You don&apos;t need to become a billionaire to prove that this journey was worthwhile.
            You need to become someone who can identify problems, think independently, make informed
            decisions and create meaningful value.
          </div>
          <p>So, Founder, are you ready to begin?</p>
          <p>Let&apos;s build your understanding of business, one lesson at a time.</p>
          <p className={`font-extrabold ${isDark ? 'text-[#FDE68A]' : 'text-[#0F1E3E]'}`}>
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
