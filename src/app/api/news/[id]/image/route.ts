/**
 * @file route.ts
 * @description 저장된 뉴스 원문에서 북마크 카드용 Open Graph 이미지를 찾아 리디렉션한다.
 */

import { NextResponse } from 'next/server';
import { z } from 'zod';

import { fetchArticleImage } from '@/lib/article';
import { supabase } from '@/lib/supabase';

interface NewsImageRouteProps {
  params: Promise<{ id: string }>;
}

const idSchema = z.uuid();

export async function GET(_request: Request, { params }: NewsImageRouteProps) {
  const parsedId = idSchema.safeParse((await params).id);
  if (!parsedId.success) return new Response(null, { status: 404 });

  const { data } = await supabase
    .from('tech_news')
    .select('original_url')
    .eq('id', parsedId.data)
    .single();

  if (!data) return new Response(null, { status: 404 });

  const imageUrl = await fetchArticleImage(data.original_url);
  // 이미지가 없는 건 정상 상황이라 404 대신 204로 답한다. 404면 브라우저 콘솔에 리소스 로드 실패 에러가 남는다.
  // 본문 없는 응답이라 <img>의 onError는 그대로 불려 카드가 대체 그림을 그린다
  if (!imageUrl) {
    return new Response(null, {
      status: 204,
      headers: { 'Cache-Control': 'public, s-maxage=3600' },
    });
  }

  return NextResponse.redirect(imageUrl, {
    status: 307,
    headers: { 'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800' },
  });
}
