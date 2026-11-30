/**
 * @file LinkPendingSpinner.tsx
 * @description 감싸는 `next/link`의 페이지 이동이 끝나기 전까지 스피너를 보여준다. 링크 안쪽에 넣어야 동작한다.
 */

'use client';

import { useLinkStatus } from 'next/link';

import Spinner from '@/components/ui/Spinner';
import { cn } from '@/lib/utils';

interface LinkPendingSpinnerProps {
  /**
   * true면 링크 내용을 같은 배경색으로 덮고 가운데에 스피너를 띄운다. 크기가 고정된 칸(페이지 번호, 필터 칩)에 쓴다.
   * 링크에 `relative`가 있어야 한다
   */
  overlay?: boolean;
  className?: string;
}

/**
 * 라우트 단위 `loading.tsx`를 두지 않아(첫 화면 LCP가 Suspense 전환을 기다리지 않게) 동적 페이지로 이동할 때는 서버 응답 전까지 화면이 그대로다.
 * 그동안 누른 링크에 대기 표시를 한다
 */
export default function LinkPendingSpinner({
  overlay = false,
  className,
}: LinkPendingSpinnerProps) {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  const spinner = (
    <Spinner size="sm" label="페이지 이동 중" className={overlay ? undefined : className} />
  );
  if (!overlay) return spinner;

  return (
    <span
      className={cn(
        'absolute inset-0 flex items-center justify-center rounded-[inherit] bg-inherit',
        className,
      )}
    >
      {spinner}
    </span>
  );
}
