/**
 * @file Button.tsx
 * @description 전역 공용 버튼. variant/size로 스타일을 통일한다.
 *              href를 주면 next/link로, 없으면 <button>으로 렌더링한다.
 *              토글(에디터 툴바 등)은 aria-pressed를 주면 ghost가 활성 스타일을 입는다.
 *              누르는 동안 살짝 작아져 눌림을 알린다. shimmer를 켜면 호버하는 동안 겹친 그라데이션이 흐른다.
 */

import Link from 'next/link';

import { cn } from '@/lib/utils';

import type { ButtonHTMLAttributes, ComponentPropsWithoutRef } from 'react';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'destructive';
type ButtonSize = 'sm' | 'md' | 'icon';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover disabled:bg-surface-disabled',
  outline: 'border border-border bg-surface text-fg hover:bg-surface-alt disabled:opacity-50',
  ghost:
    'text-fg-muted hover:bg-surface-muted hover:text-fg aria-pressed:bg-selected aria-pressed:text-selected-text disabled:opacity-50',
  destructive: 'bg-red-500 text-white hover:bg-red-600 disabled:opacity-50',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-10 px-4 text-sm',
  icon: 'h-9 w-9',
};

function buttonClass(
  variant: ButtonVariant,
  size: ButtonSize,
  shimmer: boolean,
  className?: string,
) {
  return cn(
    'inline-flex items-center justify-center gap-1.5 rounded-control font-medium transition-[color,background-color,border-color,scale] active:not-disabled:scale-97 motion-reduce:active:scale-100',
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    shimmer && 'btn-shimmer',
    className,
  );
}

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 호버하는 동안 그라데이션 세 겹과 광택이 흐른다(globals.css의 btn-shimmer) */
  shimmer?: boolean;
}

type ButtonProps =
  | (BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never })
  | (BaseProps & ComponentPropsWithoutRef<typeof Link> & { href: string });

export default function Button(props: ButtonProps) {
  // 구조분해 전에 좁혀야 href 유무로 타입이 갈린다
  if (props.href !== undefined) {
    const { variant = 'primary', size = 'md', shimmer = false, className, ...rest } = props;
    return (
      <Link
        {...rest}
        data-variant={variant}
        className={buttonClass(variant, size, shimmer, className)}
      />
    );
  }

  const {
    variant = 'primary',
    size = 'md',
    shimmer = false,
    className,
    type = 'button',
    ...rest
  } = props;
  return (
    <button
      {...rest}
      type={type}
      data-variant={variant}
      className={buttonClass(variant, size, shimmer, className)}
    />
  );
}
