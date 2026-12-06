/**
 * @file ButtonShimmer.tsx
 * @description shimmer를 켠 버튼. 마우스를 올리고 있으면 겹친 그라데이션과 광택이 흐른다.
 */

import Button from '@/components/ui/Button';

export default function ButtonShimmer() {
  return (
    <>
      <Button shimmer>게시하기</Button>
      <Button shimmer variant="outline">
        임시저장
      </Button>
      <Button shimmer variant="ghost">
        취소
      </Button>
      <Button shimmer variant="destructive">
        삭제
      </Button>
      <Button variant="outline">비교: shimmer 없음</Button>
    </>
  );
}
