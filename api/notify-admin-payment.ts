import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

const OFFICIAL_EMAIL = process.env.GMAIL_USER || 'epeexofficial@gmail.com';
const ADMIN_WHATSAPP_PHONE = '917872624993';

async function verifyUserIdToken(idToken: string): Promise<{ uid?: string; email?: string } | null> {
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
    users?: Array<{ localId?: string; email?: string }>;
  };
  const user = data.users?.[0];
  if (!user?.localId) return null;
  return { uid: user.localId, email: user.email };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

  const verifiedUser = await verifyUserIdToken(idToken);
  if (!verifiedUser) {
    return res.status(403).json({ error: 'Invalid user token' });
  }

  const { displayName, email, utr, amount, durationMonths, createdAt } = (req.body ?? {}) as {
    displayName?: string;
    email?: string;
    utr?: string;
    amount?: number;
    durationMonths?: number;
    createdAt?: string;
  };

  if (!utr || !utr.trim()) {
    return res.status(400).json({ error: 'Missing UTR' });
  }

  const safeName = (displayName || 'Founder').trim();
  const safeEmail = (email || verifiedUser.email || '').trim();
  const safeUtr = utr.trim();
  const safeAmount = amount || 89;
  const safeMonths = durationMonths || 4;
  const timestamp = createdAt ? new Date(createdAt) : new Date();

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
    `New EPEEX Pro Payment Alert!`,
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Amount: ₹${safeAmount} (${safeMonths} Months)`,
    `UTR: ${safeUtr}`,
    `Date & Time: ${istDateTime}`,
  ].join('\n');

  let emailSent = false;
  let whatsappSent = false;

  // 1. Send instant email to epeexofficial@gmail.com
  const appPassword = process.env.GMAIL_APP_PASSWORD;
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
        text: `${shortText}\n\nOpen Admin Panel to approve: https://epeex.vercel.app/pro`,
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
              <div style="margin-top:18px;text-align:center;">
                <a href="https://epeex.vercel.app/pro" style="display:inline-block;background:#FF5A5F;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:13px;padding:10px 20px;border-radius:999px;">
                  Open Admin Approvals
                </a>
              </div>
            </div>
          </div>
        `,
      });
      emailSent = true;
    } catch {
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
