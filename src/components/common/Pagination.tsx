/**
 * @file Pagination.tsx
 * @description 목록 하단의 페이지네이션. 페이지 번호를 쿼리 파라미터로 붙인 링크로 렌더링한다.
 */

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

import LinkPendingSpinner from '@/components/ui/LinkPendingSpinner';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  /** 페이지 링크의 기본 경로 (예: '/posts') */
  basePath: string;
  /** 페이지 번호 외에 유지할 쿼리 파라미터 (예: { tag: 'React' }) */
  params?: Record<string, string>;
}

export default function Pagination({ currentPage, totalPages, basePath, params }: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageLink = (page: number) => {
    const searchParams = new URLSearchParams(params);
    if (page > 1) searchParams.set('page', page.toString());
    const queryString = searchParams.toString();
    return queryString ? `${basePath}?${queryString}` : basePath;
  };

  // 현재 페이지를 가운데에 두고 번호를 최대 5개까지 보여준다
  const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
  const endPage = Math.min(totalPages, startPage + 4);
  const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  const cell =
    'relative flex h-9 w-9 items-center justify-center rounded-control border text-sm font-medium transition-colors';
  const idle = 'border-border text-fg-muted hover:bg-surface-alt';
  const blocked = 'pointer-events-none border-divider text-fg-subtle';

  return (
    <nav aria-label="페이지 이동" className="mt-block flex items-center justify-center gap-2">
      <Link
        href={getPageLink(currentPage - 1)}
        className={`${cell} ${currentPage > 1 ? idle : blocked}`}
        aria-disabled={currentPage <= 1}
        aria-label="이전 페이지"
      >
        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
        <LinkPendingSpinner overlay className="bg-surface" />
      </Link>

      {pages.map((page) => {
        const isCurrent = page === currentPage;
        return (
          <Link
            key={page}
            href={getPageLink(page)}
            aria-current={isCurrent ? 'page' : undefined}
            className={`${cell} ${isCurrent ? 'border-accent/30 bg-selected text-selected-text' : idle}`}
          >
            {page}
            <LinkPendingSpinner overlay className="bg-surface" />
          </Link>
        );
      })}

      <Link
        href={getPageLink(currentPage + 1)}
        className={`${cell} ${currentPage < totalPages ? idle : blocked}`}
        aria-disabled={currentPage >= totalPages}
        aria-label="다음 페이지"
      >
        <ChevronRight aria-hidden="true" className="h-4 w-4" />
        <LinkPendingSpinner overlay className="bg-surface" />
      </Link>
    </nav>
  );
}
