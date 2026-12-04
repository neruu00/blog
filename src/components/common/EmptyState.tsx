/**
 * @file EmptyState.tsx
 * @description 목록이 비었을 때 보여주는 공용 플레이스홀더. 보조 문구나 액션은 children으로 넘긴다.
 */

interface EmptyStateProps {
  message: string;
  /** 보조 문구나 액션 링크 (예: 관리자용 "새 글 작성하기") */
  children?: React.ReactNode;
}

export default function EmptyState({ message, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-tight rounded-surface border border-dashed border-border py-section text-center">
      <p className="text-fg-muted">{message}</p>
      {children}
    </div>
  );
}
