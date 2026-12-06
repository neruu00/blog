/**
 * @file InputEnter.tsx
 * @description onEnter는 한글 조합 중의 Enter를 무시한다. 한글을 입력하고 Enter를 눌러도 항목이 한 번만 추가된다.
 */

'use client';

import { useState } from 'react';

import Input from '@/components/ui/Input';
import TagBadge from '@/components/ui/TagBadge';

export default function InputEnter() {
  const [value, setValue] = useState('');
  const [items, setItems] = useState<string[]>([]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input
        aria-label="항목 추가"
        placeholder="한글로 입력하고 Enter"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onEnter={() => {
          if (!value.trim()) return;
          setItems((prev) => [...prev, value.trim()]);
          setValue('');
        }}
      />
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <TagBadge key={i} tag={item} hash={false} />
        ))}
      </div>
    </div>
  );
}
