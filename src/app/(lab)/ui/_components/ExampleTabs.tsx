/**
 * @file ExampleTabs.tsx
 * @description 예시 한 개의 미리 보기 / 코드 탭. 코드는 서버에서 강조한 결과를 받아 탭만 전환한다.
 */

'use client';

import { useId, useState } from 'react';

import { cn } from '@/lib/utils';

interface ExampleTabsProps {
  preview: React.ReactNode;
  code: React.ReactNode;
}

const TABS = [
  { id: 'preview', label: '미리 보기' },
  { id: 'code', label: '코드' },
] as const;

export default function ExampleTabs({ preview, code }: ExampleTabsProps) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('preview');
  const baseId = useId();

  return (
    <div>
      <div
        role="tablist"
        className="mb-tight inline-flex gap-1 rounded-control bg-surface-muted p-1"
      >
        {TABS.map((item) => (
          // 탭은 role="tab" 접근성 계약이 Button의 토글(aria-pressed)과 달라 버튼을 직접 쓴다
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${baseId}-${item.id}-tab`}
            aria-selected={tab === item.id}
            aria-controls={`${baseId}-${item.id}`}
            onClick={() => setTab(item.id)}
            className={cn(
              'rounded-tag px-3 py-1 text-sm font-medium transition-colors',
              tab === item.id ? 'bg-surface text-fg shadow-raised' : 'text-fg-muted hover:text-fg',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-preview`}
        aria-labelledby={`${baseId}-preview-tab`}
        hidden={tab !== 'preview'}
        className="flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-surface border border-border p-panel"
      >
        {preview}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-code`}
        aria-labelledby={`${baseId}-code-tab`}
        hidden={tab !== 'code'}
      >
        {code}
      </div>
    </div>
  );
}
