/**
 * @file NavPanel.tsx
 * @description 사이드 내비와 모바일 드로어가 함께 쓰는 내비 본문. 프로필, 메뉴 링크, 로그인 영역을 세로로 쌓는다.
 */

import Separator from '@/components/ui/Separator';
import { cn } from '@/lib/utils';

import AuthSection from './AuthSection';
import BlogOwnerProfile from './BlogOwnerProfile';
import NavLinks from './NavLinks';

interface NavPanelProps {
  /** 프로필 영역 위 여백. 사이드 내비는 페이지 제목 높이에 맞추고, 드로어는 닫기 버튼 바로 아래에 붙인다 */
  profileTopClassName: string;
}

export default function NavPanel({ profileTopClassName }: NavPanelProps) {
  return (
    <>
      <div className={cn('px-6 pb-group', profileTopClassName)}>
        <BlogOwnerProfile />
      </div>

      <Separator className="mx-6" />

      <nav aria-label="주 메뉴" className="flex-1 px-4 pt-group">
        <NavLinks />
      </nav>

      <div className="border-t border-divider p-2">
        <AuthSection />
      </div>
    </>
  );
}
