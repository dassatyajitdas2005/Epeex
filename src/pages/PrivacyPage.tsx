import React from 'react';
import { ArrowLeft, FileText, Mail, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';

export const PrivacyPage: React.FC = () => {
  return (
    <AppShell title="Privacy Policy">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        <Link
          to="/terms"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A5F] hover:text-[#E0484D] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Terms &amp; Conditions
        </Link>

        <div className="rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-7 text-white shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F]">
                <Shield className="h-3.5 w-3.5" />
                Privacy &amp; Data Protection
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                PRIVACY POLICY
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Last Updated: <span className="font-semibold text-white">24 December 2026</span>
              </p>
            </div>

            <Link
              to="/terms"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors shrink-0"
            >
              <FileText className="h-3.5 w-3.5 text-[#FF5A5F]" />
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-[0_2px_10px_-2px_rgba(17,24,39,0.05)] space-y-4 text-sm text-slate-700 leading-relaxed">
          <p>
            EPEEX collects and processes only the information necessary to operate the learning
            platform, synchronize your progress, and support your account.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Account details: Name, email address, and profile photo (if provided).</li>
            <li>Learning activity: Completed modules/lessons, bookmarks, and terms acceptance records.</li>
            <li>
              Payment references: Transaction IDs and membership status when paid plans are used
              (EPEEX does not store card numbers, UPI PINs, or banking passwords).
            </li>
          </ul>
          <p>
            For privacy questions, data access, or deletion requests, contact{' '}
            <a
              href="mailto:epeexofficial@gmail.com"
              className="inline-flex items-center gap-1 font-semibold text-[#FF5A5F] hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              epeexofficial@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </AppShell>
  );
};
