/**
 * @file useActiveIndicator.ts
 * @description 컨테이너 안에서 aria-current가 붙은 항목의 위치와 크기를 재는 훅.
 *              `ActiveIndicator`가 이 값으로 선택 표시를 해당 항목 뒤로 옮긴다.
 */

import { useLayoutEffect, useRef, useState } from 'react';

/** 컨테이너의 내용 좌상단 기준 위치(px). 가로 스크롤 중이어도 내용과 함께 움직이도록 scrollLeft를 더한다 */
export interface IndicatorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const ACTIVE_SELECTOR = '[aria-current]:not([aria-current="false"])';

function sameRect(a: IndicatorRect | null, b: IndicatorRect | null) {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

/**
 * 렌더링할 때마다 다시 잰다. 선택 항목은 경로·검색 파라미터·스크롤 위치 등 여러 이유로 바뀌므로
 * 의존성을 나열하는 대신 매번 재고, 값이 같으면 상태를 바꾸지 않아 렌더링이 반복되지 않는다.
 * 컨테이너 크기가 바뀌면(창 크기 변경, 접이식 패널 열림) ResizeObserver로 다시 잰다.
 *
 * @returns `[ref, rect]` — ref를 position: relative 컨테이너에 건다. 선택 항목이 없으면 rect는 null
 */
export function useActiveIndicator<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [rect, setRect] = useState<IndicatorRect | null>(null);

  useLayoutEffect(() => {
    const container = ref.current;
    if (!container) return;

    const measure = () => {
      const active = container.querySelector<HTMLElement>(ACTIVE_SELECTOR);
      let next: IndicatorRect | null = null;
      if (active) {
        const box = container.getBoundingClientRect();
        const item = active.getBoundingClientRect();
        next = {
          x: item.left - box.left + container.scrollLeft,
          y: item.top - box.top + container.scrollTop,
          width: item.width,
          height: item.height,
        };
      }
      setRect((prev) => (sameRect(prev, next) ? prev : next));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  });

  return [ref, rect] as const;
}
