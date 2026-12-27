import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';
import {
  applyApiSecurityHeaders,
  checkRateLimit,
  claimIdempotencyKey,
  escapeHtml,
  getClientIp,
  isValidEmail,
  sanitizeInput,
} from './_lib/security';

const OFFICIAL_EMAIL = process.env.GMAIL_USER || 'epeexofficial@gmail.com';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  applyApiSecurityHeaders(res);

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = getClientIp(req);
  const ipRate = checkRateLimit(`new_user_ip:${ip}`, 10, 60_000);
  if (!ipRate.allowed) {
    res.setHeader('Retry-After', String(ipRate.retryAfterSec));
    return res.status(429).json({ error: 'Too many requests.' });
  }

  const body =
    typeof req.body === 'string'
      ? (JSON.parse(req.body || '{}') as Record<string, unknown>)
      : ((req.body ?? {}) as Record<string, unknown>);

  const { uid, displayName, email, method, createdAt } = body as {
    uid?: string;
    displayName?: string;
    email?: string;
    method?: string;
    createdAt?: string;
  };

  const safeEmail = sanitizeInput(email, 160);
  if (!isValidEmail(safeEmail)) {
    return res.status(400).json({ error: 'Valid email is required.' });
  }

  const safeUid = sanitizeInput(uid, 80) || safeEmail.toLowerCase();
  if (!claimIdempotencyKey(`new_user:${safeUid}`, 60 * 60_000)) {
    return res.status(200).json({ ok: true, deduplicated: true, emailSent: true });
  }

  const safeName = sanitizeInput(displayName, 80) || 'Founder';
  const safeMethod = sanitizeInput(method, 40) || 'Email Signup';
  const parsedDate = createdAt ? new Date(createdAt) : new Date();
  const timestamp = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

  const istDateTime = timestamp.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const shortText = [
    `New User Signed Up on EPEEX!`,
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Method: ${safeMethod}`,
    `Date & Time: ${istDateTime}`,
  ].join('\n');

  let emailSent = false;
  let emailError: string | undefined;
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
        from: `"EPEEX New User" <${OFFICIAL_EMAIL}>`,
        to: OFFICIAL_EMAIL,
        replyTo: safeEmail,
        subject: `New EPEEX User: ${safeName} (${safeEmail})`,
        text: shortText,
        html: `
          <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;background:#FFFFFF;">
            <div style="background:#0F1E3E;padding:18px 22px;color:#FFFFFF;">
              <div style="font-size:16px;font-weight:800;color:#FF5A5F;">EPEEX · New User</div>
              <div style="font-size:12px;color:#CBD5E1;margin-top:2px;">A new founder just created an account</div>
            </div>
            <div style="padding:20px 22px;color:#111827;font-size:14px;line-height:1.6;">
              <table style="width:100%;border-collapse:collapse;font-size:13px;">
                <tr><td style="padding:6px 0;color:#64748B;">Name</td><td style="padding:6px 0;font-weight:700;text-align:right;">${escapeHtml(safeName)}</td></tr>
                <tr><td style="padding:6px 0;color:#64748B;">Email</td><td style="padding:6px 0;font-weight:600;text-align:right;">${escapeHtml(safeEmail)}</td></tr>
                <tr><td style="padding:6px 0;color:#64748B;">Signup Method</td><td style="padding:6px 0;font-weight:600;text-align:right;">${escapeHtml(safeMethod)}</td></tr>
                <tr><td style="padding:6px 0;color:#64748B;">Date &amp; Time</td><td style="padding:6px 0;font-weight:600;text-align:right;">${escapeHtml(istDateTime)}</td></tr>
              </table>
            </div>
          </div>
        `,
      });
      emailSent = true;
    } catch (err) {
      console.error('notify-new-user nodemailer error:', err);
      emailSent = false;
      emailError = err instanceof Error ? err.message : 'SMTP error';
    }
  } else {
    emailError = 'GMAIL_APP_PASSWORD not set';
  }

  return res.status(200).json({ ok: true, emailSent, ...(emailError ? { emailError } : {}) });
}
