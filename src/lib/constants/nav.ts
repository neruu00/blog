/**
 * @file nav.ts
 * @description 사이드 네비와 모바일 헤더가 함께 쓰는 메뉴 항목과 행 스타일.
 */

import { FileText, FolderKanban, Home, Newspaper } from 'lucide-react';

export const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/posts', label: 'Posts', icon: FileText },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/portfolio', label: 'Portfolio', icon: FolderKanban },
] as const;

/** 사이드바 한 행(메뉴 링크·프로필 버튼)의 공통 모양. 활성·비활성 색은 각 컴포넌트가 붙인다 */
export const NAV_ROW_CLASS =
  'relative flex w-full items-center gap-3 rounded-control px-4 py-3 text-left text-sm font-medium transition-colors';

/** 비활성 행의 글자색과 hover */
export const NAV_ROW_IDLE_CLASS = 'text-fg-muted hover:bg-surface-alt hover:text-fg';
