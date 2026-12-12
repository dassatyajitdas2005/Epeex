import React, { useEffect, useState } from 'react';
import { Check, Crown, Info, Lock, Receipt } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { SubscriptionCard } from '@/components/pro/SubscriptionCard';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { formatCurrencyInr, formatReadableDate } from '@/lib/utils';
import {
  createRazorpayOrder,
  fetchUserPayments,
  loadRazorpayCheckoutScript,
  verifyRazorpayPaymentOnServer,
} from '@/services/subscriptionService';
import type { PaymentRecord } from '@/types';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export const ProPage: React.FC = () => {
  const navigate = useNavigate();
  const { firebaseUser, profile, subscription, effectiveRole, isConfigured, refreshSubscription } =
    useAuth();
  const { settings } = useCurriculum();

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  const isPro = effectiveRole === 'pro' || effectiveRole === 'admin';
  const isRazorpayConfigured = Boolean(import.meta.env.VITE_RAZORPAY_KEY_ID);

  useEffect(() => {
    if (firebaseUser?.uid) {
      void fetchUserPayments(firebaseUser.uid)
        .then(setPayments)
        .catch(() => setPayments([]));
    }
  }, [firebaseUser?.uid]);

  const handleUpgrade = async () => {
    setStatusMessage(null);

    if (!isConfigured) {
      setStatusMessage({
        type: 'info',
        text: 'Firebase and Razorpay credentials are not configured in this environment yet. Add your environment variables to enable live server-verified payments.',
      });
      return;
    }

    if (!firebaseUser) {
      navigate('/auth?redirect=/pro');
      return;
    }

    setCheckoutLoading(true);
    try {
      const scriptLoaded = await loadRazorpayCheckoutScript();
      if (!scriptLoaded || !window.Razorpay) {
        throw new Error('Could not load Razorpay Checkout script. Check your network connection.');
      }

      const order = await createRazorpayOrder();

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: settings.platformConfiguration.brandName,
        description: 'Epeex Pro Membership',
        order_id: order.orderId,
        prefill: {
          name: profile?.displayName ?? '',
          email: profile?.email ?? firebaseUser.email ?? '',
        },
        theme: { color: '#1D6CE0' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            setStatusMessage({
              type: 'info',
              text: 'Verifying payment signature with server...',
            });
            await verifyRazorpayPaymentOnServer(response);
            await refreshSubscription();
            if (firebaseUser.uid) {
              const updatedPayments = await fetchUserPayments(firebaseUser.uid);
              setPayments(updatedPayments);
            }
      setStatusMessage({
        type: 'success',
        text: 'Payment verified on server! Your Epeex Pro access is now active.',
      });
          } catch (err) {
            setStatusMessage({
              type: 'error',
              text:
                err instanceof Error
                  ? err.message
                  : 'Server verification failed. Pro access was not activated.',
            });
          }
        },
      });

      rzp.open();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to start checkout.',
      });
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <AppShell title="Epeex Pro">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D6CE0]">
            <Crown className="h-4 w-4" />
            Membership
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F1E3E]">
            Invest in your founder playbook
          </h1>
          <p className="text-sm text-slate-600">
            Simple, structured entrepreneurship learning from idea discovery through finance, Indian compliance, and scaling.
          </p>
        </div>

        {statusMessage && (
          <Card
            className={`p-4 text-sm flex items-start gap-2.5 ${
              statusMessage.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : statusMessage.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-900'
                  : 'border-sky-200 bg-sky-50 text-sky-900'
            }`}
          >
            <Info className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{statusMessage.text}</span>
          </Card>
        )}

        {(!isConfigured || !isRazorpayConfigured) && (
          <Card className="p-4 border-amber-200 bg-amber-50/70 text-xs sm:text-sm text-amber-900">
            <p className="font-bold">Payment Integration Notice</p>
            <p className="mt-1 leading-relaxed">
              Razorpay keys and Firebase Admin secrets are not yet configured in this local environment. Pro content will never unlock from client-side mock events—configure{' '}
              <code className="font-mono text-xs bg-amber-100 px-1 rounded">.env.local</code> and Vercel environment variables to activate live Razorpay server verification.
            </p>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <SubscriptionCard
              monthlyPriceInr={settings.pricing.monthlyPriceInr}
              isPro={isPro}
              subscriptionStatus={subscription?.status}
              recurringEnabled={settings.pricing.recurringEnabled}
              loading={checkoutLoading}
              onUpgrade={() => void handleUpgrade()}
            />
          </div>

          {/* Free vs Pro comparison */}
          <Card className="lg:col-span-5 p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              Free vs. Pro Access
            </h2>
            <div className="divide-y divide-slate-100 text-sm">
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="text-slate-600">Modules 01–02 + Course Overview</span>
                <Badge variant="green">Free & Pro</Badge>
              </div>
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="text-slate-600">Modules 03–24 (Full 12-Week Syllabus)</span>
                <Badge variant="blue">Pro Only</Badge>
              </div>
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="text-slate-600">Progress, Summaries & Quizzes</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <Check className="h-3.5 w-3.5" /> Included
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="text-slate-600">Business Cases & Venture Playbooks</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D6CE0]">
                  <Lock className="h-3.5 w-3.5" /> Pro
                </span>
              </div>
            </div>

            {!firebaseUser && (
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => navigate('/auth?redirect=/pro')}
              >
                Sign in to manage subscription
              </Button>
            )}
          </Card>
        </div>

        {/* Payment History */}
        {firebaseUser && (
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-4.5 w-4.5 text-purple-700" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Payment History
              </h2>
            </div>

            {payments.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                No verified payment records on this account yet.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs text-slate-400 uppercase">
                      <th className="py-2 pr-4">Date</th>
                      <th className="py-2 pr-4">Payment ID</th>
                      <th className="py-2 pr-4">Amount</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payments.map((pay) => (
                      <tr key={pay.paymentId}>
                        <td className="py-3 pr-4 text-slate-600">
                          {formatReadableDate(pay.createdAt)}
                        </td>
                        <td className="py-3 pr-4 font-mono text-xs text-slate-700">
                          {pay.paymentId}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-slate-900">
                          {formatCurrencyInr(pay.amount)}
                        </td>
                        <td className="py-3">
                          <Badge variant={pay.status === 'captured' ? 'green' : 'neutral'}>
                            {pay.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        )}
      </div>
    </AppShell>
  );
};
