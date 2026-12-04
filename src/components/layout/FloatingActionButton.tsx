'use client';

import { PenSquare } from 'lucide-react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';

import Tooltip from '@/components/ui/Tooltip';

/** 모바일 드로어(z-40 오버레이, z-50 패널)에 가려지도록 z-30에 둔다. */
export default function FloatingActionButton() {
  const { data: session, status } = useSession();

  if (status === 'loading') return null;

  // 관리자에게만 글쓰기 버튼을 보여준다
  if (!session?.user?.isAdmin) return null;

  return (
    <div className="fixed right-float bottom-float z-30">
      <Tooltip text="글쓰기" position="left">
        <Link
          href="/write"
          className="group flex size-fab items-center justify-center rounded-full bg-accent text-white shadow-float transition-all duration-slow hover:-translate-y-1 hover:bg-accent-hover hover:shadow-overlay"
          aria-label="글쓰기"
        >
          <PenSquare className="h-6 w-6 transition-transform group-hover:scale-110" />
        </Link>
      </Tooltip>
    </div>
  );
}
