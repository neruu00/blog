/**
 * @file SkeletonDemo.tsx
 * @description 글 목록 한 줄의 자리를 미리 그린 예.
 */

import Skeleton from '@/components/ui/Skeleton';

export default function SkeletonDemo() {
  return (
    <div className="w-full max-w-md space-y-3">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-32 w-full rounded-surface" />
    </div>
  );
}
