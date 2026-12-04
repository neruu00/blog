/**
 * @file ButtonSizes.tsx
 * @description Button 크기와 아이콘 버튼, 링크로 쓰는 경우.
 */

import { Pencil } from 'lucide-react';

import Button from '@/components/ui/Button';

export default function ButtonSizes() {
  return (
    <>
      <Button size="sm">sm</Button>
      <Button size="md">md</Button>
      <Button variant="outline" size="icon" aria-label="수정">
        <Pencil className="size-4" />
      </Button>
      <Button href="/ui" variant="outline">
        링크로 쓰기
      </Button>
    </>
  );
}
