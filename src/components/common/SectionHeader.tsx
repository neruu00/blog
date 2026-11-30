/**
 * @file SectionHeader.tsx
 * @description 섹션 제목과 우측 "전체 보기" 링크.
 */

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface SectionHeaderProps {
  title: string;
  /** 지정하면 우측에 "전체 보기 →" 링크가 표시된다 */
  href?: string;
  linkText?: string;
}

export default function SectionHeader({ title, href, linkText = '전체 보기' }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-3">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      {href && (
        <Link
          href={href}
          className="group flex items-center gap-1 text-sm font-medium text-gray-500 transition-colors hover:text-orange-500"
        >
          {linkText}
          {/* 화면에는 "전체 보기"만 보이지만, 같은 문구의 링크가 여러 개라 스크린 리더와 검색 엔진에는 섹션 이름을 함께 준다 */}
          <span className="sr-only">: {title}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}
