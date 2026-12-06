/**
 * @file Label.tsx
 * @description 입력칸 이름. 보통은 Field가 대신 렌더링한다.
 */

import { cn } from '@/lib/utils';

import type { ComponentProps } from 'react';

const SIZE_CLASSES = {
  sm: 'text-xs text-fg-muted',
  md: 'text-sm font-medium text-fg',
} as const;

interface LabelProps extends ComponentProps<'label'> {
  size?: keyof typeof SIZE_CLASSES;
}

export default function Label({ size = 'md', className, ...rest }: LabelProps) {
  return <label {...rest} data-slot="label" className={cn(SIZE_CLASSES[size], className)} />;
}
