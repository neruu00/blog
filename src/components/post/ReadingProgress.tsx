/**
 * @file ReadingProgress.tsx
 * @description 게시글 상세 맨 위에 붙는 읽기 진행 막대. 스크롤한 만큼 왼쪽부터 차오른다.
 *              동작은 globals.css의 .reading-progress(scroll-driven animation)가 맡으므로 서버 컴포넌트로 둔다.
 */

/** 모바일 헤더(z-50)와 사이드 내비(z-40) 위, 모달(z-[90]) 아래에 둔다 */
export default function ReadingProgress() {
  return (
    <div
      aria-hidden="true"
      className="reading-progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-accent"
    />
  );
}
