import React, { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Crown,
  LogIn,
  LogOut,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import { useAuth } from '@/contexts/AuthContext';
import { useCurriculum } from '@/contexts/CurriculumContext';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    profile,
    subscription,
    effectiveRole,
    isConfigured,
    logout,
    updateUserProfile,
  } = useAuth();
  const { lessons, modules, bookmarks, overallProgress } = useCurriculum();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [photoURL, setPhotoURL] = useState(profile?.photoURL ?? '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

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
      setFeedback(err instanceof Error ? err.message : 'Unable to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell title="Profile">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        <ProfileCard
          profile={profile}
          effectiveRole={effectiveRole}
          onEditClick={
            profile
              ? () => {
                setDisplayName(profile.displayName);
                setPhotoURL(profile.photoURL ?? '');
                setEditing((prev) => !prev);
              }
              : undefined
          }
        />

        {feedback && (
          <Card className="p-3.5 border-purple-200 bg-purple-50 text-xs sm:text-sm text-purple-900">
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
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-purple-400 focus:outline-none"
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
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-purple-400 focus:outline-none"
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
            <BookOpen className="h-5 w-5 text-[#1D6CE0] mx-auto" />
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
                    <span className="text-xs font-semibold text-purple-700 shrink-0">Read</span>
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

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#F5F9FE] p-4 border border-[#DCE6F2]">
            <div className="flex items-center gap-3">
              <Crown className="h-5 w-5 text-[#1D6CE0] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#0F1E3E]">
                  {effectiveRole === 'pro' || effectiveRole === 'admin'
                    ? 'Epeex Pro Active'
                    : 'Free Learner Plan'}
                </p>
                <p className="text-xs text-slate-500">
                  {subscription?.status === 'active'
                    ? `Active subscription (${subscription.planId})`
                    : 'Includes Modules 01–02 & Course Overview. Upgrade anytime for ₹89/month.'}
                </p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/pro')}>
              {effectiveRole === 'pro' ? 'Manage Plan' : 'Upgrade to Pro'}
            </Button>
          </div>

          {!isConfigured && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <strong>Firebase Setup Pending:</strong> Progress and bookmarks are currently stored locally in your browser. Configure <code className="font-mono">.env.local</code> with Firebase credentials to enable cloud accounts and multi-device sync.
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {profile ? (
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
      </div>
    </AppShell>
  );
};
