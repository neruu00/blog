'use client';

import Image from 'next/image';
import { Session } from 'next-auth';
import { signOut } from 'next-auth/react';

import Tooltip from '@/components/ui/Tooltip';
import { NAV_ROW_CLASS, NAV_ROW_IDLE_CLASS } from '@/lib/constants/nav';
import { cn } from '@/lib/utils';

export default function ProfileButton({ session }: { session: Session }) {
  return (
    <Tooltip text="로그아웃" position="top" className="w-full">
      {/* Button이 아니라 NavLinks와 같은 사이드바 행 모양(NAV_ROW_CLASS)을 쓴다 */}
      <button
        type="button"
        className={cn(NAV_ROW_CLASS, NAV_ROW_IDLE_CLASS)}
        onClick={() => signOut()}
      >
        <div className="relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-divider bg-surface-alt">
          {session.user.image ? (
            <Image
              src={session.user.image}
              alt={session.user.name || '프로필'}
              fill
              className="object-cover"
            />
          ) : (
            <span className="text-xs font-bold text-fg-muted">
              {session.user.name?.[0]?.toUpperCase() || 'U'}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-sm font-medium text-fg">{session.user.name}</p>
          <p className="truncate text-xs text-fg-muted">{session.user.email}</p>
        </div>
      </button>
    </Tooltip>
  );
}
