/**
 * @file PostAdminActions.tsx
 * @description 게시글 상세의 수정·삭제 버튼. 관리자 세션일 때만 보인다.
 */

'use client';

import { useSession } from 'next-auth/react';

import DeletePostButton from '@/components/post/DeletePostButton';
import Button from '@/components/ui/Button';

interface PostAdminActionsProps {
  postId: string;
}

/**
 * 상세 페이지를 정적(ISR)으로 캐싱하려면 서버에서 세션 쿠키를 읽을 수 없어, 관리자 여부를 클라이언트 세션으로 판단한다.
 * 화면에서 숨기는 것일 뿐이고 실제 권한 검사는 서버 액션(`deletePost`)과 미들웨어(`/edit`)가 한다
 */
export default function PostAdminActions({ postId }: PostAdminActionsProps) {
  const { data: session } = useSession();

  if (!session?.user?.isAdmin) return null;

  return (
    <>
      <Button href={`/edit/${postId}`} variant="outline">
        수정
      </Button>
      <DeletePostButton postId={postId} />
    </>
  );
}
