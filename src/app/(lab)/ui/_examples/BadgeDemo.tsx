/**
 * @file BadgeDemo.tsx
 * @description 게시글 태그(# 자동)와 뉴스 소스 라벨(hash={false}).
 */

import TagBadge from '@/components/ui/TagBadge';

export default function BadgeDemo() {
  return (
    <>
      <TagBadge tag="React" />
      <TagBadge tag="Next.js" />
      <TagBadge tag="Node.js" hash={false} />
      <TagBadge tag="Toss Tech" hash={false} />
    </>
  );
}
