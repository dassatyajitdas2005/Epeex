import React, { useCallback, useEffect, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Info, Mail, Receipt, Send, ShieldCheck, X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { SubscriptionCard } from '@/components/pro/SubscriptionCard';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { db } from '@/lib/firebase';
import { formatCurrencyInr, formatReadableDate } from '@/lib/utils';
import { TERMS_VERSION } from '@/pages/TermsPage';
import { fetchUserPayments } from '@/services/subscriptionService';
import type { PaymentRecord } from '@/types';

const UPI_ID = 'dassatyajitdas2005-2@okicici';
const PRO_AMOUNT_INR = 89;
const PRO_DURATION_MONTHS = 4;
const UPI_QUERY = `pa=${encodeURIComponent(UPI_ID)}&pn=Epeex&am=${PRO_AMOUNT_INR}.00&cu=INR&tn=${encodeURIComponent('Epeex Pro 4 Months')}`;
const UPI_PAY_LINK = `upi://pay?${UPI_QUERY}`;
const GPAY_LINK = `tez://upi/pay?${UPI_QUERY}`;
const PHONEPE_LINK = `phonepe://pay?${UPI_QUERY}`;
const PAYTM_LINK = `paytmmp://pay?${UPI_QUERY}`;

interface UpiPaymentRequest {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  utr: string;
  amount: number;
  durationMonths: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  reviewedAt?: string;
}

function formatStepTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export const ProPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    firebaseUser,
    profile,
    subscription,
    effectiveRole,
    recordTermsAcceptance,
  } = useAuth();
  const { settings } = useCurriculum();
  const { isDark } = useTheme();

  const [showQrCheckout, setShowQrCheckout] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [utrInput, setUtrInput] = useState('');
  const [submittingUtr, setSubmittingUtr] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [upiRequests, setUpiRequests] = useState<UpiPaymentRequest[]>([]);
  const [adminRequests, setAdminRequests] = useState<UpiPaymentRequest[]>([]);
  const [processingRequestId, setProcessingRequestId] = useState<string | null>(null);

  const isAdmin = effectiveRole === 'admin';
  const isPro = effectiveRole === 'pro' || isAdmin;

  const loadAdminRequests = useCallback(async () => {
    if (!db) return;
    try {
      const snap = await getDocs(collection(db, 'paymentRequests'));
      const list = snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<UpiPaymentRequest, 'id'>) }))
        .sort((a, b) => {
          if (a.status === 'pending' && b.status !== 'pending') return -1;
          if (a.status !== 'pending' && b.status === 'pending') return 1;
          return b.createdAt.localeCompare(a.createdAt);
        });
      setAdminRequests(list);
    } catch {
      setAdminRequests([]);
    }
  }, []);

  const loadUpiRequests = useCallback(async (uid: string) => {
    if (!db) return;
    try {
      const snap = await getDocs(
        query(collection(db, 'paymentRequests'), where('uid', '==', uid))
      );
      const list = snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<UpiPaymentRequest, 'id'>) }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      setUpiRequests(list);
    } catch {
      setUpiRequests([]);
    }
  }, []);

  useEffect(() => {
    if (firebaseUser?.uid) {
      void fetchUserPayments(firebaseUser.uid)
        .then(setPayments)
        .catch(() => setPayments([]));
      void loadUpiRequests(firebaseUser.uid);
    }
    if (isAdmin) {
      void loadAdminRequests();
    }
  }, [firebaseUser?.uid, isAdmin, loadUpiRequests, loadAdminRequests]);

  const handleAdminDecision = async (
    req: UpiPaymentRequest,
    decision: 'approved' | 'rejected'
  ) => {
    if (!db) return;
    setProcessingRequestId(req.id);
    setStatusMessage(null);
    try {
      const now = new Date();
      const nowIso = now.toISOString();
      let emailNotice = '';
      if (decision === 'approved') {
        const end = new Date(now);
        end.setMonth(end.getMonth() + (req.durationMonths || PRO_DURATION_MONTHS));
        await setDoc(
          doc(db, 'subscriptions', req.uid),
          {
            uid: req.uid,
            status: 'active',
            planId: 'upi_4m_89',
            currentPeriodStart: nowIso,
            currentPeriodEnd: end.toISOString(),
            updatedAt: nowIso,
          },
          { merge: true }
        );

        try {
          const idToken = await firebaseUser?.getIdToken();
          if (idToken && req.email) {
            const emailRes = await fetch('/api/send-pro-confirmation', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${idToken}`,
              },
              body: JSON.stringify({
                toEmail: req.email,
                displayName: req.displayName,
                utr: req.utr,
                validTill: end.toISOString(),
              }),
            });
            emailNotice = emailRes.ok
              ? ' Confirmation email sent!'
              : ' (Email not sent — configure GMAIL_APP_PASSWORD on Vercel.)';
          }
        } catch {
          emailNotice = ' (Email not sent — server unreachable.)';
        }
      }
      await updateDoc(doc(db, 'paymentRequests', req.id), {
        status: decision,
        reviewedAt: nowIso,
      });
      await loadAdminRequests();
      setStatusMessage({
        type: 'success',
        text:
          decision === 'approved'
            ? `Approved 4-month Pro access for ${req.email || req.displayName}!${emailNotice}`
            : `Marked request ${req.utr} as rejected.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to update payment request.',
      });
    } finally {
      setProcessingRequestId(null);
    }
  };

  const handleUpgrade = async () => {
    setStatusMessage(null);
    await recordTermsAcceptance(TERMS_VERSION).catch(() => undefined);

    if (!firebaseUser) {
      navigate('/auth?redirect=/pro');
      return;
    }

    setShowQrCheckout(true);
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!firebaseUser || !db) {
      navigate('/auth?redirect=/pro');
      return;
    }

    const cleanedUtr = utrInput.trim();
    if (cleanedUtr.length < 8 || cleanedUtr.length > 40) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter a valid UTR / UPI Transaction Reference ID (8–40 characters).',
      });
      return;
    }

    const duplicate = upiRequests.some(
      (r) => r.utr.toLowerCase() === cleanedUtr.toLowerCase() && r.status !== 'rejected'
    );
    if (duplicate) {
      setStatusMessage({
        type: 'info',
        text: 'This UTR has already been submitted and is currently in your Payment History.',
      });
      return;
    }

    setSubmittingUtr(true);
    try {
      await addDoc(collection(db, 'paymentRequests'), {
        uid: firebaseUser.uid,
        email: profile?.email || firebaseUser.email || '',
        displayName:
          profile?.displayName ||
          firebaseUser.displayName ||
          firebaseUser.email?.split('@')[0] ||
          'Founder',
        utr: cleanedUtr,
        amount: PRO_AMOUNT_INR,
        durationMonths: PRO_DURATION_MONTHS,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
      setUtrInput('');
      setShowQrCheckout(false);
      await loadUpiRequests(firebaseUser.uid);
      setStatusMessage({
        type: 'success',
        text: 'Payment UTR submitted! Once verified, your confirmation email will be sent from epeexofficial@gmail.com (check your Gmail Spam folder too and tap "Report not spam").',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to submit payment reference. Please try again or email epeexofficial@gmail.com.',
      });
    } finally {
      setSubmittingUtr(false);
    }
  };

  return (
    <AppShell title="Epeex Pro">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-6">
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

        <SubscriptionCard
          monthlyPriceInr={settings.pricing.monthlyPriceInr}
          isPro={isPro}
          subscriptionStatus={subscription?.status}
          validUntil={subscription?.currentPeriodEnd}
          recurringEnabled={settings.pricing.recurringEnabled}
          onUpgrade={() => void handleUpgrade()}
        />

        {/* Simple UPI QR Modal */}
        {showQrCheckout && !isPro && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="upi-qr-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4"
            onClick={() => setShowQrCheckout(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="upi-qr-title"
                  className="font-display text-base font-extrabold text-[#111827]"
                >
                  Pay ₹{PRO_AMOUNT_INR} · 4 Months Pro
                </h2>
                <button
                  type="button"
                  onClick={() => setShowQrCheckout(false)}
                  aria-label="Close"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col items-center rounded-xl border border-[#E5E7EB] bg-white p-4">
                <img
                  src="/upi-qr-89.png"
                  alt="Epeex UPI QR Code"
                  className="w-48 h-48 object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] border border-[#E5E7EB] px-3 py-2">
                <span className="font-mono text-xs font-semibold text-[#111827] truncate">
                  {UPI_ID}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyUpi()}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={UPI_PAY_LINK}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FFD6D8] bg-[#FFF1F1] px-4 py-2.5 text-xs font-bold text-[#FF5A5F] hover:bg-[#FFE4E5] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Pay ₹{PRO_AMOUNT_INR} via Any UPI App
              </a>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={GPAY_LINK}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-1.5 px-2 text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                  <span>GPay</span>
                </a>
                <a
                  href={PHONEPE_LINK}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-1.5 px-2 text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#5F259F" />
                    <path
                      fill="#FFFFFF"
                      d="M14.8 7.5H9.4v1.6h2.2c.9 0 1.5.5 1.6 1.3H9.4v1.5h3.7c-.2.8-.9 1.3-1.8 1.3H9.4v1.6l3.4 3.7h2.3l-3.1-3.3c1.6-.3 2.7-1.4 2.9-3.3h1.3v-1.5h-1.3c-.1-.5-.2-.9-.4-1.3h1.7V7.5Z"
                    />
                  </svg>
                  <span>PhonePe</span>
                </a>
                <a
                  href={PAYTM_LINK}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-1.5 px-2 text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="1" y="4" width="22" height="16" rx="4" fill="#002970" />
                    <path fill="#00BAF2" d="M12 4h7a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-7V4Z" />
                    <text
                      x="12"
                      y="15"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9"
                      fontWeight="800"
                      fontFamily="sans-serif"
                    >
                      ₹
                    </text>
                  </svg>
                  <span>Paytm</span>
                </a>
              </div>

              <form
                onSubmit={(e) => void handleSubmitUtr(e)}
                className="pt-3 border-t border-slate-100 space-y-2.5"
              >
                <input
                  type="text"
                  required
                  value={utrInput}
                  onChange={(e) => setUtrInput(e.target.value)}
                  placeholder="Enter UTR / Transaction ID"
                  className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#FF5A5F] focus:outline-none"
                />
                <Button type="submit" size="md" className="w-full" disabled={submittingUtr}>
                  <Send className="h-3.5 w-3.5" />
                  {submittingUtr ? 'Submitting...' : 'Submit UTR'}
                </Button>
                <p className="text-center text-xs text-slate-500 pt-1">
                  Need help?{' '}
                  <a
                    href="mailto:epeexofficial@gmail.com"
                    className="font-semibold text-[#FF5A5F] hover:underline"
                  >
                    epeexofficial@gmail.com
                  </a>
                </p>
              </form>
            </div>
          </div>
        )}

        {/* Admin 1-Click UPI Approvals */}
        {isAdmin && (
          <Card className="p-5 sm:p-6 border-[#FFD6D8] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#FF5A5F]" />
                <h2 className="font-display text-base font-extrabold text-[#111827]">
                  Admin · UPI Payment Approvals
                </h2>
              </div>
              <Badge variant="neutral">
                {adminRequests.filter((r) => r.status === 'pending').length} Pending
              </Badge>
            </div>

            {adminRequests.length === 0 ? (
              <p className="text-xs text-slate-500">No UPI payment requests submitted yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {adminRequests.map((req) => (
                  <div
                    key={req.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111827] truncate">
                        {req.displayName} · <span className="font-normal text-slate-600">{req.email}</span>
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-slate-700">
                        UTR: <strong>{req.utr}</strong> · ₹{req.amount} ({req.durationMonths}m)
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {formatReadableDate(req.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {req.status === 'pending' ? (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            disabled={processingRequestId === req.id}
                            onClick={() => void handleAdminDecision(req, 'approved')}
                          >
                            Approve (4m Pro)
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={processingRequestId === req.id}
                            onClick={() => void handleAdminDecision(req, 'rejected')}
                          >
                            Reject
                          </Button>
                        </>
                      ) : (
                        <Badge variant={req.status === 'approved' ? 'green' : 'amber'}>
                          {req.status === 'approved' ? 'Approved' : 'Rejected'}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* Payment Process Tracker */}
        {(() => {
          const latestReq = upiRequests[0];
          const isApproved = latestReq?.status === 'approved' || isPro;
          const isRejected = latestReq?.status === 'rejected' && !isPro;
          const hasSubmitted = Boolean(latestReq) || isPro;

          const steps: Array<{
            title: string;
            description: string;
            time: string;
            state: 'done' | 'active' | 'rejected' | 'pending';
          }> = [
            {
              title: 'Payment Initiated',
              description: `Scan UPI QR or open any UPI app to pay ₹${PRO_AMOUNT_INR} for 4 months Pro.`,
              time: latestReq ? formatStepTime(latestReq.createdAt) : '',
              state: hasSubmitted ? 'done' : 'active',
            },
            {
              title: 'UTR Submitted',
              description: latestReq
                ? `UTR ${latestReq.utr} submitted for ₹${latestReq.amount}.`
                : 'Enter your UTR / Transaction ID after completing payment.',
              time: latestReq ? formatStepTime(latestReq.createdAt) : '',
              state: hasSubmitted ? 'done' : 'pending',
            },
            {
              title: isRejected
                ? 'Verification Failed'
                : isApproved
                  ? 'Confirmed'
                  : 'Pending Verification',
              description: isRejected
                ? 'UTR could not be verified. Please re-check or email epeexofficial@gmail.com.'
                : isApproved
                  ? 'Your payment is confirmed and verified.'
                  : latestReq
                    ? 'Your payment is pending confirmation. Usually verified within 5–30 minutes.'
                    : 'Admin verifies your UTR against UPI receipt.',
              time: isApproved
                ? formatStepTime(latestReq?.reviewedAt || subscription?.currentPeriodStart)
                : isRejected
                  ? formatStepTime(latestReq?.reviewedAt)
                  : latestReq
                    ? formatStepTime(latestReq.createdAt)
                    : '',
              state: isRejected
                ? 'rejected'
                : isApproved
                  ? 'done'
                  : latestReq
                    ? 'active'
                    : 'pending',
            },
            {
              title: 'Pro Access Activated',
              description: isApproved
                ? 'All 24 modules, Business Blueprint & Dark Mode are unlocked.'
                : 'All 24 modules & Dark Mode will unlock automatically once confirmed.',
              time: isApproved
                ? formatStepTime(latestReq?.reviewedAt || subscription?.currentPeriodStart)
                : '',
              state: isApproved ? 'done' : 'pending',
            },
          ];

          return (
            <Card className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2">
                  <Clock className="h-4.5 w-4.5 text-[#10B981]" />
                  <h2
                    className={`font-display text-base font-bold ${
                      isDark ? 'text-slate-100' : 'text-[#111827]'
                    }`}
                  >
                    Payment Process
                  </h2>
                </div>
                <Badge
                  variant={
                    isApproved
                      ? 'green'
                      : isRejected
                        ? 'amber'
                        : latestReq
                          ? 'neutral'
                          : 'neutral'
                  }
                >
                  {isApproved
                    ? 'Activated'
                    : isRejected
                      ? 'Action Needed'
                      : latestReq
                        ? 'In Progress'
                        : '4 Easy Steps'}
                </Badge>
              </div>

              <div className="space-y-0">
                {steps.map((step, index) => {
                  const isLast = index === steps.length - 1;
                  return (
                    <div key={step.title} className="flex items-stretch gap-3 sm:gap-4">
                      {/* Left Timestamp */}
                      <div className="w-16 shrink-0 pt-1 text-right">
                        <span
                          className={`text-[11px] font-semibold tabular-nums ${
                            isDark ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          {step.time || '—'}
                        </span>
                      </div>

                      {/* Center Circle + Vertical Line */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                            step.state === 'done'
                              ? 'bg-[#10B981] text-white shadow-xs'
                              : step.state === 'active'
                                ? 'bg-[#10B981]/15 text-[#10B981] ring-2 ring-[#10B981]'
                                : step.state === 'rejected'
                                  ? 'bg-rose-500 text-white'
                                  : isDark
                                    ? 'bg-slate-800 text-slate-500'
                                    : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          {step.state === 'done' ? (
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          ) : step.state === 'rejected' ? (
                            <X className="h-3.5 w-3.5 stroke-[3]" />
                          ) : step.state === 'active' ? (
                            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] animate-pulse" />
                          ) : null}
                        </div>

                        {!isLast && (
                          <div
                            className={`my-1 w-[2px] flex-1 min-h-[26px] ${
                              step.state === 'done'
                                ? 'bg-[#10B981]/60'
                                : isDark
                                  ? 'bg-slate-700'
                                  : 'bg-slate-200'
                            }`}
                          />
                        )}
                      </div>

                      {/* Right Content */}
                      <div className={`min-w-0 flex-1 ${isLast ? 'pb-0' : 'pb-5'}`}>
                        <p
                          className={`text-sm font-bold leading-tight pt-1 ${
                            step.state === 'pending'
                              ? isDark
                                ? 'text-slate-400'
                                : 'text-slate-500'
                              : isDark
                                ? 'text-slate-100'
                                : 'text-[#111827]'
                          }`}
                        >
                          {step.title}
                        </p>
                        <p
                          className={`mt-1 text-xs leading-relaxed ${
                            isDark ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })()}

        {/* Payment History */}
        {firebaseUser && (
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-4.5 w-4.5 text-[#FF5A5F]" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Payment History
              </h2>
            </div>

            {upiRequests.length === 0 && payments.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                No payment records on this account yet.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-slate-100 text-sm">
                {upiRequests.map((req) => (
                  <div
                    key={req.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#111827]">
                        UTR: {req.utr}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatCurrencyInr(req.amount)} · {req.durationMonths} Months ·{' '}
                        {formatReadableDate(req.createdAt)}
                      </p>
                    </div>
                    <Badge
                      variant={
                        req.status === 'approved'
                          ? 'green'
                          : req.status === 'rejected'
                            ? 'amber'
                            : 'neutral'
                      }
                    >
                      {req.status === 'pending'
                        ? 'Pending Verification'
                        : req.status === 'approved'
                          ? 'Approved'
                          : 'Rejected'}
                    </Badge>
                  </div>
                ))}

                {payments.map((pay) => (
                  <div
                    key={pay.paymentId}
                    className="py-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#111827]">
                        ID: {pay.paymentId}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatCurrencyInr(pay.amount)} · {formatReadableDate(pay.createdAt)}
                      </p>
                    </div>
                    <Badge variant={pay.status === 'captured' ? 'green' : 'neutral'}>
                      {pay.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}
        {/* Payment Help & Gmail Spam Note */}
        <Card
          className={`overflow-hidden border p-0 ${
            isDark ? 'border-[#263248] bg-[#111827]' : 'border-[#E5E7EB] bg-white'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-3 border-b px-5 py-4 sm:px-6 ${
              isDark
                ? 'border-[#1F2937] bg-[#161F30]'
                : 'border-slate-100 bg-gradient-to-r from-[#FFF8F8] to-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isDark
                    ? 'bg-[#FF5A5F]/15 text-[#FDA4AF]'
                    : 'bg-[#FFF1F1] text-[#FF5A5F]'
                }`}
              >
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2
                  className={`font-display text-sm sm:text-base font-bold ${
                    isDark ? 'text-slate-100' : 'text-[#111827]'
                  }`}
                >
                  Payment Confirmation &amp; Help
                </h2>
                <p
                  className={`text-[11px] sm:text-xs ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Email receipt &amp; dedicated support
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-3">
            <div
              className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                isDark
                  ? 'border-[#1F2937] bg-[#161F30]/60'
                  : 'border-slate-100 bg-[#FAF8F5]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                  isDark
                    ? 'bg-[#FF5A5F]/20 text-[#FDA4AF]'
                    : 'bg-[#FFE4E6] text-[#BE123C]'
                }`}
              >
                1
              </span>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                After payment verification, check your{' '}
                <strong className={isDark ? 'text-white' : 'text-[#111827]'}>
                  Gmail Inbox
                </strong>{' '}
                or{' '}
                <strong className={isDark ? 'text-white' : 'text-[#111827]'}>
                  Spam
                </strong>{' '}
                folder for your confirmation email from{' '}
                <span
                  className={`font-semibold ${
                    isDark ? 'text-[#FDA4AF]' : 'text-[#111827]'
                  }`}
                >
                  epeexofficial@gmail.com
                </span>
                .
              </p>
            </div>

            <div
              className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                isDark
                  ? 'border-[#1F2937] bg-[#161F30]/60'
                  : 'border-slate-100 bg-[#FAF8F5]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                  isDark
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                2
              </span>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                If found in Spam, open it and tap{' '}
                <strong className={isDark ? 'text-white' : 'text-[#111827]'}>
                  &ldquo;Report not spam&rdquo;
                </strong>{' '}
                so future updates arrive in your main inbox.
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 ${
                isDark
                  ? 'border-[#263248] bg-[#131B2E]'
                  : 'border-[#FFD6D8] bg-[#FFF8F8]'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                    isDark
                      ? 'bg-white/10 text-slate-200'
                      : 'bg-white text-[#FF5A5F] border border-[#FFD6D8]'
                  }`}
                >
                  3
                </span>
                <div>
                  <p
                    className={`text-xs font-bold ${
                      isDark ? 'text-slate-200' : 'text-[#111827]'
                    }`}
                  >
                    Need Payment Help?
                  </p>
                  <p
                    className={`text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    epeexofficial@gmail.com
                  </p>
                </div>
              </div>

              <a
                href="mailto:epeexofficial@gmail.com"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF5A5F] px-4 py-2 text-xs font-bold text-white hover:bg-[#e5484d] transition-colors shrink-0"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Support
              </a>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
};
