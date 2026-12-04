/**
 * @file ModalDemo.tsx
 * @description useModalStore로 ConfirmDialog를 띄운다. 확인을 눌러도 아무것도 지우지 않는다.
 */

'use client';

import ConfirmDialog from '@/components/common/ConfirmDialog';
import Button from '@/components/ui/Button';
import { useModalStore } from '@/stores/useModalStore';
import { useToastStore } from '@/stores/useToastStore';

export default function ModalDemo() {
  const { open, close } = useModalStore();
  const addToast = useToastStore((state) => state.addToast);

  const openConfirm = (isDanger: boolean) =>
    open(
      <ConfirmDialog
        title={isDanger ? '글을 삭제할까요?' : '임시저장본을 불러올까요?'}
        message={
          isDanger ? '쇼룸 예시라 실제로 지우지는 않습니다.' : '작성 중인 내용은 바뀌지 않습니다.'
        }
        confirmText={isDanger ? '삭제' : '불러오기'}
        isDanger={isDanger}
        onConfirm={() => {
          close();
          addToast('확인을 눌렀습니다', 'success');
        }}
        onCancel={close}
      />,
    );

  return (
    <>
      <Button variant="outline" onClick={() => openConfirm(false)}>
        확인 창
      </Button>
      <Button variant="destructive" onClick={() => openConfirm(true)}>
        위험한 작업 확인
      </Button>
    </>
  );
}
