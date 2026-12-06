/**
 * @file Separator.tsx
 * @description 구분선. 가로선은 divider, 세로선은 버튼 사이에서 보이도록 한 단계 진한 border 색을 쓴다.
 */

import { cn } from '@/lib/utils';

interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical';
  /** 내용을 나누는 의미가 있으면 false로 둬 스크린 리더에 separator로 알린다 */
  decorative?: boolean;
  className?: string;
}

export default function Separator({
  orientation = 'horizontal',
  decorative = true,
  className,
}: SeparatorProps) {
  return (
    <div
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      data-slot="separator"
      className={cn(
        'shrink-0',
        orientation === 'horizontal' ? 'h-px bg-divider' : 'w-px self-stretch bg-border',
        className,
      )}
    />
  );
}
