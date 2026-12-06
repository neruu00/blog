/**
 * @file Kbd.tsx
 * @description 단축키 표시. 검색 버튼의 ⌘K, 검색 창 아래 키 안내가 쓴다.
 */

import { cn } from '@/lib/utils';

import type { ComponentProps } from 'react';

export default function Kbd({ className, ...rest }: ComponentProps<'kbd'>) {
  return (
    <kbd
      {...rest}
      data-slot="kbd"
      className={cn(
        'rounded-tag bg-surface-alt px-1.5 py-0.5 font-sans text-xs text-fg-muted',
        className,
      )}
    />
  );
}
