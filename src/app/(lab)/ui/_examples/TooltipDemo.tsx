/**
 * @file TooltipDemo.tsx
 * @description 아이콘 버튼에는 Tooltip(마우스·키보드)과 aria-label(스크린 리더)을 같이 준다.
 */

import { Save, Send, Trash2 } from 'lucide-react';

import Button from '@/components/ui/Button';
import Tooltip from '@/components/ui/Tooltip';

export default function TooltipDemo() {
  return (
    <>
      <Tooltip text="임시저장">
        <Button variant="outline" size="icon" aria-label="임시저장">
          <Save className="size-4" />
        </Button>
      </Tooltip>
      <Tooltip text="게시하기" position="bottom">
        <Button size="icon" aria-label="게시하기">
          <Send className="size-4" />
        </Button>
      </Tooltip>
      <Tooltip text="삭제" position="right">
        <Button variant="ghost" size="icon" aria-label="삭제">
          <Trash2 className="size-4" />
        </Button>
      </Tooltip>
    </>
  );
}
