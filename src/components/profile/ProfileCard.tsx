import React from 'react';
import { Crown, Mail, Pencil, ShieldCheck } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui/Primitives';
import type { UserProfile } from '@/types';

interface ProfileCardProps {
  profile: UserProfile | null;
  effectiveRole: 'visitor' | 'free' | 'pro' | 'admin';
  onEditClick?: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  profile,
  effectiveRole,
  onEditClick,
}) => {
  const displayName = profile?.displayName ?? 'Guest Learner';
  const email = profile?.email ?? 'Sign in to sync across devices';
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="h-14 w-14 shrink-0 rounded-2xl bg-[#FFF1F1] text-[#FF5A5F] font-display text-lg font-extrabold flex items-center justify-center overflow-hidden border border-[#FFD6D8]">
            {profile?.photoURL ? (
              <img src={profile.photoURL} alt={displayName} className="h-full w-full object-cover" />
            ) : (
              initials || 'EP'
            )}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-extrabold text-[#0F1E3E] truncate">
                {displayName}
              </h2>
              {effectiveRole === 'admin' && (
                <Badge variant="blue">
                  <ShieldCheck className="h-3 w-3" />
                  Admin
                </Badge>
              )}
              {effectiveRole === 'pro' && (
                <Badge variant="green">
                  <Crown className="h-3 w-3" />
                  Pro Member
                </Badge>
              )}
              {effectiveRole === 'free' && <Badge variant="neutral">Free Plan</Badge>}
              {effectiveRole === 'visitor' && <Badge variant="amber">Guest</Badge>}
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500 truncate">
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{email}</span>
            </p>
          </div>
        </div>

        {profile && onEditClick && (
          <Button type="button" variant="outline" size="sm" onClick={onEditClick}>
            <Pencil className="h-3.5 w-3.5" />
            Edit Profile
          </Button>
        )}
      </div>
    </Card>
  );
};
