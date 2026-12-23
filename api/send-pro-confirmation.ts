import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

const ADMIN_EMAIL = 'dassatyajitdas2005@gmail.com';
const SENDER_EMAIL = process.env.GMAIL_USER || 'epeexofficial@gmail.com';

async function verifyAdminIdToken(idToken: string): Promise<string | null> {
  const apiKey = process.env.VITE_FIREBASE_API_KEY;
  if (!apiKey) return null;

  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    }
  );
  if (!res.ok) return null;

  const data = (await res.json()) as {
    users?: Array<{ email?: string; emailVerified?: boolean }>;
  };
  const user = data.users?.[0];
  if (!user?.email) return null;
  if (user.email.toLowerCase() !== ADMIN_EMAIL) return null;
  return user.email;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization || '';
  const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!idToken) {
    return res.status(401).json({ error: 'Missing Authorization token' });
  }

  const adminEmail = await verifyAdminIdToken(idToken);
  if (!adminEmail) {
    return res.status(403).json({ error: 'Forbidden: Admin access required' });
  }

  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!appPassword) {
    return res.status(503).json({
      error: 'GMAIL_APP_PASSWORD is not configured on the server.',
    });
  }

  const { toEmail, displayName, utr, validTill } = (req.body ?? {}) as {
    toEmail?: string;
    displayName?: string;
    utr?: string;
    validTill?: string;
  };

  if (!toEmail || !toEmail.includes('@')) {
    return res.status(400).json({ error: 'Valid recipient email is required.' });
  }

  const safeName = (displayName || 'Founder').replace(/[<>]/g, '');
  const safeUtr = (utr || 'Verified').replace(/[<>]/g, '');
  const formattedValidTill = validTill
    ? new Date(validTill).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '4 Months';

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: SENDER_EMAIL,
        pass: appPassword,
      },
    });

    await transporter.sendMail({
      from: `EPEEX <${SENDER_EMAIL}>`,
      to: toEmail,
      subject: 'Thank you for purchasing the EPEEX Entrepreneurship Course (4 Months Pro)',
      text: [
        `Hi ${safeName},`,
        '',
        'Thank you for purchasing the EPEEX Entrepreneurship Course!',
        `Your payment of ₹89 (UTR: ${safeUtr}) has been verified successfully.`,
        `Your 4-Month EPEEX Pro access is now active (Valid till: ${formattedValidTill}).`,
        '',
        'Unlocked for you:',
        '- All 24 Entrepreneurship Modules',
        '- Business Blueprint Capstone Project',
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
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#FF5A5F;text-transform:uppercase;">EPEEX Pro Activated</p>
            <h1 style="margin:6px 0 0;font-size:20px;font-weight:800;">Thank You for Your Purchase!</h1>
          </div>
          <div style="background:#FFFFFF;padding:24px;border:1px solid #E5E7EB;border-top:none;border-radius:0 0 16px 16px;">
            <p style="margin:0 0 12px;font-size:14px;">Hi <strong>${safeName}</strong>,</p>
            <p style="margin:0 0 14px;font-size:14px;line-height:1.6;">
              Thank you for purchasing the <strong>EPEEX Entrepreneurship Course</strong>! Your payment of <strong>₹89</strong> (UTR: <code>${safeUtr}</code>) has been verified successfully.
            </p>
            <div style="background:#FAF8F5;border:1px solid #E5E7EB;border-radius:12px;padding:14px;margin:16px 0;font-size:13px;">
              <p style="margin:0 0 6px;"><strong>Plan:</strong> EPEEX Pro (4 Months)</p>
              <p style="margin:0;"><strong>Valid Till:</strong> ${formattedValidTill}</p>
            </div>
            <p style="margin:0 0 16px;font-size:13px;color:#475569;">
              All 24 Entrepreneurship Modules, the Business Blueprint Project, and Dark Mode are now unlocked on your account.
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

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to send confirmation email.',
    });
  }
}
