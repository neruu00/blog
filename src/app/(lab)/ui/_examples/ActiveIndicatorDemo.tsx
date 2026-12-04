/**
 * @file ActiveIndicatorDemo.tsx
 * @description 세그먼트 버튼에 붙인 선택 표시. 누르면 표시가 새 항목으로 미끄러져 이동한다.
 */

'use client';

import { useState } from 'react';

import ActiveIndicator from '@/components/ui/ActiveIndicator';
import { useActiveIndicator } from '@/hooks/useActiveIndicator';

const ITEMS = ['전체', '게시글', '뉴스', '시리즈'];

export default function ActiveIndicatorDemo() {
  const [active, setActive] = useState(ITEMS[0]);
  const [groupRef, indicator] = useActiveIndicator<HTMLDivElement>();

  return (
    <div ref={groupRef} className="relative flex gap-1 rounded-full bg-surface-alt p-1">
      <ActiveIndicator rect={indicator} className="rounded-full bg-surface shadow-raised" />
      {/* 배경은 ActiveIndicator가 그리므로, Button의 hover 배경이 겹치지 않게 버튼을 직접 쓴다 */}
      {ITEMS.map((item) => (
        <button
          key={item}
          type="button"
          aria-current={active === item ? 'true' : undefined}
          onClick={() => setActive(item)}
          className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            active === item ? 'text-fg' : 'text-fg-muted hover:text-fg'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
