/**
 * @file RowList.tsx
 * @description 구분선으로 나뉜 플랫 목록 컨테이너. 항목은 RowLink로 만든다.
 */

import { cn } from '@/lib/utils';

interface RowListProps {
  className?: string;
  children: React.ReactNode;
}

export default function RowList({ className, children }: RowListProps) {
  return <div className={cn('flex flex-col divide-y divide-divider', className)}>{children}</div>;
}
