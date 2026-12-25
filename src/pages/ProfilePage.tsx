import React, { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Crown,
  FileText,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Moon,
  Sun,
  UserPlus,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { SupportFormModal } from '@/components/support/SupportFormModal';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getFriendlyErrorMessage } from '@/lib/utils';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    firebaseUser,
    profile,
    subscription,
    effectiveRole,
    logout,
    updateUserProfile,
  } = useAuth();
  const { lessons, modules, bookmarks, overallProgress } = useCurriculum();
  const { isDark, canUseDarkMode, toggleTheme } = useTheme();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [photoURL, setPhotoURL] = useState(profile?.photoURL ?? '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);

  const bookmarkedLessons = bookmarks
    .map((bm) => lessons.find((l) => l.lessonId === bm.lessonId))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    setSaving(true);
    setFeedback(null);
    try {
      await updateUserProfile({ displayName, photoURL });
      setEditing(false);
      setFeedback('Profile updated.');
    } catch (err) {
      setFeedback(getFriendlyErrorMessage(err, 'Unable to update profile.'));
    } finally {
      setSaving(false);
    }
  };

  const effectiveProfile =
    profile ??
    (firebaseUser
      ? {
          uid: firebaseUser.uid,
          displayName:
            firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Founder',
          email: firebaseUser.email || '',
          ...(firebaseUser.photoURL ? { photoURL: firebaseUser.photoURL } : {}),
          role: 'free' as const,
          createdAt: '',
          updatedAt: '',
        }
      : null);

  return (
    <AppShell title="Profile">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        <ProfileCard
          profile={effectiveProfile}
          effectiveRole={effectiveRole === 'visitor' && firebaseUser ? 'free' : effectiveRole}
          onEditClick={
            effectiveProfile
              ? () => {
                setDisplayName(effectiveProfile.displayName);
                setPhotoURL(effectiveProfile.photoURL ?? '');
                setEditing((prev) => !prev);
              }
              : undefined
          }
        />

        {feedback && (
          <Card className="p-3.5 border-[#FFD6D8] bg-[#FFF1F1] text-xs sm:text-sm text-[#111827]">
            {feedback}
          </Card>
        )}

        {/* Edit Profile Form */}
        {editing && profile && (
          <Card className="p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-slate-900">Edit Profile</h3>
            <form onSubmit={(e) => void handleSaveProfile(e)} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#FF5A5F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Profile Photo URL (optional)
                </label>
                <input
                  type="url"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#FF5A5F] focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2.5">
                <Button type="submit" size="sm" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Learning Statistics */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <Card className="p-4 text-center">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 mx-auto" />
            <p className="mt-2 font-display text-xl font-extrabold text-[#0F1E3E]">
              {overallProgress.completedLessons}
            </p>
            <p className="text-xs text-slate-500">Topics Done</p>
          </Card>
          <Card className="p-4 text-center">
            <BookOpen className="h-5 w-5 text-[#FF5A5F] mx-auto" />
            <p className="mt-2 font-display text-xl font-extrabold text-[#0F1E3E]">
              {overallProgress.completedModules}
            </p>
            <p className="text-xs text-slate-500">Modules Done</p>
          </Card>
          <Card className="p-4 text-center">
            <Bookmark className="h-5 w-5 text-amber-500 mx-auto" />
            <p className="mt-2 font-display text-xl font-extrabold text-[#0F1E3E]">
              {bookmarkedLessons.length}
            </p>
            <p className="text-xs text-slate-500">Saved</p>
          </Card>
        </div>

        {/* Bookmarked Lessons */}
        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Bookmarked Lessons
            </h3>
            <Badge variant="neutral">{bookmarkedLessons.length}</Badge>
          </div>

          {bookmarkedLessons.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Tap the Save button inside any lesson to bookmark key frameworks for quick review.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-slate-100">
              {bookmarkedLessons.map((les) => {
                const mod = modules.find((m) => m.moduleId === les.moduleId);
                return (
                  <Link
                    key={les.lessonId}
                    to={`/learn/lesson/${les.lessonId}`}
                    className="flex items-center justify-between gap-3 py-3 hover:bg-slate-50 rounded-xl px-2 -mx-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{les.title}</p>
                      {mod && (
                        <p className="text-xs text-slate-500 truncate">
                          Module {String(mod.order).padStart(2, '0')} · {mod.title}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-[#FF5A5F] shrink-0">Read</span>
                  </Link>
                );
              })}
            </div>
          )}
        </Card>

        {/* Subscription & Account Settings */}
        <Card className="p-5 sm:p-6 space-y-4">
          <h3 className="font-display text-base font-bold text-slate-900">
            Account & Subscription
          </h3>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#FAF8F5] p-4 border border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <Crown className="h-5 w-5 text-[#FF5A5F] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#0F1E3E]">
                  {effectiveRole === 'pro' || effectiveRole === 'admin'
                    ? 'Epeex Pro Active'
                    : 'Free Plan (Modules 01–02)'}
                </p>
                <p className="text-xs text-slate-500">
                  {subscription?.status === 'active'
                    ? `Active subscription (${subscription.planId})`
                    : effectiveRole === 'pro' || effectiveRole === 'admin'
                      ? 'Full access to all 24 modules, Business Blueprint & Dark Mode.'
                      : 'Unlock Modules 03–24 & Business Blueprint for ₹89 / 4 months.'}
                </p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/pro')}>
              {effectiveRole === 'pro' ? 'Manage Plan' : 'Epeex Pro'}
            </Button>
          </div>

          {/* Dark Mode (Pro Only) */}
          <div className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF8F5] p-4 border border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon className="h-5 w-5 text-[#FF5A5F] shrink-0" />
              ) : (
                <Sun className="h-5 w-5 text-[#FF5A5F] shrink-0" />
              )}
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-[#0F1E3E]">Dark Mode</p>
                  {!canUseDarkMode && (
                    <Badge variant="amber" className="py-0 px-2 text-[10px]">
                      <Lock className="h-2.5 w-2.5" />
                      Pro
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-slate-500">
                  {canUseDarkMode
                    ? isDark
                      ? 'Dark theme is active.'
                      : 'Switch between Light and Dark theme.'
                    : 'Upgrade to Epeex Pro to unlock Dark Mode.'}
                </p>
              </div>
            </div>

            {canUseDarkMode ? (
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label="Toggle Dark Mode"
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  isDark ? 'bg-[#FF5A5F]' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform ${
                    isDark ? 'translate-x-5.5' : 'translate-x-1'
                  }`}
                />
              </button>
            ) : (
              <Button variant="outline" size="sm" onClick={() => navigate('/pro')}>
                Unlock
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {firebaseUser || profile ? (
              <Button variant="outline" size="sm" onClick={() => void logout()}>
                <LogOut className="h-4 w-4" />
                Log out
              </Button>
            ) : (
              <Button size="sm" onClick={() => navigate('/auth?redirect=/profile')}>
                <LogIn className="h-4 w-4" />
                Sign In / Create Account
              </Button>
            )}
          </div>
        </Card>

        {/* Refer / Invite a Friend via WhatsApp (Premium Share Card) */}
        <Card className="relative overflow-hidden border border-[#FF5A5F]/35 bg-gradient-to-br from-[#0F1E3E] via-[#192848] to-[#132A2E] p-5 sm:p-6 text-white shadow-lg space-y-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#FF5A5F]/20 blur-2xl"
          />

          <div className="relative flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-white">
                India Needs More Business Builders
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                India&apos;s future depends on creators, problem-solvers, and entrepreneurs. Invite a friend who dreams of building a real business.
              </p>
            </div>

            <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 border border-white/15 text-[#FF5A5F]">
              <UserPlus className="h-5 w-5" />
            </div>
          </div>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `India needs builders and business creators! 🚀\n\nI'm learning practical entrepreneurship, business models, and Indian business compliance on EPEEX — 24 structured modules & Business Blueprint starting at just ₹89.\n\nStart your business journey on EPEEX: ${typeof window !== 'undefined' ? window.location.origin : 'https://epeex.in'}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FF5A5F] to-[#F43F5E] px-5 py-3.5 font-display text-sm sm:text-base font-bold text-white shadow-md hover:brightness-105 active:scale-[0.99] transition-all"
          >
            <svg
              className="h-6 w-6 shrink-0 drop-shadow-xs"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                fill="#FFFFFF"
                d="M16 3C8.82 3 3 8.82 3 16c0 2.48.7 4.88 2.02 6.96L3.3 28.7l5.9-1.66A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z"
              />
              <path
                fill="#25D366"
                d="M16 5.2c-5.96 0-10.8 4.84-10.8 10.8 0 2.18.65 4.28 1.88 6.08l-.96 3.5 3.6-.98A10.74 10.74 0 0 0 16 26.8c5.96 0 10.8-4.84 10.8-10.8S21.96 5.2 16 5.2Z"
              />
              <path
                fill="#FFFFFF"
                d="M21.48 18.64c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
              />
            </svg>
            <span>Invite a friend</span>
          </a>
        </Card>

        {/* Help & Support */}
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F1] border border-[#FFD6D8] text-[#FF5A5F]">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#111827]">
                  Support &amp; Help
                </h3>
                <p className="text-xs text-slate-500">
                  Have a question or feedback? Reach out to us anytime.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSupportOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF5A5F] px-4 py-2 text-xs font-bold text-white hover:bg-[#E0484D] transition-colors cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
              <a
                href="mailto:epeexofficial@gmail.com"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FFD6D8] bg-[#FFF1F1] px-4 py-2 text-xs font-bold text-[#FF5A5F] hover:bg-[#FFE4E5] transition-colors"
              >
                <span>epeexofficial@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <Link
              to="/terms"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#FF5A5F] transition-colors"
            >
              <FileText className="h-4 w-4 text-[#FF5A5F]" />
              <span>Terms &amp; Conditions</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            <Link
              to="/privacy"
              className="text-xs font-semibold text-slate-500 hover:text-[#FF5A5F] transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </Card>
      </div>

      <SupportFormModal open={supportOpen} onClose={() => setSupportOpen(false)} />
    </AppShell>
  );
};
