import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';
import {
  applyApiSecurityHeaders,
  assertAllowedOrigin,
  checkRateLimit,
  claimIdempotencyKey,
  escapeHtml,
  getClientIp,
  isValidUtr,
  requireJsonContentType,
  sanitizeInput,
  verifyFirebaseCaller,
} from './_lib/security';

const OFFICIAL_EMAIL = process.env.GMAIL_USER || 'epeexofficial@gmail.com';
const ADMIN_WHATSAPP_PHONE = '917872624993';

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
  const ipRate = checkRateLimit(`notify_ip:${ip}`, 8, 60_000);
  if (!ipRate.allowed) {
    res.setHeader('Retry-After', String(ipRate.retryAfterSec));
    return res.status(429).json({ error: 'Too many requests. Please wait a moment.' });
  }

  const authCheck = await verifyFirebaseCaller(req);
  if (!authCheck.ok) {
    return res.status(authCheck.status).json({ error: authCheck.error });
  }

  const uidMinuteRate = checkRateLimit(`notify_uid_min:${authCheck.caller.uid}`, 3, 60_000);
  if (!uidMinuteRate.allowed) {
    res.setHeader('Retry-After', String(uidMinuteRate.retryAfterSec));
    return res.status(429).json({ error: 'Too many payment alerts. Please wait a minute.' });
  }

  const uidHourRate = checkRateLimit(`notify_uid_hr:${authCheck.caller.uid}`, 10, 60 * 60_000);
  if (!uidHourRate.allowed) {
    res.setHeader('Retry-After', String(uidHourRate.retryAfterSec));
    return res.status(429).json({ error: 'Hourly payment submission limit reached. Please try later.' });
  }

  const { displayName, email, utr, amount, durationMonths, createdAt } = (req.body ?? {}) as {
    displayName?: string;
    email?: string;
    utr?: string;
    amount?: number;
    durationMonths?: number;
    createdAt?: string;
  };

  const safeUtr = sanitizeInput(utr, 40);
  if (!isValidUtr(safeUtr)) {
    return res.status(400).json({ error: 'Invalid UTR format' });
  }

  if (amount !== 89 || durationMonths !== 4) {
    return res.status(400).json({ error: 'Invalid plan amount or duration' });
  }

  // Prevent replay / duplicate API spam for the same UTR
  if (!claimIdempotencyKey(`notify_utr:${safeUtr.toLowerCase()}`, 15 * 60_000)) {
    return res.status(409).json({ error: 'Payment alert for this UTR was already submitted.' });
  }

  const safeName = sanitizeInput(displayName, 80) || 'Founder';
  // Always prefer verified Firebase caller email to prevent email spoofing
  const safeEmail = authCheck.caller.email || sanitizeInput(email, 160);
  const safeAmount = 89;
  const safeMonths = 4;
  const parsedCreatedAt = createdAt ? new Date(createdAt) : new Date();
  const timestamp = Number.isNaN(parsedCreatedAt.getTime()) ? new Date() : parsedCreatedAt;

  const istDateTime = timestamp.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const rawOrigin =
    (typeof req.headers.origin === 'string' && req.headers.origin) ||
    (req.headers.host ? `https://${req.headers.host}` : 'https://epeex.vercel.app');
  const safeOrigin =
    rawOrigin.includes('localhost') || rawOrigin.includes('127.0.0.1')
      ? 'https://epeex.vercel.app'
      : rawOrigin.replace(/\/+$/, '');
  const adminPanelUrl = `${safeOrigin}/pro#admin-panel`;

  const shortText = [
    `New EPEEX Pro Payment!`,
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Amount: ₹${safeAmount} (${safeMonths} Months)`,
    `UTR: ${safeUtr}`,
    `Date & Time: ${istDateTime}`,
    `App : epeex.vercel.app`,
  ].join('\n');

  let emailSent = false;
  let whatsappSent = false;

  // 1. Send instant email to epeexofficial@gmail.com
  const appPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  if (appPassword) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: OFFICIAL_EMAIL,
          pass: appPassword,
        },
      });

      await transporter.sendMail({
        from: `"EPEEX Payment Alert" <${OFFICIAL_EMAIL}>`,
        to: OFFICIAL_EMAIL,
        replyTo: safeEmail || OFFICIAL_EMAIL,
        subject: `New EPEEX Pro Payment: ₹${safeAmount} from ${safeName} (UTR: ${safeUtr})`,
        text: `${shortText}\n\nOpen Admin Panel: ${adminPanelUrl}`,
        html: `
          <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;background:#FFFFFF;">
            <div style="background:#0F1E3E;padding:18px 22px;color:#FFFFFF;">
              <div style="font-size:16px;font-weight:800;color:#FF5A5F;">EPEEX · Payment Alert</div>
              <div style="font-size:12px;color:#CBD5E1;margin-top:2px;">Action needed: Verify UTR in Admin Panel</div>
            </div>
            <div style="padding:20px 22px;color:#111827;font-size:14px;line-height:1.6;">
              <table style="width:100%;border-collapse:collapse;font-size:13px;">
                <tr><td style="padding:6px 0;color:#64748B;">Name</td><td style="padding:6px 0;font-weight:700;text-align:right;">${escapeHtml(safeName)}</td></tr>
                <tr><td style="padding:6px 0;color:#64748B;">Email</td><td style="padding:6px 0;font-weight:600;text-align:right;">${escapeHtml(safeEmail)}</td></tr>
                <tr><td style="padding:6px 0;color:#64748B;">Amount</td><td style="padding:6px 0;font-weight:800;color:#059669;text-align:right;">₹${safeAmount} (${safeMonths} Months)</td></tr>
                <tr><td style="padding:6px 0;color:#64748B;">UTR / Ref</td><td style="padding:6px 0;font-family:monospace;font-weight:800;text-align:right;">${escapeHtml(safeUtr)}</td></tr>
                <tr><td style="padding:6px 0;color:#64748B;">Date &amp; Time</td><td style="padding:6px 0;font-weight:600;text-align:right;">${escapeHtml(istDateTime)}</td></tr>
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px auto 6px;">
                <tr>
                  <td align="center" bgcolor="#FF5A5F" style="border-radius:999px;background-color:#FF5A5F;">
                    <a href="${adminPanelUrl}" target="_blank" style="display:inline-block;padding:13px 28px;font-family:Inter,Segoe UI,Arial,sans-serif;font-size:14px;font-weight:800;color:#FFFFFF;text-decoration:none;border-radius:999px;">
                      Open Admin Approvals
                    </a>
                  </td>
                </tr>
              </table>
            </div>
          </div>
        `,
      });
      emailSent = true;
    } catch (err) {
      console.error('notify-admin-payment nodemailer error:', err);
      emailSent = false;
    }
  }

  // Server-only fallback via Web3Forms if GMAIL_APP_PASSWORD is not configured or failed
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY || process.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (!emailSent && web3Key) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `New EPEEX Pro Payment: ₹${safeAmount} from ${safeName} (UTR: ${safeUtr})`,
          from_name: 'EPEEX Payment Alert',
          name: safeName,
          email: safeEmail || 'noreply@epeex.in',
          message: `${shortText}\n\nOpen Admin Panel: ${adminPanelUrl}`,
        }),
      });
      emailSent = w3Res.ok;
    } catch (err) {
      console.error('notify-admin-payment web3forms error:', err);
      emailSent = false;
    }
  }

  // 2. Optional automatic WhatsApp alert via CallMeBot if configured on Vercel
  const callMeBotKey = process.env.CALLMEBOT_API_KEY;
  if (callMeBotKey) {
    try {
      const waRes = await fetch(
        `https://api.callmebot.com/whatsapp.php?phone=${ADMIN_WHATSAPP_PHONE}&text=${encodeURIComponent(shortText)}&apikey=${encodeURIComponent(callMeBotKey)}`
      );
      whatsappSent = waRes.ok;
    } catch {
      whatsappSent = false;
    }
  }

  return res.status(200).json({ ok: true, emailSent, whatsappSent });
}
