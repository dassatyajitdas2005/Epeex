import type { VercelRequest, VercelResponse } from '@vercel/node';

const ADMIN_EMAIL = 'dassatyajitdas2005@gmail.com';

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

export function applyApiSecurityHeaders(res: VercelResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
}

export function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export function checkRateLimit(
  bucketKey: string,
  maxRequests = 12,
  windowMs = 60_000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = rateBuckets.get(bucketKey);

  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function assertAllowedOrigin(req: VercelRequest): boolean {
  const origin = req.headers.origin;
  if (!origin) {
    // Same-origin or server-to-server requests without Origin header
    return true;
  }
  try {
    const host = new URL(origin).hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.vercel.app') ||
      host === 'epeex.in' ||
      host.endsWith('.epeex.in')
    ) {
      return true;
    }
    const reqHost = String(req.headers.host || '').split(':')[0].toLowerCase();
    return Boolean(reqHost && host === reqHost);
  } catch {
    return false;
  }
}

export interface VerifiedCaller {
  uid: string;
  email: string;
  emailVerified: boolean;
  isAdmin: boolean;
}

export async function verifyFirebaseCaller(
  req: VercelRequest
): Promise<{ ok: true; caller: VerifiedCaller } | { ok: false; status: number; error: string }> {
  const authHeader = req.headers.authorization || '';
  const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!idToken) {
    return { ok: false, status: 401, error: 'Missing Authorization token' };
  }

  const apiKey = process.env.VITE_FIREBASE_API_KEY;
  if (!apiKey) {
    return { ok: false, status: 503, error: 'Server authentication not configured' };
  }

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!res.ok) {
      return { ok: false, status: 401, error: 'Invalid or expired session token' };
    }

    const data = (await res.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean; disabled?: boolean }>;
    };
    const user = data.users?.[0];
    if (!user?.localId || user.disabled) {
      return { ok: false, status: 401, error: 'Unauthorized account' };
    }

    const email = (user.email || '').trim();
    const emailVerified = Boolean(user.emailVerified);
    const isAdmin = email.toLowerCase() === ADMIN_EMAIL && emailVerified;

    return {
      ok: true,
      caller: {
        uid: user.localId,
        email,
        emailVerified,
        isAdmin,
      },
    };
  } catch {
    return { ok: false, status: 503, error: 'Unable to verify session' };
  }
}

export function sanitizeInput(value: unknown, maxLen = 120): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t\0<>]/g, ' ').trim().slice(0, maxLen);
}

export function sanitizeMultiline(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\0<>]/g, '').trim().slice(0, maxLen);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formatIstDate(iso?: string): string {
  if (!iso) return 'N/A';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'N/A';
  return parsed.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function requireJsonContentType(req: VercelRequest): boolean {
  const ct = String(req.headers['content-type'] || '').toLowerCase();
  return ct.includes('application/json');
}

const cooldownMap = new Map<string, number>();

export function claimIdempotencyKey(key: string, ttlMs = 10 * 60_000): boolean {
  const now = Date.now();
  // Prune expired entries occasionally
  if (cooldownMap.size > 500) {
    for (const [k, expiresAt] of cooldownMap.entries()) {
      if (expiresAt <= now) cooldownMap.delete(k);
    }
  }
  const existing = cooldownMap.get(key);
  if (existing && existing > now) {
    return false;
  }
  cooldownMap.set(key, now + ttlMs);
  return true;
}

export function isValidUtr(utr: string): boolean {
  return /^[A-Za-z0-9_-]{8,40}$/.test(utr);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}
