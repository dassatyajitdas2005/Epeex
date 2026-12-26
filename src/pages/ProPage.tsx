import React, { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Clock, Download, ExternalLink, FileText, Info, Mail, Receipt, Send, ShieldCheck, X } from 'lucide-react';
import QRCode from 'qrcode';
import { useTheme } from '@/contexts/ThemeContext';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  where,
} from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { SubscriptionCard } from '@/components/pro/SubscriptionCard';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { db } from '@/lib/firebase';
import { formatCurrencyInr, formatReadableDate, getFriendlyErrorMessage } from '@/lib/utils';
import { TERMS_VERSION } from '@/pages/TermsPage';
import { fetchUserPayments } from '@/services/subscriptionService';

const UPI_ID = '7872624993@okbizaxis';
const ADMIN_WHATSAPP_NUMBER = '917872624993';
const PRO_AMOUNT_INR = 89;
const PRO_DURATION_MONTHS = 4;
const UPI_QUERY = `pa=${encodeURIComponent(UPI_ID)}&pn=EPEEX&am=${PRO_AMOUNT_INR}.00&cu=INR&tn=${encodeURIComponent('Epeex Pro 4 Months')}`;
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
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [utrInput, setUtrInput] = useState('');
  const [submittingUtr, setSubmittingUtr] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);
  const queryClient = useQueryClient();
  const [adminTab, setAdminTab] = useState<'pending' | 'approved'>('pending');
  const [processingRequestId, setProcessingRequestId] = useState<string | null>(null);
  const [pendingDecision, setPendingDecision] = useState<{
    req: UpiPaymentRequest;
    decision: 'approved' | 'rejected';
  } | null>(null);
  const [lastSubmittedWaLink, setLastSubmittedWaLink] = useState<string | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<{
    invoiceNo: string;
    title: string;
    customerName: string;
    customerEmail: string;
    utrOrId: string;
    amount: number;
    durationLabel: string;
    dateIso: string;
    status: 'paid' | 'pending' | 'rejected';
  } | null>(null);

  const isAdmin = effectiveRole === 'admin';
  const isPro = effectiveRole === 'pro' || isAdmin;

  const { data: payments = [] } = useQuery({
    queryKey: ['user-payments', firebaseUser?.uid],
    queryFn: () => fetchUserPayments(firebaseUser!.uid),
    enabled: Boolean(firebaseUser?.uid),
  });

  const { data: upiRequests = [] } = useQuery({
    queryKey: ['user-upi-requests', firebaseUser?.uid],
    queryFn: async () => {
      if (!db || !firebaseUser?.uid) return [];
      const snap = await getDocs(
        query(collection(db, 'paymentRequests'), where('uid', '==', firebaseUser.uid))
      );
      return snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<UpiPaymentRequest, 'id'>) }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    enabled: Boolean(firebaseUser?.uid && db),
  });

  const { data: adminRequests = [] } = useQuery({
    queryKey: ['admin-upi-requests'],
    queryFn: async () => {
      if (!db) return [];
      const snap = await getDocs(collection(db, 'paymentRequests'));
      return snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<UpiPaymentRequest, 'id'>) }))
        .sort((a, b) => {
          if (a.status === 'pending' && b.status !== 'pending') return -1;
          if (a.status !== 'pending' && b.status === 'pending') return 1;
          return b.createdAt.localeCompare(a.createdAt);
        });
    },
    enabled: Boolean(isAdmin && db),
  });

  useEffect(() => {
    if (!db || !firebaseUser?.uid) return;
    const q = query(collection(db, 'paymentRequests'), where('uid', '==', firebaseUser.uid));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const nextList = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<UpiPaymentRequest, 'id'>) }))
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        queryClient.setQueryData(['user-upi-requests', firebaseUser.uid], nextList);
      },
      () => undefined
    );
    return () => unsubscribe();
  }, [firebaseUser?.uid, queryClient]);

  useEffect(() => {
    if (!db || !isAdmin) return;
    const unsubscribe = onSnapshot(
      collection(db, 'paymentRequests'),
      (snap) => {
        const nextList = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<UpiPaymentRequest, 'id'>) }))
          .sort((a, b) => {
            if (a.status === 'pending' && b.status !== 'pending') return -1;
            if (a.status !== 'pending' && b.status === 'pending') return 1;
            return b.createdAt.localeCompare(a.createdAt);
          });
        queryClient.setQueryData(['admin-upi-requests'], nextList);
      },
      () => undefined
    );
    return () => unsubscribe();
  }, [isAdmin, queryClient]);

  useEffect(() => {
    void QRCode.toDataURL(UPI_PAY_LINK, {
      width: 512,
      margin: 2,
      color: { dark: '#111827', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => undefined);
  }, []);

  const handleAdminDecision = async (
    req: UpiPaymentRequest,
    decision: 'approved' | 'rejected'
  ) => {
    if (!db) return;
    if (req.status !== 'pending') {
      setStatusMessage({
        type: 'info',
        text: `This payment request (${req.utr}) has already been ${req.status}.`,
      });
      return;
    }

    setProcessingRequestId(req.id);
    setStatusMessage(null);
    try {
      const firestore = db;
      const now = new Date();
      const nowIso = now.toISOString();
      let emailNotice = '';
      let activatedAtIso = nowIso;
      let validTillIso = nowIso;
      let isRenewal = false;

      if (decision === 'approved') {
        const existingUtrSnap = await getDocs(
          query(
            collection(firestore, 'paymentRequests'),
            where('utr', '==', req.utr),
            where('status', '==', 'approved')
          )
        );
        const alreadyApprovedOther = existingUtrSnap.docs.some((d) => d.id !== req.id);
        if (alreadyApprovedOther) {
          throw new Error(`Duplicate UTR: ${req.utr} has already been approved.`);
        }
      }

      await runTransaction(firestore, async (tx) => {
        const reqRef = doc(firestore, 'paymentRequests', req.id);
        const reqSnap = await tx.get(reqRef);
        if (!reqSnap.exists()) {
          throw new Error('Payment request no longer exists.');
        }
        const currentStatus = (reqSnap.data() as { status?: string }).status;
        if (currentStatus !== 'pending') {
          throw new Error(`This payment request was already ${currentStatus}.`);
        }

        if (decision === 'approved') {
          const subRef = doc(firestore, 'subscriptions', req.uid);
          const subSnap = await tx.get(subRef);
          const existingSub = subSnap.exists()
            ? (subSnap.data() as {
                status?: string;
                currentPeriodStart?: string;
                currentPeriodEnd?: string;
                lastApprovedRequestId?: string;
                lastApprovedUtr?: string;
              })
            : null;

          if (
            existingSub?.lastApprovedRequestId === req.id ||
            (existingSub?.lastApprovedUtr &&
              existingSub.lastApprovedUtr.toLowerCase() === req.utr.toLowerCase())
          ) {
            throw new Error(`Duplicate approval blocked for UTR ${req.utr}.`);
          }

          const existingEndMs = existingSub?.currentPeriodEnd
            ? new Date(existingSub.currentPeriodEnd).getTime()
            : 0;
          const hasActivePeriod =
            existingSub?.status === 'active' &&
            Number.isFinite(existingEndMs) &&
            existingEndMs > now.getTime();

          const baseDate = hasActivePeriod ? new Date(existingEndMs) : new Date(now);
          const end = new Date(baseDate);
          end.setMonth(end.getMonth() + (req.durationMonths || PRO_DURATION_MONTHS));

          isRenewal = Boolean(existingSub?.currentPeriodStart);
          activatedAtIso = hasActivePeriod && existingSub?.currentPeriodStart
            ? existingSub.currentPeriodStart
            : nowIso;
          validTillIso = end.toISOString();

          tx.set(
            subRef,
            {
              uid: req.uid,
              status: 'active',
              planId: 'upi_4m_89',
              currentPeriodStart: activatedAtIso,
              currentPeriodEnd: validTillIso,
              lastApprovedRequestId: req.id,
              lastApprovedUtr: req.utr,
              expiryWarningSentFor: '',
              expiredNoticeSentFor: '',
              ...(isRenewal ? { renewedAt: nowIso } : {}),
              updatedAt: nowIso,
            },
            { merge: true }
          );
        }

        tx.update(reqRef, {
          status: decision,
          reviewedAt: nowIso,
          reviewedBy: firebaseUser?.email || 'admin',
        });
      });

      if (decision === 'approved') {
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
                activatedAt: activatedAtIso,
                validTill: validTillIso,
                isRenewal,
              }),
            });
            emailNotice = emailRes.ok
              ? ' Confirmation email sent to user & admin!'
              : ' (Email not sent — configure GMAIL_APP_PASSWORD on Vercel.)';
          }
        } catch {
          emailNotice = ' (Email not sent — server unreachable.)';
        }
      }

      await queryClient.invalidateQueries({ queryKey: ['admin-upi-requests'] });
      await queryClient.invalidateQueries({ queryKey: ['user-upi-requests', req.uid] });
      setStatusMessage({
        type: 'success',
        text:
          decision === 'approved'
            ? `${isRenewal ? 'Renewed' : 'Approved'} 4-month Pro access for ${req.email || req.displayName}!${emailNotice}`
            : `Marked request ${req.utr} as rejected.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: getFriendlyErrorMessage(err, 'Unable to update payment request.'),
      });
    } finally {
      setProcessingRequestId(null);
    }
  };

  const handleUpgrade = () => {
    setStatusMessage(null);

    if (!firebaseUser) {
      void recordTermsAcceptance(TERMS_VERSION).catch(() => undefined);
      navigate('/auth?redirect=/pro');
      return;
    }

    // Open QR checkout instantly; record terms acceptance in the background
    setShowQrCheckout(true);
    void recordTermsAcceptance(TERMS_VERSION).catch(() => undefined);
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
    setLastSubmittedWaLink(null);
    try {
      const existingUtrSnap = await getDocs(
        query(
          collection(db, 'paymentRequests'),
          where('uid', '==', firebaseUser.uid),
          where('utr', '==', cleanedUtr)
        )
      );
      const hasExistingActiveUtr = existingUtrSnap.docs.some(
        (d) => (d.data() as { status?: string }).status !== 'rejected'
      );
      if (hasExistingActiveUtr) {
        setStatusMessage({
          type: 'info',
          text: 'This UTR has already been submitted and cannot be reused.',
        });
        setSubmittingUtr(false);
        return;
      }

      const createdAt = new Date().toISOString();
      const payerName =
        profile?.displayName ||
        firebaseUser.displayName ||
        firebaseUser.email?.split('@')[0] ||
        'Founder';
      const payerEmail = profile?.email || firebaseUser.email || '';

      await addDoc(collection(db, 'paymentRequests'), {
        uid: firebaseUser.uid,
        email: payerEmail,
        displayName: payerName,
        utr: cleanedUtr,
        amount: PRO_AMOUNT_INR,
        durationMonths: PRO_DURATION_MONTHS,
        status: 'pending',
        createdAt,
      });

      const istDateTime = new Date(createdAt).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });

      // Notify Admin Email (epeexofficial@gmail.com) via backend API, with Web3Forms browser fallback
      let emailNotified = false;
      try {
        const idToken = await firebaseUser.getIdToken();
        const notifyRes = await fetch('/api/notify-admin-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            displayName: payerName,
            email: payerEmail,
            utr: cleanedUtr,
            amount: PRO_AMOUNT_INR,
            durationMonths: PRO_DURATION_MONTHS,
            createdAt,
          }),
        });
        if (notifyRes.ok) {
          const notifyData = (await notifyRes.json()) as { emailSent?: boolean };
          emailNotified = Boolean(notifyData.emailSent);
        }
      } catch {
        // fallback below
      }

      if (!emailNotified) {
        const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
        if (web3Key) {
          const liveOrigin =
            window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
              ? 'https://epeex.vercel.app'
              : window.location.origin;
          const adminPanelUrl = `${liveOrigin}/pro#admin-panel`;
          try {
            const w3Res = await fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({
                access_key: web3Key,
                subject: `New EPEEX Pro Payment: ₹${PRO_AMOUNT_INR} from ${payerName} (UTR: ${cleanedUtr})`,
                from_name: 'EPEEX Payment Alert',
                name: payerName,
                email: payerEmail || 'noreply@epeex.in',
                message: `New EPEEX Pro Payment!\nName: ${payerName}\nEmail: ${payerEmail}\nAmount: ₹${PRO_AMOUNT_INR} (${PRO_DURATION_MONTHS} Months)\nUTR: ${cleanedUtr}\nDate & Time: ${istDateTime}\n\nOpen Admin Approvals: ${adminPanelUrl}`,
              }),
            });
            emailNotified = w3Res.ok;
          } catch {
            // Admin notification is best-effort; UTR is saved in Firestore
          }
        }
      }

      const waText = [
        `New EPEEX Pro Payment!`,
        `Name: ${payerName}`,
        `Email: ${payerEmail}`,
        `Amount: ₹${PRO_AMOUNT_INR} (${PRO_DURATION_MONTHS} Months)`,
        `UTR: ${cleanedUtr}`,
        `Date & Time: ${istDateTime}`,
        `App : epeex.vercel.app`,
      ].join('\n');
      setLastSubmittedWaLink(
        `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`
      );

      setUtrInput('');
      setShowQrCheckout(false);
      await queryClient.invalidateQueries({ queryKey: ['user-upi-requests', firebaseUser.uid] });
      await queryClient.invalidateQueries({ queryKey: ['admin-upi-requests'] });
      setStatusMessage({
        type: 'success',
        text: emailNotified
          ? 'Payment UTR submitted & admin notified via email! Tap below to also send details on WhatsApp for fastest approval.'
          : 'Payment UTR submitted! Tap below to send details on WhatsApp for fastest approval.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: getFriendlyErrorMessage(
          err,
          'Unable to submit payment reference. Please try again or email epeexofficial@gmail.com.'
        ),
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
            className={`p-4 text-sm flex items-start gap-2.5 ${statusMessage.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : statusMessage.type === 'error'
                ? 'border-rose-200 bg-rose-50 text-rose-900'
                : 'border-sky-200 bg-sky-50 text-sky-900'
              }`}
          >
            <Info className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <div className="space-y-2.5 flex-1">
              <p>{statusMessage.text}</p>
              {statusMessage.type === 'success' && lastSubmittedWaLink && (
                <a
                  href={lastSubmittedWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Send Details on WhatsApp (Fast Approval)
                </a>
              )}
            </div>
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

              <div className="flex flex-col items-center rounded-xl border border-[#E5E7EB] bg-white p-3.5 gap-2.5">
                <img
                  src={qrDataUrl || '/upi-qr-epeex.png'}
                  alt="EPEEX Merchant UPI QR Code (₹89)"
                  className="w-48 h-48 object-contain"
                />
                <a
                  href={qrDataUrl || '/upi-qr-epeex.png'}
                  download="EPEEX-UPI-QR-89.png"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FAF8F5] px-3.5 py-1.5 text-[11px] font-bold text-[#111827] hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download QR
                </a>
              </div>

              <a
                href={UPI_PAY_LINK}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#FFD6D8] bg-[#FFF1F1] px-4 py-2.5 text-xs font-bold text-[#FF5A5F] hover:bg-[#FFE4E5] transition-colors"
              >
                {/* Overlapping UPI App Icons */}
                <span className="flex items-center -space-x-1.5 shrink-0" aria-hidden="true">
                  {/* Google G Icon */}
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white ring-2 ring-[#FFF1F1] shadow-2xs">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                    </svg>
                  </span>
                  {/* PhonePe */}
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5F259F] ring-2 ring-[#FFF1F1] text-[10px] font-extrabold text-white shadow-2xs">
                    पे
                  </span>
                  {/* Paytm */}
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#002970] ring-2 ring-[#FFF1F1] text-[7px] font-black tracking-tighter text-[#00BAF2] shadow-2xs">
                    pay
                  </span>
                  {/* BHIM UPI */}
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F97316] ring-2 ring-[#FFF1F1] text-[10px] font-extrabold text-white shadow-2xs">
                    ₹
                  </span>
                </span>
                <span>Pay ₹{PRO_AMOUNT_INR} via Any UPI App</span>
              </a>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={GPAY_LINK}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-2 px-2 text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  {/* Google G + Pay */}
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                  <span className="font-semibold text-[#5F6368]">Pay</span>
                </a>
                <a
                  href={PHONEPE_LINK}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-2 px-2 text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#5F259F" />
                    <text
                      x="12"
                      y="16.2"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="13.5"
                      fontWeight="800"
                      fontFamily="sans-serif"
                    >
                      पे
                    </text>
                  </svg>
                  <span>PhonePe</span>
                </a>
                <a
                  href={PAYTM_LINK}
                  className="inline-flex items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] py-2 px-2 text-[11px] font-bold text-slate-700 hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
                >
                  <svg className="h-4 w-12 shrink-0" viewBox="0 0 64 20" aria-hidden="true">
                    <text
                      x="4"
                      y="15"
                      fill={isDark ? '#FFFFFF' : '#002970'}
                      fontSize="16"
                      fontWeight="900"
                      fontFamily="sans-serif"
                      letterSpacing="-0.7"
                    >
                      pay
                    </text>
                    <text
                      x="32"
                      y="15"
                      fill="#00BAF2"
                      fontSize="16"
                      fontWeight="900"
                      fontFamily="sans-serif"
                      letterSpacing="-0.7"
                    >
                      tm
                    </text>
                  </svg>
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

        {/* Admin 1-Click UPI Approvals & Approved History */}
        {isAdmin && (() => {
          const pendingList = adminRequests.filter((r) => r.status === 'pending');
          const approvedList = adminRequests
            .filter((r) => r.status === 'approved')
            .sort((a, b) => (b.reviewedAt || b.createdAt).localeCompare(a.reviewedAt || a.createdAt));
          const totalApprovedAmount = approvedList.reduce((sum, r) => sum + (r.amount || 0), 0);
          const visibleList = adminTab === 'pending' ? pendingList : approvedList;

          return (
            <Card id="admin-panel" className="p-5 sm:p-6 border-[#FFD6D8] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#FF5A5F]" />
                  <h2 className="font-display text-base font-extrabold text-[#111827]">
                    Admin · UPI Payment Panel
                  </h2>
                </div>
                <Badge variant="green">
                  {approvedList.length} Confirmed · {formatCurrencyInr(totalApprovedAmount)}
                </Badge>
              </div>

              {/* Two Admin Filter Buttons: Pending Approvals & Approved History */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAdminTab('pending')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${adminTab === 'pending'
                    ? 'border-[#FF5A5F] bg-[#FF5A5F] text-white shadow-xs'
                    : isDark
                      ? 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-[#FF5A5F]/50'
                      : 'border-[#E5E7EB] bg-[#FAF8F5] text-slate-700 hover:border-[#FF5A5F]/50'
                    }`}
                >
                  <span>Pending Approvals</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${adminTab === 'pending'
                      ? 'bg-white/20 text-white'
                      : isDark
                        ? 'bg-slate-700 text-slate-200'
                        : 'bg-white text-[#111827] border border-slate-200'
                      }`}
                  >
                    {pendingList.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAdminTab('approved')}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${adminTab === 'approved'
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                    : isDark
                      ? 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-emerald-500/50'
                      : 'border-[#E5E7EB] bg-[#FAF8F5] text-slate-700 hover:border-emerald-500/50'
                    }`}
                >
                  <span>Approved</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${adminTab === 'approved'
                      ? 'bg-white/20 text-white'
                      : isDark
                        ? 'bg-slate-700 text-slate-200'
                        : 'bg-white text-[#111827] border border-slate-200'
                      }`}
                  >
                    {approvedList.length}
                  </span>
                </button>
              </div>

              {visibleList.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">
                  {adminTab === 'pending'
                    ? 'No pending UPI payment approvals right now.'
                    : 'No approved payments confirmed yet.'}
                </p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-[#E5E7EB]">
                  <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        <th className="px-3 py-2.5 w-14">Sl No.</th>
                        <th className="px-3 py-2.5">User Name</th>
                        <th className="px-3 py-2.5 whitespace-nowrap">Amount</th>
                        <th className="px-3 py-2.5 whitespace-nowrap">Date</th>
                        <th className="px-3 py-2.5 whitespace-nowrap">Time</th>
                        <th className="px-3 py-2.5 text-right whitespace-nowrap">
                          {adminTab === 'pending' ? 'Action' : 'Status'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {visibleList.map((req, index) => {
                        const dateSource =
                          req.status === 'approved' && req.reviewedAt
                            ? req.reviewedAt
                            : req.createdAt;
                        return (
                          <tr key={req.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="px-3 py-3 font-semibold text-slate-500 tabular-nums">
                              {index + 1}
                            </td>
                            <td className="px-3 py-3 min-w-[180px]">
                              <p className="font-bold text-[#111827] truncate max-w-[220px]">
                                {req.displayName}
                              </p>
                              <p className="text-[11px] text-slate-500 truncate max-w-[220px]">
                                {req.email}
                              </p>
                              <p className="mt-0.5 font-mono text-[11px] text-slate-600">
                                UTR: {req.utr}
                              </p>
                            </td>
                            <td className="px-3 py-3 font-bold text-[#111827] whitespace-nowrap">
                              {formatCurrencyInr(req.amount)}
                              <span className="block text-[11px] font-normal text-slate-500">
                                {req.durationMonths} Months
                              </span>
                            </td>
                            <td className="px-3 py-3 text-xs text-slate-600 whitespace-nowrap">
                              {formatReadableDate(dateSource)}
                            </td>
                            <td className="px-3 py-3 text-xs font-medium text-slate-600 whitespace-nowrap tabular-nums">
                              {formatStepTime(dateSource) || '—'}
                            </td>
                            <td className="px-3 py-3 text-right whitespace-nowrap">
                              {req.status === 'pending' ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <Button
                                    type="button"
                                    size="sm"
                                    disabled={processingRequestId === req.id}
                                    onClick={() => setPendingDecision({ req, decision: 'approved' })}
                                  >
                                    Approve
                                  </Button>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={processingRequestId === req.id}
                                    onClick={() => setPendingDecision({ req, decision: 'rejected' })}
                                  >
                                    Reject
                                  </Button>
                                </div>
                              ) : (
                                <Badge variant="green">Confirmed</Badge>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          );
        })()}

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
                    className={`font-display text-base font-bold ${isDark ? 'text-slate-100' : 'text-[#111827]'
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
                          className={`text-[11px] font-semibold tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-500'
                            }`}
                        >
                          {step.time || '—'}
                        </span>
                      </div>

                      {/* Center Circle + Vertical Line */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${step.state === 'done'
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
                            className={`my-1 w-[2px] flex-1 min-h-[26px] ${step.state === 'done'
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
                          className={`text-sm font-bold leading-tight pt-1 ${step.state === 'pending'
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
                          className={`mt-1 text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'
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

        {/* Payment History (Professional Invoices) */}
        {firebaseUser && (
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Receipt className="h-4.5 w-4.5 text-[#FF5A5F]" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Payment History &amp; Invoices
                </h2>
              </div>
              {(upiRequests.length > 0 || payments.length > 0) && (
                <span className="text-xs font-semibold text-slate-500">
                  {upiRequests.length + payments.length} Receipt{upiRequests.length + payments.length > 1 ? 's' : ''}
                </span>
              )}
            </div>

            {upiRequests.length === 0 && payments.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                No payment records on this account yet.
              </p>
            ) : (
              <div className="mt-4 space-y-3 text-sm">
                {upiRequests.map((req) => {
                  const invoiceNo = `INV-${req.utr.slice(-6).toUpperCase()}`;
                  const displayDate =
                    req.status === 'approved' && req.reviewedAt
                      ? req.reviewedAt
                      : req.createdAt;
                  return (
                    <div
                      key={req.id}
                      className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isDark
                        ? 'border-slate-800 bg-[#0B1120]/70'
                        : 'border-[#E5E7EB] bg-[#FAF8F5]'
                        }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-extrabold text-[#FF5A5F]">
                            #{invoiceNo}
                          </span>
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
                                ? 'Paid · Verified'
                                : 'Rejected'}
                          </Badge>
                        </div>

                        <p className="font-display text-sm font-bold text-[#111827]">
                          Epeex Pro Membership ({req.durationMonths} Months)
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatReadableDate(displayDate)} · {formatStepTime(displayDate)} ·{' '}
                          <span className="font-mono">UTR: {req.utr}</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/70">
                        <div className="text-left sm:text-right">
                          <p className="font-display text-base font-extrabold text-[#111827]">
                            {formatCurrencyInr(req.amount)}
                          </p>
                          <p className="text-[11px] text-slate-500">via UPI</p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedInvoice({
                              invoiceNo,
                              title: `Epeex Pro Membership (${req.durationMonths} Months)`,
                              customerName:
                                req.displayName ||
                                profile?.displayName ||
                                firebaseUser.displayName ||
                                'Founder',
                              customerEmail: req.email || firebaseUser.email || '',
                              utrOrId: req.utr,
                              amount: req.amount,
                              durationLabel: `${req.durationMonths} Months`,
                              dateIso: displayDate,
                              status:
                                req.status === 'approved'
                                  ? 'paid'
                                  : req.status === 'rejected'
                                    ? 'rejected'
                                    : 'pending',
                            })
                          }
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${isDark
                            ? 'border-slate-700 bg-slate-800 text-slate-100 hover:border-[#FF5A5F]'
                            : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#FF5A5F] hover:text-[#FF5A5F]'
                            }`}
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>Invoice</span>
                        </button>
                      </div>
                    </div>
                  );
                })}

                {payments.map((pay) => {
                  const invoiceNo = `INV-${pay.paymentId.slice(-6).toUpperCase()}`;
                  return (
                    <div
                      key={pay.paymentId}
                      className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isDark
                        ? 'border-slate-800 bg-[#0B1120]/70'
                        : 'border-[#E5E7EB] bg-[#FAF8F5]'
                        }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-extrabold text-[#FF5A5F]">
                            #{invoiceNo}
                          </span>
                          <Badge variant={pay.status === 'captured' ? 'green' : 'neutral'}>
                            {pay.status === 'captured' ? 'Paid' : pay.status}
                          </Badge>
                        </div>
                        <p className="font-display text-sm font-bold text-[#111827]">
                          Epeex Pro Membership
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatReadableDate(pay.createdAt)} ·{' '}
                          <span className="font-mono">Ref: {pay.paymentId}</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                        <p className="font-display text-base font-extrabold text-[#111827]">
                          {formatCurrencyInr(pay.amount)}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedInvoice({
                              invoiceNo,
                              title: 'Epeex Pro Membership',
                              customerName:
                                profile?.displayName || firebaseUser.displayName || 'Founder',
                              customerEmail: firebaseUser.email || '',
                              utrOrId: pay.paymentId,
                              amount: pay.amount,
                              durationLabel: 'Pro Access',
                              dateIso: pay.createdAt,
                              status: pay.status === 'captured' ? 'paid' : 'pending',
                            })
                          }
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${isDark
                            ? 'border-slate-700 bg-slate-800 text-slate-100 hover:border-[#FF5A5F]'
                            : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#FF5A5F] hover:text-[#FF5A5F]'
                            }`}
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>Invoice</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        )}

        {/* Official Paper Document Invoice Modal */}
        {selectedInvoice && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="invoice-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs px-4 py-6 overflow-y-auto"
            onClick={() => setSelectedInvoice(null)}
          >
            <div
              style={{ backgroundColor: '#FFFFFF', color: '#111827' }}
              className="relative w-full max-w-lg rounded-md border border-neutral-300 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] overflow-hidden my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Paper Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0F1E3E] via-[#FF5A5F] to-[#0F1E3E]" />

              {/* Paper Document Header */}
              <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 py-5 sm:px-8">
                <div>
                  <p className="font-display text-xl font-black tracking-tight text-[#FF5A5F]">
                    EPEEX
                  </p>
                  <p className="text-[11px] font-medium text-neutral-500">
                    Learn. Plan. Execute. Grow.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-right">
                    <h3
                      id="invoice-modal-title"
                      className="font-display text-lg font-extrabold tracking-widest text-neutral-900"
                    >
                      INVOICE
                    </h3>
                    <p className="font-mono text-xs font-bold text-neutral-600">
                      #{selectedInvoice.invoiceNo}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedInvoice(null)}
                    aria-label="Close invoice"
                    className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Paper Document Body */}
              <div className="px-6 py-6 sm:px-8 space-y-6 text-xs sm:text-sm">
                {/* Billed To & Invoice Metadata */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-dashed border-neutral-200">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      Billed To
                    </p>
                    <p className="font-bold text-neutral-900 truncate">
                      {selectedInvoice.customerName}
                    </p>
                    <p className="text-xs text-neutral-600 truncate">
                      {selectedInvoice.customerEmail}
                    </p>
                  </div>

                  <div className="text-right space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      Receipt Details
                    </p>
                    <p className="font-semibold text-neutral-900">
                      {formatReadableDate(selectedInvoice.dateIso)}
                    </p>
                    <p className="text-xs text-neutral-500 tabular-nums">
                      {formatStepTime(selectedInvoice.dateIso)} · UPI
                    </p>
                  </div>
                </div>

                {/* Itemized Table */}
                <div className="border border-neutral-200 rounded-sm overflow-hidden">
                  <div className="grid grid-cols-12 bg-neutral-100 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-neutral-600 border-b border-neutral-200">
                    <span className="col-span-8">Description</span>
                    <span className="col-span-4 text-right">Amount</span>
                  </div>
                  <div className="grid grid-cols-12 items-start px-3.5 py-3 gap-2">
                    <div className="col-span-8 space-y-0.5">
                      <p className="font-bold text-neutral-900">{selectedInvoice.title}</p>
                      <p className="text-[11px] font-mono text-neutral-500">
                        UTR / Ref: {selectedInvoice.utrOrId}
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Validity: {selectedInvoice.durationLabel}
                      </p>
                    </div>
                    <div className="col-span-4 text-right font-bold text-neutral-900 tabular-nums">
                      {formatCurrencyInr(selectedInvoice.amount)}.00
                    </div>
                  </div>
                </div>

                {/* Total + Stamp Row */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div>
                    <span
                      className={`inline-block rounded-sm border-2 px-2.5 py-1 font-display text-[11px] font-black uppercase tracking-widest -rotate-2 ${selectedInvoice.status === 'paid'
                        ? 'border-emerald-600 text-emerald-700'
                        : selectedInvoice.status === 'rejected'
                          ? 'border-rose-600 text-rose-700'
                          : 'border-amber-500 text-amber-700'
                        }`}
                    >
                      {selectedInvoice.status === 'paid'
                        ? 'PAID · VERIFIED'
                        : selectedInvoice.status === 'rejected'
                          ? 'REJECTED'
                          : 'PENDING'}
                    </span>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                      Total Paid (INR)
                    </p>
                    <p className="font-display text-2xl font-black text-neutral-900 tabular-nums">
                      {formatCurrencyInr(selectedInvoice.amount)}.00
                    </p>
                  </div>
                </div>

                {/* Paper Footer + Download */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-200">
                  <p className="text-[11px] text-neutral-500">
                    Official Receipt · epeexofficial@gmail.com
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                      const inv = selectedInvoice;
                      const dateStr = formatReadableDate(inv.dateIso);
                      const timeStr = formatStepTime(inv.dateIso);
                      const statusText =
                        inv.status === 'paid'
                          ? 'PAID · VERIFIED'
                          : inv.status === 'rejected'
                            ? 'REJECTED'
                            : 'PENDING VERIFICATION';
                      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>EPEEX Invoice #${inv.invoiceNo}</title>
<style>
  body { font-family: Inter, Segoe UI, Arial, sans-serif; background: #FAF8F5; color: #111827; padding: 32px 16px; margin: 0; }
  .card { max-width: 520px; margin: 0 auto; background: #fff; border: 1px solid #E5E7EB; border-radius: 16px; overflow: hidden; }
  .head { padding: 20px 24px; background: #FFF8F8; border-bottom: 1px solid #F1F5F9; }
  .brand { font-size: 20px; font-weight: 800; color: #FF5A5F; margin: 0; }
  .sub { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: #64748B; text-transform: uppercase; margin: 4px 0 0; }
  .body { padding: 24px; font-size: 13px; }
  .row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .box { background: #FAF8F5; border: 1px solid #F1F5F9; border-radius: 12px; padding: 14px; display: flex; justify-content: space-between; margin-bottom: 18px; }
  .label { font-size: 10px; font-weight: 700; text-transform: uppercase; color: #64748B; margin: 0 0 4px; }
  .total { background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 12px; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; margin-top: 16px; }
  .badge { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #ECFDF5; color: #047857; border: 1px solid #A7F3D0; }
</style>
</head>
<body>
  <div class="card">
    <div class="head">
      <p class="brand">EPEEX</p>
      <p class="sub">Official Payment Receipt</p>
    </div>
    <div class="body">
      <div class="row">
        <div><p class="label">Invoice No.</p><strong>#${inv.invoiceNo}</strong></div>
        <span class="badge">${statusText}</span>
      </div>
      <div class="box">
        <div><p class="label">Billed To</p><strong>${inv.customerName}</strong><br/><span style="color:#64748B">${inv.customerEmail}</span></div>
        <div style="text-align:right"><p class="label">Date &amp; Time</p><strong>${dateStr}</strong><br/><span style="color:#64748B">${timeStr}</span></div>
      </div>
      <div class="row" style="border-bottom:1px solid #E5E7EB;padding-bottom:8px;margin-bottom:8px;"><span class="label">Description</span><span class="label">Amount</span></div>
      <div class="row"><div><strong>${inv.title}</strong><br/><span style="color:#64748B;font-family:monospace">UTR / Ref: ${inv.utrOrId}</span></div><strong>${formatCurrencyInr(inv.amount)}.00</strong></div>
      <div class="total"><strong style="font-size:12px">TOTAL PAID (UPI)</strong><strong style="font-size:18px;color:#059669">${formatCurrencyInr(inv.amount)}.00</strong></div>
      <p style="margin-top:18px;font-size:11px;color:#64748B;text-align:center">Support: epeexofficial@gmail.com</p>
    </div>
  </div>
</body>
</html>`;
                      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `EPEEX-Invoice-${inv.invoiceNo}.html`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Payment Help & Gmail Spam Note */}
        <Card
          className={`overflow-hidden border p-0 ${isDark ? 'border-[#263248] bg-[#111827]' : 'border-[#E5E7EB] bg-white'
            }`}
        >
          <div
            className={`flex items-center justify-between gap-3 border-b px-5 py-4 sm:px-6 ${isDark
              ? 'border-[#1F2937] bg-[#161F30]'
              : 'border-slate-100 bg-gradient-to-r from-[#FFF8F8] to-white'
              }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isDark
                  ? 'bg-[#FF5A5F]/15 text-[#FDA4AF]'
                  : 'bg-[#FFF1F1] text-[#FF5A5F]'
                  }`}
              >
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2
                  className={`font-display text-sm sm:text-base font-bold ${isDark ? 'text-slate-100' : 'text-[#111827]'
                    }`}
                >
                  Payment Confirmation &amp; Help
                </h2>
                <p
                  className={`text-[11px] sm:text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                >
                  Email receipt &amp; dedicated support
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-3">
            <div
              className={`flex items-start gap-3 rounded-xl border p-3.5 ${isDark
                ? 'border-[#1F2937] bg-[#161F30]/60'
                : 'border-slate-100 bg-[#FAF8F5]'
                }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${isDark
                  ? 'bg-[#FF5A5F]/20 text-[#FDA4AF]'
                  : 'bg-[#FFE4E6] text-[#BE123C]'
                  }`}
              >
                1
              </span>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'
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
                  className={`font-semibold ${isDark ? 'text-[#FDA4AF]' : 'text-[#111827]'
                    }`}
                >
                  epeexofficial@gmail.com
                </span>
                .
              </p>
            </div>

            <div
              className={`flex items-start gap-3 rounded-xl border p-3.5 ${isDark
                ? 'border-[#1F2937] bg-[#161F30]/60'
                : 'border-slate-100 bg-[#FAF8F5]'
                }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${isDark
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-emerald-100 text-emerald-700'
                  }`}
              >
                2
              </span>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'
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
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 ${isDark
                ? 'border-[#263248] bg-[#131B2E]'
                : 'border-[#FFD6D8] bg-[#FFF8F8]'
                }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${isDark
                    ? 'bg-white/10 text-slate-200'
                    : 'bg-white text-[#FF5A5F] border border-[#FFD6D8]'
                    }`}
                >
                  3
                </span>
                <div>
                  <p
                    className={`text-xs font-bold ${isDark ? 'text-slate-200' : 'text-[#111827]'
                      }`}
                  >
                    Need Payment Help?
                  </p>
                  <p
                    className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'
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

      {pendingDecision && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-admin-decision-title"
        >
          <Card
            className={`w-full max-w-md p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-[#0F172A] border-[#1F2937]' : 'bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="confirm-admin-decision-title"
                  className={`font-display text-base sm:text-lg font-extrabold ${
                    pendingDecision.decision === 'approved'
                      ? 'text-emerald-600'
                      : 'text-rose-600'
                  }`}
                >
                  {pendingDecision.decision === 'approved'
                    ? 'Confirm Approve Payment'
                    : 'Confirm Reject Payment'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {pendingDecision.decision === 'approved'
                    ? 'This will activate 4-Month EPEEX Pro and send confirmation emails.'
                    : 'This will mark the UTR request as rejected.'}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close confirmation"
                onClick={() => setPendingDecision(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
                isDark
                  ? 'border-[#1F2937] bg-[#111827] text-slate-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Name</span>
                <span className="font-bold">{pendingDecision.req.displayName}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Email</span>
                <span className="font-semibold break-all">{pendingDecision.req.email}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Amount</span>
                <span className="font-bold text-emerald-600">
                  {formatCurrencyInr(pendingDecision.req.amount)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">UTR / Ref</span>
                <span className="font-mono font-bold">{pendingDecision.req.utr}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={processingRequestId === pendingDecision.req.id}
                onClick={() => setPendingDecision(null)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={processingRequestId === pendingDecision.req.id}
                className={
                  pendingDecision.decision === 'approved'
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-rose-600 hover:bg-rose-700 text-white'
                }
                onClick={() => {
                  const target = pendingDecision;
                  setPendingDecision(null);
                  void handleAdminDecision(target.req, target.decision);
                }}
              >
                {pendingDecision.decision === 'approved'
                  ? 'Confirm Approve'
                  : 'Confirm Reject'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </AppShell>
  );
};
