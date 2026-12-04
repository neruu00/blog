/**
 * @file ToastDemo.tsx
 * @description 토스트 세 종류. 루트 레이아웃의 ToastContainer가 화면에 띄운다.
 */

'use client';

import Button from '@/components/ui/Button';
import { useToastStore } from '@/stores/useToastStore';

export default function ToastDemo() {
  const addToast = useToastStore((state) => state.addToast);

  return (
    <>
      <Button variant="outline" onClick={() => addToast('저장했습니다', 'success')}>
        success
      </Button>
      <Button variant="outline" onClick={() => addToast('저장하지 못했습니다', 'error')}>
        error
      </Button>
      <Button variant="outline" onClick={() => addToast('임시저장본을 불러왔습니다')}>
        info
      </Button>
    </>
  );
}
