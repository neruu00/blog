/**
 * @file PostCard.tsx
 * @description 제목과 날짜·조회수 한 줄로 이뤄진 게시글 목록 항목. 시리즈와 태그는 표시하지 않는다.
 */

import RowLink from '@/components/common/RowLink';
import { formatDateKo } from '@/lib/utils/date';
import type { Post } from '@/types/post.type';

interface PostCardProps {
  post: Post;
  /** 문서 아웃라인용 헤딩 레벨 — h1 바로 아래(posts 목록)면 h2, 섹션(h2) 아래면 h3 */
  titleAs?: 'h2' | 'h3';
}

export default function PostCard({ post, titleAs: TitleTag = 'h3' }: PostCardProps) {
  return (
    <RowLink href={`/posts/${post.id}`}>
      <TitleTag className="mb-1.5 text-lg font-semibold text-fg transition-colors group-hover:text-accent-text">
        {post.title}
      </TitleTag>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg-muted">
        <time dateTime={post.createdAt.toISOString()}>{formatDateKo(post.createdAt)}</time>
        <span aria-hidden="true" className="text-fg-subtle">
          ·
        </span>
        <span className="tabular-nums">조회 {post.viewCount}</span>
      </div>
    </RowLink>
  );
}
