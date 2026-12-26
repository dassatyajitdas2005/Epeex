import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';
import {
  applyApiSecurityHeaders,
  assertAllowedOrigin,
  checkRateLimit,
  escapeHtml,
  getClientIp,
  isValidEmail,
  requireJsonContentType,
  sanitizeInput,
  sanitizeMultiline,
} from './_lib/security';

const OFFICIAL_EMAIL = process.env.GMAIL_USER || 'epeexofficial@gmail.com';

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
  const ipRate = checkRateLimit(`support_ip:${ip}`, 5, 60_000);
  if (!ipRate.allowed) {
    res.setHeader('Retry-After', String(ipRate.retryAfterSec));
    return res.status(429).json({ error: 'Too many support messages. Please wait a minute.' });
  }

  const { name, email, subject, message, botcheck } = (req.body ?? {}) as {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
    botcheck?: boolean;
  };

  if (botcheck) {
    return res.status(200).json({ ok: true });
  }

  const safeName = sanitizeInput(name, 80);
  const safeEmail = sanitizeInput(email, 160);
  const safeSubject = sanitizeInput(subject, 120) || 'EPEEX Support Request';
  const safeMessage = sanitizeMultiline(message, 2000);

  if (!safeName || !isValidEmail(safeEmail) || !safeMessage) {
    return res.status(400).json({ error: 'Name, valid email, and message are required.' });
  }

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
        from: `"EPEEX Support" <${OFFICIAL_EMAIL}>`,
        to: OFFICIAL_EMAIL,
        replyTo: safeEmail,
        subject: `[Support] ${safeSubject} — ${safeName}`,
        text: `Name: ${safeName}\nEmail: ${safeEmail}\nSubject: ${safeSubject}\n\nMessage:\n${safeMessage}`,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #E5E7EB;border-radius:14px;overflow:hidden;background:#FFFFFF;">
            <div style="background:#0F1E3E;padding:16px 20px;color:#FFFFFF;">
              <div style="font-size:15px;font-weight:800;color:#FF5A5F;">EPEEX · Support Message</div>
            </div>
            <div style="padding:18px 20px;color:#111827;font-size:13px;line-height:1.6;">
              <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
              <p style="margin:0 0 6px;"><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
              <p style="margin:0 0 12px;"><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
              <div style="background:#FAF8F5;border:1px solid #E5E7EB;border-radius:10px;padding:12px;white-space:pre-wrap;">${escapeHtml(safeMessage)}</div>
            </div>
          </div>
        `,
      });
      return res.status(200).json({ ok: true });
    } catch {
      // fall through to Web3Forms server-side fallback if configured
    }
  }

  const web3Key = process.env.WEB3FORMS_ACCESS_KEY || process.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (web3Key) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          from_name: 'EPEEX Support',
          name: safeName,
          email: safeEmail,
          subject: safeSubject,
          message: safeMessage,
        }),
      });
      const data = (await w3Res.json()) as { success?: boolean; message?: string };
      if (w3Res.ok && data.success) {
        return res.status(200).json({ ok: true });
      }
    } catch {
      // fall through
    }
  }

  return res.status(503).json({
    error: 'Support email service is not configured yet. Please email epeexofficial@gmail.com directly.',
  });
}
