/**
 * @file KbdDemo.tsx
 * @description 버튼 안의 단축키와 키 안내 줄.
 */

import { Search } from 'lucide-react';

import Button from '@/components/ui/Button';
import Kbd from '@/components/ui/Kbd';

export default function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Button variant="outline" size="sm">
        <Search aria-hidden="true" className="size-4" />
        검색
        <Kbd className="ml-1">⌘K</Kbd>
      </Button>
      <div className="flex gap-4 text-xs text-fg-muted">
        <span>
          <Kbd>↑↓</Kbd> 이동
        </span>
        <span>
          <Kbd>Enter</Kbd> 열기
        </span>
        <span>
          <Kbd>Esc</Kbd> 닫기
        </span>
      </div>
    </div>
  );
}
