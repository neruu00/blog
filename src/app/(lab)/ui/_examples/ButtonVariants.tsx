/**
 * @file ButtonVariants.tsx
 * @description Button의 네 가지 variant.
 */

import Button from '@/components/ui/Button';

export default function ButtonVariants() {
  return (
    <>
      <Button>게시하기</Button>
      <Button variant="outline">임시저장</Button>
      <Button variant="ghost">취소</Button>
      <Button variant="destructive">삭제</Button>
      <Button disabled>비활성</Button>
    </>
  );
}
