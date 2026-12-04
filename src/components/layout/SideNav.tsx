/**
 * @file SideNav.tsx
 * @description 데스크톱 좌측에 고정되는 사이드 내비게이션. 프로필, 메뉴 링크, 로그인 영역을 보여준다.
 */

import NavPanel from './NavPanel';

export default function SideNav() {
  return (
    <aside className="fixed top-0 left-0 z-40 hidden h-screen w-sidenav flex-col border-r border-divider bg-surface lg:flex">
      <NavPanel profileTopClassName="pt-20" />
    </aside>
  );
}
