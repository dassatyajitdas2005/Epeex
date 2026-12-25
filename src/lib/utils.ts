import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { AccentColor, DifficultyLevel, Module, WeekRange } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function formatReadableDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatCurrencyInr(amountInRupees: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amountInRupees);
}

export function getModuleWeekGroup(mod: Module): WeekRange {
  if (mod.weekGroup) return mod.weekGroup;
  if (mod.order <= 8) return 'Weeks 1 - 4';
  if (mod.order <= 16) return 'Weeks 5 - 8';
  return 'Weeks 9 - 12';
}

export function getModuleDifficulty(mod: Module): DifficultyLevel {
  if (mod.difficultyLevel) return mod.difficultyLevel;
  if (mod.order <= 4) return 'Beginner';
  if (mod.order <= 8) return 'Intermediate';
  if (mod.order <= 12) return 'Advanced';
  return 'Expert';
}

export const DIFFICULTY_PILL_STYLES: Record<DifficultyLevel, string> = {
  Beginner: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Intermediate: 'bg-sky-100 text-sky-800 border-sky-200',
  Advanced: 'bg-amber-100 text-amber-800 border-amber-200',
  Expert: 'bg-rose-100 text-rose-800 border-rose-200',
};

export const ACCENT_STYLES: Record<
  AccentColor,
  {
    bgSoft: string;
    bgBadge: string;
    text: string;
    border: string;
    progress: string;
    iconBg: string;
  }
> = {
  purple: {
    bgSoft: 'bg-[#EEF5FF]',
    bgBadge: 'bg-[#E3EEFF] text-[#1D6CE0]',
    text: 'text-[#1D6CE0]',
    border: 'border-[#DCE6F2]',
    progress: 'bg-[#1D6CE0]',
    iconBg: 'bg-[#EEF5FF] text-[#1D6CE0]',
  },
  orange: {
    bgSoft: 'bg-[#EEF5FF]',
    bgBadge: 'bg-[#E3EEFF] text-[#1D6CE0]',
    text: 'text-[#1D6CE0]',
    border: 'border-[#DCE6F2]',
    progress: 'bg-[#1D6CE0]',
    iconBg: 'bg-[#EEF5FF] text-[#1D6CE0]',
  },
  blue: {
    bgSoft: 'bg-[#EEF5FF]',
    bgBadge: 'bg-[#E3EEFF] text-[#1D6CE0]',
    text: 'text-[#1D6CE0]',
    border: 'border-[#DCE6F2]',
    progress: 'bg-[#1D6CE0]',
    iconBg: 'bg-[#EEF5FF] text-[#1D6CE0]',
  },
  green: {
    bgSoft: 'bg-emerald-50',
    bgBadge: 'bg-emerald-100 text-emerald-800',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    progress: 'bg-emerald-600',
    iconBg: 'bg-emerald-50 text-emerald-700',
  },
};

export function parseInlineFormatting(
  text: string
): Array<{ text: string; bold?: boolean; italic?: boolean }> {
  const tokens: Array<{ text: string; bold?: boolean; italic?: boolean }> = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: text.slice(lastIndex, match.index) });
    }
    const segment = match[0];
    if (segment.startsWith('**') && segment.endsWith('**')) {
      tokens.push({ text: segment.slice(2, -2), bold: true });
    } else if (segment.startsWith('*') && segment.endsWith('*')) {
      tokens.push({ text: segment.slice(1, -1), italic: true });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ text: text.slice(lastIndex) });
  }

  return tokens.length > 0 ? tokens : [{ text }];
}

export function getFriendlyErrorMessage(
  err: unknown,
  fallback = 'Something went wrong. Please try again.'
): string {
  const rawCode =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const rawMessage = err instanceof Error ? err.message : '';
  const combined = `${rawCode} ${rawMessage}`.toLowerCase();

  if (
    combined.includes('network-request-failed') ||
    combined.includes('failed to fetch') ||
    combined.includes('unavailable') ||
    combined.includes('offline')
  ) {
    return 'Network connection looks slow or offline. Please check your internet and try again.';
  }

  if (
    combined.includes('invalid-credential') ||
    combined.includes('wrong-password') ||
    combined.includes('user-not-found')
  ) {
    return "Incorrect email or password. If you signed up with Google, use 'Continue with Google' or tap 'Forgot password?'.";
  }

  if (combined.includes('email-already-in-use')) {
    return 'An account with this email already exists. Please sign in instead.';
  }

  if (combined.includes('invalid-email')) {
    return 'Please enter a valid email address.';
  }

  if (combined.includes('weak-password')) {
    return 'Password must be at least 6 characters.';
  }

  if (combined.includes('too-many-requests')) {
    return 'Too many attempts. Please wait a minute and try again.';
  }

  if (
    combined.includes('popup-closed-by-user') ||
    combined.includes('cancelled-popup-request')
  ) {
    return 'Sign-in was cancelled. Please try again when ready.';
  }

  if (combined.includes('popup-blocked')) {
    return 'Sign-in popup was blocked by your browser. Please allow popups and try again.';
  }

  if (combined.includes('user-disabled')) {
    return 'This account has been disabled. Please contact epeexofficial@gmail.com.';
  }

  if (combined.includes('requires-recent-login')) {
    return 'For security, please log out and sign in again to continue.';
  }

  if (combined.includes('permission-denied')) {
    return 'You do not have permission to perform this action.';
  }

  // Never expose raw Firebase or internal SDK error strings to users
  if (
    !rawMessage ||
    rawMessage.toLowerCase().includes('firebase') ||
    /\(auth\/|\(firestore\//i.test(rawMessage)
  ) {
    return fallback;
  }

  return rawMessage;
}
