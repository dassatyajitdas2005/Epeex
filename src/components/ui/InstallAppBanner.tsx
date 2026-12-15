import React, { useEffect, useRef, useState } from 'react';
import { Download, Share, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function isMobileOrTabletDevice(): boolean {
  const nav = window.navigator as Navigator & {
    userAgentData?: { mobile?: boolean };
  };
  const ua = nav.userAgent || '';

  if (/Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua)) {
    return true;
  }

  // iPadOS 13+ identifies as Macintosh in UA while exposing touch hardware
  if (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1) {
    return true;
  }

  if (nav.userAgentData?.mobile === true) {
    return true;
  }

  // Catch Android tablets even when "Desktop site" masks the UA string as Linux x86_64
  if (
    !/(Windows NT|Macintosh|CrOS)/i.test(ua) &&
    nav.maxTouchPoints > 1 &&
    window.matchMedia('(pointer: coarse)').matches
  ) {
    return true;
  }

  return false;
}

export const InstallAppBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [helpText, setHelpText] = useState<string | null>(null);
  const dismissedInVisitRef = useRef(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone || !isMobileOrTabletDevice()) return;

    const ua = window.navigator.userAgent;
    const iosDevice = /iPad|iPhone|iPod/.test(ua) || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    setIsIos(iosDevice);
    setVisible(true);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!dismissedInVisitRef.current) {
        setVisible(true);
      }
    };

    const handleAppInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (!visible) return null;

  const handleDismiss = () => {
    dismissedInVisitRef.current = true;
    setVisible(false);
  };

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setVisible(false);
      }
      setDeferredPrompt(null);
      return;
    }

    if (isIos) {
      setHelpText('Tap Share below, then select "Add to Home Screen".');
    } else {
      setHelpText('Open your browser menu (⋮) and tap "Install app" or "Add to Home screen".');
    }
  };

  return (
    <div
      role="region"
      aria-label="Install Epeex App"
      className="fixed top-2 inset-x-0 z-50 px-3 sm:px-4 pointer-events-none"
    >
      <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#1E293B] text-white shadow-xl px-3.5 py-2.5 pointer-events-auto">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/icon-192.png"
              alt="Epeex"
              className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain shadow-xs"
            />
            <div className="min-w-0">
              <p className="font-display text-xs sm:text-sm font-extrabold leading-tight truncate">
                Install Epeex App
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300 leading-snug truncate">
                Download for a faster, better learning experience
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => void handleInstall()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5A5F] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#E0484D] transition-colors cursor-pointer"
            >
              {isIos && !deferredPrompt ? (
                <Share className="h-3.5 w-3.5" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>Install</span>
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss install notification"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {helpText && (
          <p className="mt-2 rounded-xl bg-white/10 px-3 py-1.5 text-[11px] font-medium text-slate-100">
            {helpText}
          </p>
        )}
      </div>
    </div>
  );
};
