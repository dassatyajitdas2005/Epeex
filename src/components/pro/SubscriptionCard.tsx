import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrencyInr } from '@/lib/utils';
import { Badge, Button, Card } from '@/components/ui/Primitives';

interface SubscriptionCardProps {
  monthlyPriceInr: number;
  isPro: boolean;
  subscriptionStatus?: string;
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
  subscriptionStatus,
  loading = false,
  onUpgrade,
}) => {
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
  return (
    <Card className="bg-white p-6 sm:p-8 border-[#E5E7EB]">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#111827]">
          Epeex Pro
        </h2>

        {isPro && (
          <Badge variant="green">
            Active ({subscriptionStatus || 'pro'})
          </Badge>
        )}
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

        <ul className="mt-3.5 list-disc pl-5 space-y-2.5 text-sm text-slate-700 marker:text-slate-500">
          {PRO_BENEFITS.map((benefit, idx) => (
            <li key={idx}>{benefit}</li>
          ))}
        </ul>
      </div>

      <div className="mt-7 space-y-3">
        {isPro ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm font-medium text-emerald-800 text-center">
            Your Epeex Pro access is active. All 24 modules are unlocked.
          </div>
        ) : (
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
        )}

        <p className="text-center text-xs text-slate-500">
          Pay via UPI QR · 4 months Pro access
        </p>
      </div>
    </Card>
  );
};
