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
  const ipRate = checkRateLimit(`confirm_ip:${ip}`, 20, 60_000);
  if (!ipRate.allowed) {
    res.setHeader('Retry-After', String(ipRate.retryAfterSec));
    return res.status(429).json({ error: 'Too many requests.' });
  }

  const authCheck = await verifyFirebaseCaller(req);
  if (!authCheck.ok) {
    return res.status(authCheck.status).json({ error: authCheck.error });
  }

  if (!authCheck.caller.isAdmin) {
    return res.status(403).json({ error: 'Forbidden: Admin access required' });
  }

  const appPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  if (!appPassword) {
    return res.status(503).json({
      error: 'GMAIL_APP_PASSWORD is not configured on the server.',
    });
  }

  const { toEmail, displayName, utr, activatedAt, validTill, isRenewal } = (req.body ?? {}) as {
    toEmail?: string;
    displayName?: string;
    utr?: string;
    activatedAt?: string;
    validTill?: string;
    isRenewal?: boolean;
  };

  const safeToEmail = sanitizeInput(toEmail, 160);
  if (!isValidEmail(safeToEmail)) {
    return res.status(400).json({ error: 'Valid recipient email is required.' });
  }

  const safeName = sanitizeInput(displayName, 80) || 'Founder';
  const safeUtr = sanitizeInput(utr, 40) || 'Verified';

  // Prevent duplicate confirmation emails for the same recipient + UTR
  if (!claimIdempotencyKey(`confirm:${safeToEmail.toLowerCase()}:${safeUtr.toLowerCase()}`, 15 * 60_000)) {
    return res.status(409).json({ error: 'Confirmation email for this UTR was already sent.' });
  }

  const formattedActivatedAt = formatIstDate(activatedAt || new Date().toISOString());
  const formattedValidTill = validTill ? formatIstDate(validTill) : '4 Months';
  const actionLabel = isRenewal ? 'Pro Renewal Confirmed' : 'Pro Access Activated';

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: SENDER_EMAIL,
        pass: appPassword,
      },
    });

    // 1. Send confirmation email to User
    await transporter.sendMail({
      from: `EPEEX <${SENDER_EMAIL}>`,
      to: safeToEmail,
      subject: isRenewal
        ? 'Your EPEEX Pro Membership Has Been Renewed (4 Months)'
        : 'Thank you for purchasing the EPEEX Entrepreneurship Course (4 Months Pro)',
      text: [
        `Hi ${safeName},`,
        '',
        isRenewal
          ? 'Your EPEEX Pro membership has been renewed successfully!'
          : 'Thank you for purchasing the EPEEX Entrepreneurship Course!',
        `Payment Verified: ₹89 (UTR: ${safeUtr})`,
        '',
        `Name: ${safeName}`,
        `Email: ${safeToEmail}`,
        `Pro Activate Date: ${formattedActivatedAt}`,
        `Pro End Date: ${formattedValidTill}`,
        '',
        'Unlocked for you:',
        '- All 24 Entrepreneurship Modules',
        '- Business Blueprint & Business Dictionary',
        '- Dark Mode & Cloud Progress Sync',
        '',
        'Start learning now: https://epeex.vercel.app/learn',
        '',
        'If you need any help, reply to epeexofficial@gmail.com.',
        '',
        'Best regards,',
        'Team EPEEX',
      ].join('\n'),
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#FAF8F5;color:#111827;">
          <div style="background:#1E293B;color:#FFFFFF;padding:20px 24px;border-radius:16px 16px 0 0;">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#FF5A5F;text-transform:uppercase;">${escapeHtml(actionLabel)}</p>
            <h1 style="margin:6px 0 0;font-size:20px;font-weight:800;">${isRenewal ? 'Your EPEEX Pro Is Renewed!' : 'Thank You for Your Purchase!'}</h1>
          </div>
          <div style="background:#FFFFFF;padding:24px;border:1px solid #E5E7EB;border-top:none;border-radius:0 0 16px 16px;">
            <p style="margin:0 0 12px;font-size:14px;">Hi <strong>${escapeHtml(safeName)}</strong>,</p>
            <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">
              ${isRenewal ? 'Your <strong>EPEEX Pro</strong> renewal payment' : 'Your <strong>EPEEX Entrepreneurship Course</strong> payment'} of <strong>₹89</strong> (UTR: <code>${escapeHtml(safeUtr)}</code>) has been verified successfully.
            </p>
            <div style="background:#FAF8F5;border:1px solid #E5E7EB;border-radius:12px;padding:14px;margin:16px 0;font-size:13px;">
              <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
              <p style="margin:0 0 6px;"><strong>Email:</strong> ${escapeHtml(safeToEmail)}</p>
              <p style="margin:0 0 6px;"><strong>Plan:</strong> EPEEX Pro (4 Months)</p>
              <p style="margin:0 0 6px;"><strong>Pro Activate Date:</strong> ${escapeHtml(formattedActivatedAt)}</p>
              <p style="margin:0;"><strong>Pro End Date:</strong> ${escapeHtml(formattedValidTill)}</p>
            </div>
            <p style="margin:0 0 16px;font-size:13px;color:#475569;">
              All 24 Entrepreneurship Modules, EPEEX Business Dictionary, Business Blueprint, and Dark Mode are active on your account.
            </p>
            <a href="https://epeex.vercel.app/learn" style="display:inline-block;background:#FF5A5F;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:13px;padding:10px 20px;border-radius:9999px;">
              Start Learning →
            </a>
            <p style="margin:20px 0 0;font-size:12px;color:#64748B;">
              Need help? Contact <a href="mailto:epeexofficial@gmail.com" style="color:#FF5A5F;">epeexofficial@gmail.com</a>
            </p>
          </div>
        </div>
      `,
    });

    // 2. Send activation / renewal record email to Admin (epeexofficial@gmail.com)
    await transporter.sendMail({
      from: `"EPEEX Pro System" <${SENDER_EMAIL}>`,
      to: SENDER_EMAIL,
      subject: `${actionLabel}: ${safeName} (${safeToEmail}) · Ends ${formattedValidTill}`,
      text: [
        `${actionLabel}`,
        `Name: ${safeName}`,
        `Email: ${safeToEmail}`,
        `UTR: ${safeUtr}`,
        `Pro Activate Date: ${formattedActivatedAt}`,
        `Pro End Date: ${formattedValidTill}`,
      ].join('\n'),
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;background:#FFFFFF;">
          <div style="background:#0F1E3E;padding:16px 20px;color:#FFFFFF;">
            <div style="font-size:15px;font-weight:800;color:#10B981;">EPEEX · ${escapeHtml(actionLabel)}</div>
            <div style="font-size:12px;color:#CBD5E1;margin-top:2px;">Pro subscription record</div>
          </div>
          <div style="padding:18px 20px;color:#111827;font-size:13px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:6px 0;color:#64748B;">Name</td><td style="padding:6px 0;font-weight:700;text-align:right;">${escapeHtml(safeName)}</td></tr>
              <tr><td style="padding:6px 0;color:#64748B;">Email</td><td style="padding:6px 0;font-weight:600;text-align:right;">${escapeHtml(safeToEmail)}</td></tr>
              <tr><td style="padding:6px 0;color:#64748B;">UTR / Ref</td><td style="padding:6px 0;font-family:monospace;font-weight:700;text-align:right;">${escapeHtml(safeUtr)}</td></tr>
              <tr><td style="padding:6px 0;color:#64748B;">Pro Activate Date</td><td style="padding:6px 0;font-weight:700;text-align:right;">${escapeHtml(formattedActivatedAt)}</td></tr>
              <tr><td style="padding:6px 0;color:#64748B;">Pro End Date</td><td style="padding:6px 0;font-weight:800;color:#059669;text-align:right;">${escapeHtml(formattedValidTill)}</td></tr>
            </table>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to send confirmation email.',
    });
  }
}
