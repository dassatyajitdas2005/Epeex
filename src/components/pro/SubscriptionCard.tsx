import React from 'react';
import { Check, ShieldCheck, Star } from 'lucide-react';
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
  'Full access to all 24 entrepreneurship modules across the 12-week course',
  'Lesson summaries and interactive practice quizzes for every topic',
  'Cloud-synced progress & bookmarks across mobile, tablet, and desktop',
  'India-specific business structures, GST, contracts & compliance lessons',
];

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  monthlyPriceInr,
  isPro,
  subscriptionStatus,
  recurringEnabled,
  loading = false,
  onUpgrade,
}) => {
  return (
    <Card className="p-6 border-[#E5E7EB]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E293B] text-white">
            <Star className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#0F1E3E]">Epeex Pro</h2>
            <p className="text-xs text-slate-500">
              {recurringEnabled
                ? 'Monthly recurring subscription'
                : '30-day Pro pass (server-verified via Razorpay)'}
            </p>
          </div>
        </div>

        <Badge variant={isPro ? 'green' : 'blue'}>
          {isPro ? `Active (${subscriptionStatus || 'pro'})` : 'Recommended'}
        </Badge>
      </div>

      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F1E3E]">
          {formatCurrencyInr(monthlyPriceInr)}
        </span>
        <span className="text-sm font-medium text-slate-500">/ month</span>
      </div>

      <ul className="mt-5 space-y-3">
        {PRO_BENEFITS.map((benefit, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-3">
        {isPro ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm font-medium text-emerald-800">
            Your Epeex Pro access is active. All 24 modules are unlocked.
          </div>
        ) : (
          <Button
            type="button"
            size="lg"
            className="w-full"
            onClick={onUpgrade}
            disabled={loading}
          >
            {loading
              ? 'Preparing Secure Checkout...'
              : `Upgrade to Pro · ${formatCurrencyInr(monthlyPriceInr)}/mo`}
          </Button>
        )}

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-[#FF5A5F]" />
          <span>Payments verified server-side via Razorpay API & webhooks</span>
        </div>
      </div>
    </Card>
  );
};
