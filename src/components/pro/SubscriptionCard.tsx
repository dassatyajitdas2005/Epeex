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
        {/* Smart Theme Curved Header */}
        <div
          className={`relative px-6 pt-6 pb-9 sm:px-8 ${
            isDark
              ? 'bg-gradient-to-br from-[#192848] via-[#261F3D] to-[#132A2E]'
              : 'bg-gradient-to-br from-[#FFF1F1] via-[#FFE4E6] to-[#ECFDF5]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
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

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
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

        {/* Benefits & Active Banner */}
        <div className="px-6 pb-6 pt-3 sm:px-8 sm:pb-8">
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
