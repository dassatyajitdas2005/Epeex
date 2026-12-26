import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';
import {
  applyApiSecurityHeaders,
  assertAllowedOrigin,
  checkRateLimit,
  claimIdempotencyKey,
  escapeHtml,
  formatIstDate,
  getClientIp,
  isValidEmail,
  requireJsonContentType,
  sanitizeInput,
  verifyFirebaseCaller,
} from './_lib/security';

const SENDER_EMAIL = process.env.GMAIL_USER || 'epeexofficial@gmail.com';

type LifecycleEvent = 'expiring_soon' | 'expired';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  applyApiSecurityHeaders(res);

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!assertAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden origin' });
  }

  if (!requireJsonContentType(req)) {
    return res.status(415).json({ error: 'Content-Type must be application/json' });
  }

  const ip = getClientIp(req);
  const ipRate = checkRateLimit(`lifecycle_ip:${ip}`, 10, 60_000);
  if (!ipRate.allowed) {
    res.setHeader('Retry-After', String(ipRate.retryAfterSec));
    return res.status(429).json({ error: 'Too many requests.' });
  }

  const authCheck = await verifyFirebaseCaller(req);
  if (!authCheck.ok) {
    return res.status(authCheck.status).json({ error: authCheck.error });
  }

  const uidRate = checkRateLimit(`lifecycle_uid:${authCheck.caller.uid}`, 4, 60 * 60_000);
  if (!uidRate.allowed) {
    res.setHeader('Retry-After', String(uidRate.retryAfterSec));
    return res.status(429).json({ error: 'Lifecycle notification limit reached.' });
  }

  const { eventType, displayName, email, activatedAt, validTill } = (req.body ?? {}) as {
    eventType?: LifecycleEvent;
    displayName?: string;
    email?: string;
    activatedAt?: string;
    validTill?: string;
  };

  if (eventType !== 'expiring_soon' && eventType !== 'expired') {
    return res.status(400).json({ error: 'Invalid lifecycle eventType.' });
  }

  const safeEmail = authCheck.caller.email || sanitizeInput(email, 160);
  if (!isValidEmail(safeEmail)) {
    return res.status(400).json({ error: 'Valid user email is required.' });
  }

  const safeName = sanitizeInput(displayName, 80) || 'Founder';
  const periodKey = sanitizeInput(validTill, 40) || 'unknown';

  // Deduplicate per UID + event + periodEnd (24 hours in-memory; Firestore persists across cold starts)
  if (!claimIdempotencyKey(`lifecycle:${authCheck.caller.uid}:${eventType}:${periodKey}`, 24 * 60 * 60_000)) {
    return res.status(200).json({ ok: true, deduplicated: true });
  }

  const appPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  if (!appPassword) {
    return res.status(200).json({ ok: true, emailSent: false });
  }

  const formattedActivateDate = formatIstDate(activatedAt);
  const formattedEndDate = formatIstDate(validTill);
  const isExpired = eventType === 'expired';

  const rawOrigin =
    (typeof req.headers.origin === 'string' && req.headers.origin) ||
    (req.headers.host ? `https://${req.headers.host}` : 'https://epeex.vercel.app');
  const safeOrigin =
    rawOrigin.includes('localhost') || rawOrigin.includes('127.0.0.1')
      ? 'https://epeex.vercel.app'
      : rawOrigin.replace(/\/+$/, '');
  const renewUrl = `${safeOrigin}/pro`;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: SENDER_EMAIL,
        pass: appPassword,
      },
    });

    // 1. User notification email
    await transporter.sendMail({
      from: `EPEEX <${SENDER_EMAIL}>`,
      to: safeEmail,
      subject: isExpired
        ? 'Your EPEEX Pro Membership Has Expired — Renew for ₹89'
        : 'Reminder: Your EPEEX Pro Membership Is Expiring Soon',
      text: [
        `Hi ${safeName},`,
        '',
        isExpired
          ? 'Your 4-Month EPEEX Pro membership has expired.'
          : 'Your 4-Month EPEEX Pro membership is expiring soon.',
        '',
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        `Pro Activate Date: ${formattedActivateDate}`,
        `Pro End Date: ${formattedEndDate}`,
        '',
        `Renew your EPEEX Pro access anytime for just ₹89: ${renewUrl}`,
        '',
        'Best regards,',
        'Team EPEEX',
      ].join('\n'),
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#FAF8F5;color:#111827;">
          <div style="background:#1E293B;color:#FFFFFF;padding:20px 24px;border-radius:16px 16px 0 0;">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.5px;color:${isExpired ? '#EF4444' : '#F59E0B'};text-transform:uppercase;">
              ${isExpired ? 'EPEEX Pro Expired' : 'EPEEX Pro Expiry Reminder'}
            </p>
            <h1 style="margin:6px 0 0;font-size:20px;font-weight:800;">
              ${isExpired ? 'Your Pro Plan Has Ended' : 'Your Pro Plan Ends Soon'}
            </h1>
          </div>
          <div style="background:#FFFFFF;padding:24px;border:1px solid #E5E7EB;border-top:none;border-radius:0 0 16px 16px;">
            <p style="margin:0 0 12px;font-size:14px;">Hi <strong>${escapeHtml(safeName)}</strong>,</p>
            <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">
              ${
                isExpired
                  ? 'Your <strong>EPEEX Pro (4 Months)</strong> membership has expired. Renew now to keep full access to all 24 modules, Business Dictionary, Business Blueprint, and Dark Mode.'
                  : 'Your <strong>EPEEX Pro (4 Months)</strong> membership is expiring soon. Renew early so your learning never stops.'
              }
            </p>
            <div style="background:#FAF8F5;border:1px solid #E5E7EB;border-radius:12px;padding:14px;margin:16px 0;font-size:13px;">
              <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
              <p style="margin:0 0 6px;"><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
              <p style="margin:0 0 6px;"><strong>Pro Activate Date:</strong> ${escapeHtml(formattedActivateDate)}</p>
              <p style="margin:0;"><strong>Pro End Date:</strong> ${escapeHtml(formattedEndDate)}</p>
            </div>
            <a href="${renewUrl}" style="display:inline-block;background:#FF5A5F;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:13px;padding:11px 22px;border-radius:9999px;">
              Renew EPEEX Pro (₹89) →
            </a>
            <p style="margin:20px 0 0;font-size:12px;color:#64748B;">
              Need help? Contact <a href="mailto:epeexofficial@gmail.com" style="color:#FF5A5F;">epeexofficial@gmail.com</a>
            </p>
          </div>
        </div>
      `,
    });

    // 2. Admin notification email (epeexofficial@gmail.com)
    await transporter.sendMail({
      from: `"EPEEX Pro System" <${SENDER_EMAIL}>`,
      to: SENDER_EMAIL,
      subject: isExpired
        ? `Pro Expired: ${safeName} (${safeEmail}) · Ended ${formattedEndDate}`
        : `Pro Expiring Soon: ${safeName} (${safeEmail}) · Ends ${formattedEndDate}`,
      text: [
        isExpired ? 'EPEEX Pro Membership Expired' : 'EPEEX Pro Membership Expiring Soon',
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        `Pro Activate Date: ${formattedActivateDate}`,
        `Pro End Date: ${formattedEndDate}`,
      ].join('\n'),
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;background:#FFFFFF;">
          <div style="background:#0F1E3E;padding:16px 20px;color:#FFFFFF;">
            <div style="font-size:15px;font-weight:800;color:${isExpired ? '#EF4444' : '#F59E0B'};">
              EPEEX · ${isExpired ? 'Pro Membership Expired' : 'Pro Expiring Soon'}
            </div>
            <div style="font-size:12px;color:#CBD5E1;margin-top:2px;">Subscription lifecycle alert</div>
          </div>
          <div style="padding:18px 20px;color:#111827;font-size:13px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:6px 0;color:#64748B;">Name</td><td style="padding:6px 0;font-weight:700;text-align:right;">${escapeHtml(safeName)}</td></tr>
              <tr><td style="padding:6px 0;color:#64748B;">Email</td><td style="padding:6px 0;font-weight:600;text-align:right;">${escapeHtml(safeEmail)}</td></tr>
              <tr><td style="padding:6px 0;color:#64748B;">Pro Activate Date</td><td style="padding:6px 0;font-weight:700;text-align:right;">${escapeHtml(formattedActivateDate)}</td></tr>
              <tr><td style="padding:6px 0;color:#64748B;">Pro End Date</td><td style="padding:6px 0;font-weight:800;color:${isExpired ? '#DC2626' : '#D97706'};text-align:right;">${escapeHtml(formattedEndDate)}</td></tr>
            </table>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ ok: true, emailSent: true });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to send lifecycle notification.',
    });
  }
}
