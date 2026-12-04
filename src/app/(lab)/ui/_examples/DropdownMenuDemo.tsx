/**
 * @file DropdownMenuDemo.tsx
 * @description 트리거는 render prop으로 받은 props를 Button에 그대로 펼친다.
 */

'use client';

import { Download, FileText, Share2 } from 'lucide-react';

import Button from '@/components/ui/Button';
import DropdownMenu from '@/components/ui/DropdownMenu';
import { useToastStore } from '@/stores/useToastStore';

export default function DropdownMenuDemo() {
  const addToast = useToastStore((state) => state.addToast);

  return (
    <DropdownMenu
      align="left"
      trigger={(props) => (
        <Button variant="outline" {...props}>
          <Download className="size-4" />
          내보내기
        </Button>
      )}
    >
      <DropdownMenu.Item icon={<FileText />} onClick={() => addToast('Markdown을 골랐습니다')}>
        Markdown
      </DropdownMenu.Item>
      <DropdownMenu.Item icon={<Share2 />} onClick={() => addToast('링크 복사를 골랐습니다')}>
        링크 복사
      </DropdownMenu.Item>
    </DropdownMenu>
  );
}
