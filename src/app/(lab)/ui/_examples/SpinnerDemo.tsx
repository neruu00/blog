/**
 * @file SpinnerDemo.tsx
 * @description Spinner 두 가지 크기.
 */

import Spinner from '@/components/ui/Spinner';

export default function SpinnerDemo() {
  return (
    <>
      <Spinner size="sm" label="예시 작은 스피너" />
      <Spinner size="md" label="예시 스피너" />
    </>
  );
}
