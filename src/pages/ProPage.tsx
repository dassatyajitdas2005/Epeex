import React, { useCallback, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Info, Mail, Receipt, Send, ShieldCheck, X } from 'lucide-react';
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
                Pay ₹{PRO_AMOUNT_INR} via UPI App
              </a>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={GPAY_LINK}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-1.5 text-center text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  GPay
                </a>
                <a
                  href={PHONEPE_LINK}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-1.5 text-center text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  PhonePe
                </a>
                <a
                  href={PAYTM_LINK}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-1.5 text-center text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  Paytm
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
        <Card className="p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Mail className="h-4.5 w-4.5 text-[#FF5A5F]" />
            <h2 className="font-display text-sm sm:text-base font-bold text-[#111827]">
              Payment Confirmation &amp; Help
            </h2>
          </div>

          <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
            <li>
              After payment verification, check your <strong>Gmail Inbox</strong> or{' '}
              <strong>Spam</strong> folder for the confirmation email from{' '}
              <span className="font-semibold text-[#111827]">epeexofficial@gmail.com</span>.
            </li>
            <li>
              If found in Spam, open it and click <strong>&ldquo;Report not spam&rdquo;</strong>.
            </li>
            <li>
              Payment Help:{' '}
              <a
                href="mailto:epeexofficial@gmail.com"
                className="font-semibold text-[#FF5A5F] hover:underline"
              >
                epeexofficial@gmail.com
              </a>
            </li>
          </ol>
        </Card>
      </div>
    </AppShell>
  );
};
