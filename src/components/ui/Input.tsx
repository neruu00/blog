/**
 * @file Input.tsx
 * @description 한 줄 입력칸의 단일 출처. default는 테두리가 있는 입력칸, bare는 테두리 없이 글꼴을 물려받는 입력칸이다.
 *              Field 안에 두면 라벨·도움말과 id·aria-describedby가 자동으로 연결된다.
 */

'use client';

import { cn } from '@/lib/utils';

import { useFieldContext } from './Field';

import type { ComponentProps, KeyboardEvent } from 'react';

type InputVariant = 'default' | 'bare';
type InputSize = 'sm' | 'md';

const VARIANT_CLASSES: Record<InputVariant, string> = {
  default:
    'w-full rounded-control border border-border bg-surface text-fg transition-colors outline-none focus:border-ring focus:ring-1 focus:ring-ring',
  bare: 'bg-transparent outline-none',
};

const SIZE_CLASSES: Record<InputSize, string> = {
  sm: 'h-8 px-2 text-sm',
  md: 'h-10 px-3 text-sm',
};

interface InputProps extends Omit<ComponentProps<'input'>, 'size'> {
  variant?: InputVariant;
  /** default에만 적용한다. bare는 크기를 className으로 정한다 */
  inputSize?: InputSize;
  /**
   * Enter를 누르면 호출한다. 기본 동작(폼 제출)은 막는다.
   * 한글 조합 중의 Enter는 무시한다 — 조합을 끝내는 Enter와 실제 Enter가 두 번 들어오기 때문이다.
   */
  onEnter?: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export default function Input({
  variant = 'default',
  inputSize = 'md',
  onEnter,
  onKeyDown,
  className,
  id,
  'aria-describedby': describedBy,
  ...rest
}: InputProps) {
  const field = useFieldContext();

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (!onEnter || event.defaultPrevented) return;
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    onEnter(event);
  };

  return (
    <input
      {...rest}
      id={id ?? field?.id}
      aria-describedby={[describedBy, field?.describedBy].filter(Boolean).join(' ') || undefined}
      data-slot="input"
      onKeyDown={handleKeyDown}
      className={cn(
        'min-w-0 placeholder:text-fg-subtle disabled:opacity-50',
        VARIANT_CLASSES[variant],
        variant === 'default' && SIZE_CLASSES[inputSize],
        className,
      )}
    />
  );
}
