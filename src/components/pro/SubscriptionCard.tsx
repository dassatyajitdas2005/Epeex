import React, { useState } from 'react';
import { Check, Crown, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { formatCurrencyInr, formatReadableDate } from '@/lib/utils';
import { Badge, Button, Card } from '@/components/ui/Primitives';

interface SubscriptionCardProps {
  monthlyPriceInr: number;
  isPro: boolean;
  subscriptionStatus?: string;
  validUntil?: string;
  recurringEnabled: boolean;
  loading?: boolean;
  onUpgrade: () => void;
}

const PRO_BENEFITS = [
  'Full access to all 24 entrepreneurship modules.',
  'EPEEX Business Dictionary (100+ essential business terms).',
  'Epeex Blue Print (Complete Consumer Brand Blueprint & PDF).',
  'Complete 12-week learning roadmap.',
  'Lesson summaries.',
  'Progress tracking and bookmarks.',
  'Business cases.',
  'Indian business structures and compliance learning.',
  'Dark mode theme.',
];

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  monthlyPriceInr,
  isPro,
  validUntil,
  loading = false,
  onUpgrade,
}) => {
  const { isDark } = useTheme();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [termsError, setTermsError] = useState(false);

  const handleCheckoutClick = () => {
    if (!acceptedTerms) {
      setTermsError(true);
      return;
    }
    setTermsError(false);
    onUpgrade();
  };

  if (isPro) {
    return (
      <Card
        className={`overflow-hidden border p-0 shadow-md ${
          isDark
            ? 'border-[#2B3B55] bg-[#111827]'
            : 'border-[#FFD6D8] bg-white'
        }`}
      >
        {/* Smart Theme Curved Header + Confetti Burst */}
        <div
          className={`relative overflow-hidden px-6 pt-6 pb-9 sm:px-8 ${
            isDark
              ? 'bg-gradient-to-br from-[#192848] via-[#261F3D] to-[#132A2E]'
              : 'bg-gradient-to-br from-[#FFF1F1] via-[#FFE4E6] to-[#ECFDF5]'
          }`}
        >
          {/* Confetti Burst Ribbons & Dots */}
          <svg
            viewBox="0 0 600 160"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full animate-pro-confetti opacity-85"
            aria-hidden="true"
          >
            {/* Left burst */}
            <path d="M28 32 Q42 18 52 34 T76 28" fill="none" stroke="#FF5A5F" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="94,20 102,28 94,36 86,28" fill="#FBBF24" />
            <circle cx="62" cy="64" r="3.5" fill="#38BDF8" />
            <path d="M118 68 Q128 54 140 66" fill="none" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
            <circle cx="165" cy="24" r="2.5" fill="#10B981" />

            {/* Center subtle */}
            <polygon points="275,18 282,25 275,32 268,25" fill="#FF5A5F" opacity="0.7" />
            <circle cx="315" cy="48" r="2.5" fill="#FBBF24" opacity="0.75" />
            <path d="M352 22 Q364 34 378 20" fill="none" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />

            {/* Right burst */}
            <path d="M445 36 Q460 16 474 34 T502 26" fill="none" stroke="#A855F7" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="528,18 538,28 528,38 518,28" fill="#FF5A5F" />
            <path d="M482 68 Q496 52 510 68" fill="none" stroke="#10B981" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="556" cy="54" r="4" fill="#FBBF24" />
            <circle cx="422" cy="58" r="3" fill="#38BDF8" />
            <rect x="572" y="22" width="7" height="7" rx="1.5" transform="rotate(24 575 25)" fill="#10B981" />
          </svg>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                isDark
                  ? 'bg-white/10 text-[#FDA4AF] border border-white/15'
                  : 'bg-white/90 text-[#FF5A5F] border border-[#FFD6D8] shadow-xs'
              }`}
            >
              <Crown className="h-3.5 w-3.5" />
              Epeex Pro
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                isDark
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Active Plan
            </span>
          </div>

          <div className="relative z-10 mt-4 flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span
                className={`font-display text-3xl sm:text-4xl font-extrabold ${
                  isDark ? 'text-white' : 'text-[#0F1E3E]'
                }`}
              >
                {formatCurrencyInr(monthlyPriceInr)}
              </span>
              <span
                className={`text-sm font-semibold ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                / 4 months
              </span>
            </div>

            {validUntil && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isDark
                    ? 'bg-white/10 text-slate-200'
                    : 'bg-white/80 text-[#0F1E3E] border border-slate-200/70'
                }`}
              >
                Valid till {formatReadableDate(validUntil)}
              </span>
            )}
          </div>

          {/* Smooth Wave Divider */}
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-5 w-full"
            aria-hidden="true"
          >
            <path
              d="M0,32 C360,72 1080,0 1440,40 L1440,70 L0,70 Z"
              fill={isDark ? '#111827' : '#FFFFFF'}
            />
          </svg>
        </div>

        {/* Benefits, Founder Illustration & Active Banner */}
        <div className="px-6 pb-6 pt-3 sm:px-8 sm:pb-8">
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="flex-1 min-w-0">
              <h3
                className={`font-display text-base font-bold ${
                  isDark ? 'text-slate-100' : 'text-[#111827]'
                }`}
              >
                Unlocked with your Pro Plan
              </h3>

              <ul className="mt-4 space-y-2.5 text-sm">
                {PRO_BENEFITS.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Founder Character + Checkmark + Confetti Accent */}
            <div className="relative mx-auto sm:mx-0 shrink-0 w-44 sm:w-48 animate-pro-confetti">
              <svg
                viewBox="0 0 220 245"
                className="w-full h-auto"
                role="img"
                aria-label="Founder celebrating Epeex Pro activation"
              >
                {/* Confetti accent around character */}
                <path d="M22 36 Q32 22 44 34" fill="none" stroke="#FF5A5F" strokeWidth="2.8" strokeLinecap="round" />
                <polygon points="34,64 40,70 34,76 28,70" fill="#A855F7" />
                <circle cx="192" cy="84" r="3.5" fill="#38BDF8" />
                <path d="M188 112 Q198 102 206 114" fill="none" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="24" cy="120" r="3" fill="#10B981" />

                {/* Vibrant Neon-Lime Brush Stroke Seat */}
                <path
                  d="M14 148 L194 128 L178 156 L204 166 L32 212 L22 184 L68 170 Z"
                  fill="#D9F93B"
                  opacity={isDark ? 0.92 : 1}
                />

                {/* Checkmark Badge next to phone */}
                <circle
                  cx="176"
                  cy="44"
                  r="19"
                  fill={isDark ? '#0E1525' : '#FFFFFF'}
                  stroke={isDark ? '#38BDF8' : '#111827'}
                  strokeWidth="1.5"
                />
                <path
                  d="M167 44 L174 51 L192 31"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Hair & Head */}
                <path
                  d="M90 36 C82 26, 94 16, 102 22 C104 12, 118 12, 122 20 C130 18, 134 28, 126 36 C126 48, 118 56, 108 56 C98 56, 90 48, 90 36 Z"
                  fill={isDark ? '#0E1525' : '#FFFFFF'}
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Smile & eyes */}
                <circle cx="110" cy="36" r="1.6" fill={isDark ? '#F8FAFC' : '#111827'} />
                <circle cx="119" cy="35" r="1.6" fill={isDark ? '#F8FAFC' : '#111827'} />
                <path
                  d="M107 45 Q113 49 118 44"
                  fill="none"
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Neck & Torso */}
                <path
                  d="M101 55 L101 66 C86 68, 74 78, 66 96 L46 136 L58 140 L76 108 L78 142 L134 142 L136 106 L156 104 L166 78 L154 74 L144 92 L132 76 C126 68, 118 66, 114 66 L114 55"
                  fill={isDark ? '#0E1525' : '#FFFFFF'}
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Left hand resting */}
                <path
                  d="M46 136 C36 138, 28 143, 30 147 C34 150, 48 147, 56 142"
                  fill={isDark ? '#0E1525' : '#FFFFFF'}
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Smartphone */}
                <rect
                  x="154"
                  y="48"
                  width="18"
                  height="30"
                  rx="3"
                  transform="rotate(14 163 63)"
                  fill={isDark ? '#1E293B' : '#FFFFFF'}
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.4"
                />

                {/* Legs / Trousers */}
                <path
                  d="M78 142 C72 156, 74 176, 76 196 L104 196 L106 164 L132 164 L140 198 L168 198 C168 172, 162 146, 134 142 Z"
                  fill={isDark ? '#0E1525' : '#FFFFFF'}
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Left Sneaker */}
                <path
                  d="M80 196 L80 206 C70 212, 64 222, 66 227 C72 232, 92 232, 98 224 L98 196"
                  fill={isDark ? '#0E1525' : '#FFFFFF'}
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M66 225 C74 230, 90 230, 98 223" fill="none" stroke={isDark ? '#F8FAFC' : '#111827'} strokeWidth="4.5" strokeLinecap="round" />

                {/* Right Sneaker */}
                <path
                  d="M144 198 L144 218 C144 224, 168 226, 180 222 C184 218, 174 208, 164 204 L164 198"
                  fill={isDark ? '#0E1525' : '#FFFFFF'}
                  stroke={isDark ? '#F8FAFC' : '#111827'}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M144 220 C156 225, 172 225, 180 221" fill="none" stroke={isDark ? '#F8FAFC' : '#111827'} strokeWidth="4.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div
            className={`mt-6 flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-semibold ${
              isDark
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-emerald-200 bg-emerald-50 text-emerald-800'
            }`}
          >
            <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-emerald-500" />
            <span>Your Epeex Pro access is active. All 24 modules are unlocked.</span>
          </div>

          <p
            className={`mt-3 text-center text-xs ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            4 months Pro access · All modules &amp; Dark Mode enabled
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-white p-6 sm:p-8 border-[#E5E7EB]">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#111827]">
          Epeex Pro
        </h2>
        <Badge variant="neutral">4 Months</Badge>
      </div>

      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827]">
          {formatCurrencyInr(monthlyPriceInr)}
        </span>
        <span className="text-sm font-medium text-slate-600">/ 4 months</span>
      </div>

      <div className="mt-6">
        <h3 className="font-display text-base font-bold text-[#111827]">
          What you&apos;ll get
        </h3>

        <ul className="mt-3.5 space-y-2.5 text-sm text-slate-700">
          {PRO_BENEFITS.map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 space-y-3">
        <div className="space-y-3">
          <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (e.target.checked) setTermsError(false);
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#FF5A5F] cursor-pointer"
            />
            <span>
              I have read and agree to the{' '}
              <Link to="/terms" className="font-semibold text-[#FF5A5F] hover:underline">
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="font-semibold text-[#FF5A5F] hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {termsError && (
            <p className="text-xs font-medium text-rose-600">
              Please accept the Terms &amp; Conditions and Privacy Policy before proceeding.
            </p>
          )}

          <Button
            type="button"
            size="lg"
            className="w-full"
            onClick={handleCheckoutClick}
            disabled={loading}
          >
            {loading
              ? 'Opening UPI QR...'
              : `Upgrade to Pro · ${formatCurrencyInr(monthlyPriceInr)} / 4 months`}
          </Button>
        </div>

        <p className="text-center text-xs text-slate-500">
          Pay via UPI QR · 4 months Pro access
        </p>
      </div>
    </Card>
  );
};
