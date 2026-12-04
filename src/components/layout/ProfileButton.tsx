'use client';

import Image from 'next/image';
import { Session } from 'next-auth';
import { signOut } from 'next-auth/react';

import Tooltip from '@/components/ui/Tooltip';

export default function ProfileButton({ session }: { session: Session }) {
  return (
    <Tooltip text="로그아웃" position="top" className="w-full">
      {/* Button 대신 NavLinks와 같은 사이드바 행 형태를 쓴다. Button으로 감싸면 덮어써야 할 스타일이 더 많아진다 */}
      <button
        className="flex w-full items-center gap-3 rounded-control px-4 py-3 text-left text-sm font-medium text-fg-muted transition-colors hover:bg-surface-alt hover:text-fg"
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
