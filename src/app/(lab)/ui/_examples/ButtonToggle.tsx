/**
 * @file ButtonToggle.tsx
 * @description aria-pressed를 준 ghost 버튼은 눌린 상태 스타일을 입는다. 에디터 툴바가 이 방식이다.
 */

'use client';

import { Bold, Italic, Underline } from 'lucide-react';
import { useState } from 'react';

import Button from '@/components/ui/Button';

const ITEMS = [
  { id: 'bold', label: '굵게', icon: Bold },
  { id: 'italic', label: '기울임', icon: Italic },
  { id: 'underline', label: '밑줄', icon: Underline },
];

export default function ButtonToggle() {
  const [pressed, setPressed] = useState<Record<string, boolean>>({ bold: true });

  return (
    <div className="flex gap-1">
      {ITEMS.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          variant="ghost"
          size="icon"
          aria-label={label}
          aria-pressed={!!pressed[id]}
          onClick={() => setPressed((prev) => ({ ...prev, [id]: !prev[id] }))}
        >
          <Icon className="size-5" />
        </Button>
      ))}
    </div>
  );
}
