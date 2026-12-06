/**
 * @file InputVariants.tsx
 * @description default(테두리 있는 입력칸, sm·md)와 bare(테두리 없이 글꼴을 물려받는 입력칸).
 */

import Input from '@/components/ui/Input';

export default function InputVariants() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input aria-label="기본 입력칸" placeholder="md (기본)" />
      <Input aria-label="작은 입력칸" inputSize="sm" placeholder="sm" />
      <Input aria-label="비활성 입력칸" placeholder="비활성" disabled />
      <Input
        variant="bare"
        aria-label="제목"
        placeholder="bare — 제목을 입력하세요"
        className="page-title"
      />
    </div>
  );
}
