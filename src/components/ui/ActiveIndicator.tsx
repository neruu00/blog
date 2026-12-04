/**
 * @file ActiveIndicator.tsx
 * @description 선택된 항목 뒤에 깔리는 표시. 선택이 바뀌면 새 항목 위치로 미끄러져 이동한다.
 *              위치는 `useActiveIndicator`가 잰 값을 받는다. 내비·필터 칩·목차가 쓴다.
 */

'use client';

import { useEffect, useState } from 'react';

import type { IndicatorRect } from '@/hooks/useActiveIndicator';
import { cn } from '@/lib/utils';

interface ActiveIndicatorProps {
  rect: IndicatorRect | null;
  /** y: 세로 위치와 높이만 따른다(목차의 왼쪽 막대처럼 x·너비를 className으로 고정할 때) */
  axis?: 'both' | 'y';
  /** 모양과 색. 예: 'rounded-full bg-selected' */
  className?: string;
}

/**
 * 항목들보다 먼저 렌더링하고, 항목에는 relative를 붙여야 표시가 글자 뒤로 깔린다.
 * 처음 위치를 잡을 때는 전환 없이 바로 놓고, 그 뒤 선택이 바뀔 때부터 움직인다.
 * 그러지 않으면 첫 화면에서 왼쪽 위(0, 0)부터 미끄러져 들어온다.
 */
export default function ActiveIndicator({ rect, axis = 'both', className }: ActiveIndicatorProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!rect || ready) return;
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [rect, ready]);

  if (!rect) return null;

  const style =
    axis === 'y'
      ? { translate: `0 ${rect.y}px`, height: rect.height }
      : { translate: `${rect.x}px ${rect.y}px`, width: rect.width, height: rect.height };

  return (
    <span
      aria-hidden="true"
      style={style}
      className={cn(
        'pointer-events-none absolute top-0 left-0',
        ready &&
          'transition-[translate,width,height] duration-slow ease-spring motion-reduce:transition-none',
        className,
      )}
    />
  );
}
