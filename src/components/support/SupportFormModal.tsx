import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';

interface SupportFormModalProps {
  open: boolean;
  onClose: () => void;
  defaultSubject?: string;
}

export const SupportFormModal: React.FC<SupportFormModalProps> = ({
  open,
  onClose,
  defaultSubject = 'EPEEX Support Request',
}) => {
  const { firebaseUser, profile } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (open) {
      setName(profile?.displayName || firebaseUser?.displayName || '');
      setEmail(profile?.email || firebaseUser?.email || '');
      setSubject(defaultSubject);
      setStatus(null);
    }
  }, [open, profile?.displayName, profile?.email, firebaseUser?.displayName, firebaseUser?.email, defaultSubject]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (botcheck) return;

    setSubmitting(true);
    try {
      let sent = false;
      try {
        const res = await fetch('/api/support', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || 'EPEEX Support Request',
            message: message.trim(),
            botcheck,
          }),
        });
        const data = (await res.json()) as { ok?: boolean };
        sent = Boolean(res.ok && data.ok);
      } catch {
        sent = false;
      }

      if (!sent) {
        const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
        if (!web3Key) {
          throw new Error('Unable to send message right now. Please email epeexofficial@gmail.com directly.');
        }
        const w3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key,
            from_name: 'EPEEX Support',
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || 'EPEEX Support Request',
            message: message.trim(),
          }),
        });
        const w3Data = (await w3Res.json()) as { success?: boolean; message?: string };
        if (!w3Res.ok || !w3Data.success) {
          throw new Error(w3Data.message || 'Unable to send message right now.');
        }
      }

      setMessage('');
      setStatus({
        type: 'success',
        text: 'Message sent! Our team at epeexofficial@gmail.com will reply soon.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to send message. Please email epeexofficial@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4"
      onClick={() => {
        if (!submitting) onClose();
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Mail className="h-4.5 w-4.5 text-[#FF5A5F]" />
            <h2
              id="support-modal-title"
              className="font-display text-base font-extrabold text-[#111827]"
            >
              Contact EPEEX Support
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {status && (
          <div
            className={`rounded-xl border p-3 text-xs font-medium flex items-start gap-2 ${
              status.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-rose-200 bg-rose-50 text-rose-800'
            }`}
          >
            {status.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />}
            <span>{status.text}</span>
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
          {/* Honeypot anti-spam */}
          <input
            type="checkbox"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Founder Name"
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2 text-sm focus:border-[#FF5A5F] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2 text-sm focus:border-[#FF5A5F] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="How can we help?"
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2 text-sm focus:border-[#FF5A5F] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question, payment issue, or feedback..."
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2 text-sm focus:border-[#FF5A5F] focus:outline-none resize-none"
            />
          </div>

          <Button type="submit" size="md" className="w-full" disabled={submitting}>
            <Send className="h-3.5 w-3.5" />
            {submitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>

        <p className="text-center text-[11px] text-slate-400">
          Direct email:{' '}
          <a
            href="mailto:epeexofficial@gmail.com"
            className="font-semibold text-[#FF5A5F] hover:underline"
          >
            epeexofficial@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
};
