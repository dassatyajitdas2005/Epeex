import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Tag, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const ORIGINAL_PRICE = 4999;
const EPEEX_PRICE = 89;
const DISCOUNT_PERCENT = Math.round(((ORIGINAL_PRICE - EPEEX_PRICE) / ORIGINAL_PRICE) * 100);

export const PromoOfferModal: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { firebaseUser, profile, subscription, effectiveRole, loading } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Wait until auth AND Firestore profile/subscription have finished loading for this exact user
    if (loading || !firebaseUser || !profile || profile.uid !== firebaseUser.uid) {
      setOpen(false);
      return;
    }

    const hasActiveSub = Boolean(
      subscription?.status === 'active' &&
        (!subscription.currentPeriodEnd ||
          new Date(subscription.currentPeriodEnd).getTime() > Date.now())
    );

    // Only show to free users without Pro/Admin access, and never while already on /pro
    if (effectiveRole !== 'free' || hasActiveSub || location.pathname === '/pro') {
      setOpen(false);
      return;
    }

    const storageKey = `epeex_offer_dismissed_v1_${firebaseUser.uid}`;
    try {
      if (sessionStorage.getItem(storageKey) === '1') {
        return;
      }
    } catch {
      // ignore sessionStorage errors
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [firebaseUser, profile, subscription, effectiveRole, loading, location.pathname]);

  const dismiss = () => {
    setOpen(false);
    if (firebaseUser) {
      try {
        sessionStorage.setItem(`epeex_offer_dismissed_v1_${firebaseUser.uid}`, '1');
      } catch {
        // ignore storage errors
      }
    }
  };

  const handleOpenPro = () => {
    dismiss();
    navigate('/pro');
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="epeex-offer-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 backdrop-blur-xs px-4 py-6"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-br from-[#B91C1C] via-[#FF5A5F] to-[#F59E0B] p-5 sm:p-6 shadow-2xl animate-pro-confetti"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cross Button */}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close offer"
          className="absolute top-3.5 right-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/40 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top Banner Header */}
        <div className="flex flex-wrap items-center gap-2 pr-8">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FDE047] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#111827] shadow-xs">
            <Sparkles className="h-3 w-3" />
            Limited Time Offer
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
            <Tag className="h-3 w-3" />
            {DISCOUNT_PERCENT}% OFF
          </span>
        </div>

        <h2
          id="epeex-offer-title"
          className="mt-3 font-display text-xl sm:text-2xl font-extrabold leading-tight text-white drop-shadow-xs"
        >
          Your learning starts from ₹{EPEEX_PRICE} only
        </h2>
        <p className="mt-1 text-xs sm:text-sm font-medium text-white/90">
          For your career excellence · Unlock all 24 modules &amp; Business Blueprint
        </p>

        {/* Clickable Ticket Card (inspired by voucher/ticket style) */}
        <button
          type="button"
          onClick={handleOpenPro}
          className="group relative mt-4 w-full text-left cursor-pointer focus:outline-none"
        >
          <div className="relative overflow-hidden rounded-2xl bg-white text-[#111827] shadow-lg transition-transform duration-200 group-hover:scale-[1.015]">
            {/* Side Ticket Notches */}
            <span
              className="pointer-events-none absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#DC2626]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#F59E0B]"
              aria-hidden="true"
            />

            <div className="flex items-stretch">
              {/* Left Main Price Block */}
              <div className="flex-1 px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF5A5F]">
                  Epeex Pro · 4 Months
                </p>

                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827]">
                    ₹{EPEEX_PRICE}
                  </span>
                  <span className="text-sm font-bold text-slate-400 line-through">
                    ₹{ORIGINAL_PRICE.toLocaleString('en-IN')}+
                  </span>
                </div>

                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  Other platforms charge ₹{ORIGINAL_PRICE.toLocaleString('en-IN')}+
                </p>
              </div>

              {/* Right Stub */}
              <div className="flex w-24 sm:w-28 shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-slate-200 bg-[#FFFBEB] px-2 py-4 text-center">
                <span className="font-display text-xl sm:text-2xl font-extrabold text-[#B91C1C] leading-none">
                  {DISCOUNT_PERCENT}%
                </span>
                <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
                  Discount
                </span>
                <span className="mt-2 inline-flex items-center gap-0.5 rounded-full bg-[#FF5A5F] px-2.5 py-1 text-[10px] font-bold text-white group-hover:bg-[#E0484D]">
                  Claim <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        </button>

        {/* Bottom Actions: Claim CTA + Ignore */}
        <div className="mt-4 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleOpenPro}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-[#0F1E3E] transition-colors cursor-pointer"
          >
            Unlock Pro for ₹{EPEEX_PRICE}
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={dismiss}
            className="px-4 py-1 text-xs font-semibold text-white/85 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Ignore
          </button>
        </div>
      </div>
    </div>
  );
};
