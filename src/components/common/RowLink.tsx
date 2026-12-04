/**
 * @file RowLink.tsx
 * @description RowList 안의 한 행. 행 전체가 링크이고, hover 때 행 배경이 깔린다.
 *              제목 hover 색은 자식에서 group-hover로 준다.
 */

import Link from 'next/link';

import { cn } from '@/lib/utils';

interface RowLinkProps {
  href: string;
  /** dense: 제목 한 줄짜리 촘촘한 목록(row-dense). 기본은 row */
  dense?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * 여백을 article이 아니라 링크에 줘야 hover 배경이 구분선 사이를 빈틈없이 채운다.
 * 음수 마진은 좌우 여백만큼 배경을 넓혀 글자 시작선을 목록 밖 요소와 맞춘다.
 */
export default function RowLink({ href, dense = false, className, children }: RowLinkProps) {
  return (
    <article className="group">
      <Link
        href={href}
        className={cn(
          '-mx-3 block px-3 transition-colors hover:bg-surface-alt',
          dense ? 'py-row-dense' : 'py-row',
          className,
        )}
      >
        {children}
      </Link>
    </article>
  );
}
