'use client';

/**
 * @file error.tsx
 * @description (blog) 라우트 그룹 에러 바운더리.
 *              Supabase 조회 실패 등 렌더 중 예외를 잡아 재시도 UI를 제공한다.
 */

import { AlertTriangle, RotateCw } from 'lucide-react';
import { useEffect } from 'react';

import Button from '@/components/ui/Button';

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[blog] 렌더 중 오류:', error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center py-section text-center">
      <div className="mb-group flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft">
        <AlertTriangle className="h-7 w-7 text-accent-text" />
      </div>

      <h1 className="mb-tight text-xl font-bold text-fg">문제가 발생했습니다</h1>
      <p className="mb-block text-sm leading-relaxed text-fg-muted">
        데이터를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.
        {error.digest && (
          <>
            <br />
            <span className="text-xs text-fg-muted">오류 코드: {error.digest}</span>
          </>
        )}
      </p>

      <div className="flex gap-3">
        <Button onClick={reset}>
          <RotateCw className="h-4 w-4" />
          다시 시도
        </Button>
        <Button href="/" variant="outline">
          홈으로
        </Button>
      </div>
    </div>
  );
}
