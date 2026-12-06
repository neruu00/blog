/**
 * @file SeparatorDemo.tsx
 * @description 가로선(목록·메뉴 사이)과 세로선(툴바 버튼 묶음 사이).
 */

import { Bold, Heading1, Heading2, Italic } from 'lucide-react';

import Button from '@/components/ui/Button';
import Separator from '@/components/ui/Separator';

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="text-sm text-fg">
        <p>위 내용</p>
        <Separator className="my-3" />
        <p>아래 내용</p>
      </div>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="제목 1">
          <Heading1 className="size-5" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="제목 2">
          <Heading2 className="size-5" />
        </Button>
        <Separator orientation="vertical" className="mx-1 h-6 self-center" />
        <Button variant="ghost" size="icon" aria-label="굵게">
          <Bold className="size-5" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="기울임">
          <Italic className="size-5" />
        </Button>
      </div>
    </div>
  );
}
