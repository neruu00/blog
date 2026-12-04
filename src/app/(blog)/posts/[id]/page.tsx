/**
 * @file page.tsx
 * @description 게시글 상세 페이지. 본문, 목차, 시리즈 목록, 이전/다음 글을 보여주고
 *              관리자에게는 수정·삭제 버튼을 보여준다.
 */

import { notFound } from 'next/navigation';
import { cache } from 'react';

import AdjacentNav from '@/components/common/AdjacentNav';
import BackLink from '@/components/common/BackLink';
import TableOfContents from '@/components/common/TableOfContents';
import PostAdminActions from '@/components/post/PostAdminActions';
import PostContent from '@/components/post/PostContent';
import PostExportButtons from '@/components/post/PostExportButtons';
import PostSeriesList from '@/components/post/PostSeriesList';
import ReadingProgress from '@/components/post/ReadingProgress';
import ViewCounter from '@/components/post/ViewCounter';
import TagBadge from '@/components/ui/TagBadge';
import { getPostSeries } from '@/lib/series';
import { supabase } from '@/lib/supabase';
import { formatDateKo } from '@/lib/utils/date';
import { extractTextFromTiptap, extractTocFromTiptap } from '@/lib/utils/tiptap';
import type { PostSeries, SeriesPost } from '@/types/series.type';

import type { JSONContent } from '@tiptap/react';
import type { Metadata, ResolvingMetadata } from 'next';

/**
 * 5분 ISR. supabase-js의 fetch에는 캐시 옵션이 없어 force-static으로 캐싱을 강제해야 revalidate가 동작한다.
 * 그래서 이 페이지에서는 세션 쿠키를 읽지 않는다. 관리자 버튼은 `PostAdminActions`가 클라이언트에서 판단한다.
 * 조회수와 이전/다음 글은 최대 5분 늦게 반영된다. 글을 저장·삭제하면 서버 액션이 이 경로를 바로 갱신한다
 */
export const dynamic = 'force-static';
export const revalidate = 300;

/** 빌드 때는 미리 만들지 않고, 처음 요청될 때 만들어 캐싱한다 */
export function generateStaticParams() {
  return [];
}

const getPost = cache(async (id: string) => {
  return supabase.from('posts').select('*').eq('id', id).single();
});

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const { id } = await params;
  const { data: post } = await getPost(id);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  const plainText = extractTextFromTiptap(post.content);
  const description = plainText.length > 160 ? plainText.slice(0, 160) + '...' : plainText;

  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      publishedTime: post.created_at,
      authors: [post.author || 'neruu00'],
      tags: post.tags || [],
    },
  };
}

interface Neighbors {
  prev: SeriesPost | null;
  next: SeriesPost | null;
}

/** 시리즈 글은 시리즈 안 앞뒤 편을 이전/다음 글로 삼는다. */
function getSeriesNeighbors(series: PostSeries, postId: string): Neighbors {
  const index = series.posts.findIndex((p) => p.id === postId);
  return {
    prev: series.posts[index - 1] ?? null,
    next: series.posts[index + 1] ?? null,
  };
}

/** 시리즈가 없는 글은 목록과 같은 created_at 기준으로 더 오래된 글을 이전, 더 최신 글을 다음으로 삼는다. */
async function getChronologicalNeighbors(createdAt: string): Promise<Neighbors> {
  const [{ data: prev }, { data: next }] = await Promise.all([
    supabase
      .from('posts')
      .select('id, title')
      .lt('created_at', createdAt)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('posts')
      .select('id, title')
      .gt('created_at', createdAt)
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle(),
  ]);
  return { prev, next };
}

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: post, error } = await getPost(id);

  if (error || !post) notFound();

  const series = post.series_id ? await getPostSeries(post.series_id) : null;
  const { prev: prevPost, next: nextPost } = series
    ? getSeriesNeighbors(series, post.id)
    : await getChronologicalNeighbors(post.created_at);

  const tocItems = extractTocFromTiptap(post.content);

  return (
    <>
      <ReadingProgress />
      <BackLink href="/posts">목록으로</BackLink>

      {/* 2xl 이상에서는 목차를 본문 폭(max-w-content) 밖 오른쪽 여백에 띄운다 */}
      <div className="relative">
        <ViewCounter postId={post.id} />
        <article className="min-w-0">
          <header className="mb-block">
            <h1 className="mb-stack page-title">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg-muted md:gap-x-4">
              <time dateTime={post.created_at ? new Date(post.created_at).toISOString() : ''}>
                {formatDateKo(post.created_at)}
              </time>
              <span>·</span>
              <span>{post.author || 'neruu00'}</span>
              <span>·</span>
              <span>조회수 {post.view_count || 0}</span>
            </div>
            {post.tags && post.tags.length > 0 && (
              <div className="mt-group flex flex-wrap gap-2">
                {post.tags.map((tag: string) => (
                  <TagBadge key={tag} tag={tag} />
                ))}
              </div>
            )}
          </header>
          {series && <PostSeriesList series={series} currentPostId={post.id} />}
          <div className="2xl:hidden">
            <TableOfContents items={tocItems} variant="collapsible" />
          </div>
          <PostContent content={post.content as JSONContent} toc={tocItems} />

          <div className="mt-section flex flex-wrap items-center justify-end gap-3 border-t border-divider pt-group">
            <PostExportButtons title={post.title} content={post.content as JSONContent} />
            <PostAdminActions postId={post.id} />
          </div>

          <AdjacentNav
            prev={prevPost && { href: `/posts/${prevPost.id}`, title: prevPost.title }}
            next={nextPost && { href: `/posts/${nextPost.id}`, title: nextPost.title }}
            prevLabel="이전 글"
            nextLabel="다음 글"
          />
        </article>

        <div className="absolute top-0 left-full ml-8 hidden h-full 2xl:block">
          <TableOfContents items={tocItems} />
        </div>
      </div>
    </>
  );
}
