/**
 * @file layout.tsx
 * @description /ui 쇼룸 레이아웃. 블로그 SideNav 대신 쇼룸 전용 상단 바와 왼쪽 메뉴를 쓴다.
 *              누구나 볼 수 있지만 검색엔진 색인은 막는다(robots.txt로 막으면 noindex를 읽지 못하므로 메타 태그로 막는다).
 */

import { LayoutGrid } from 'lucide-react';
import Link from 'next/link';

import CollapsiblePanel from '@/components/common/CollapsiblePanel';
import Button from '@/components/ui/Button';

import UiNav from './_components/UiNav';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { template: '%s | UI | neruu00.log', default: 'UI | neruu00.log' },
  description: 'neruu00.log 블로그를 이루는 디자인 토큰과 컴포넌트',
  robots: { index: false, follow: false },
};

export default function UiLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 flex h-header items-center gap-2 border-b border-divider bg-surface/80 px-gutter backdrop-blur-md">
        <Link href="/" className="text-lg font-bold text-fg">
          neruu00<span className="text-accent-text">.log</span>
        </Link>
        <span aria-hidden="true" className="text-fg-subtle">
          /
        </span>
        <Link href="/ui" className="font-semibold text-fg">
          ui
        </Link>
        <Button href="/" variant="ghost" size="sm" className="ml-auto">
          블로그로
        </Button>
      </header>

      <div className="flex">
        <aside className="sticky top-header hidden h-[calc(100dvh-var(--spacing-header))] w-sidenav shrink-0 overflow-y-auto border-r border-divider px-4 py-block lg:block">
          <UiNav />
        </aside>

        <main className="min-w-0 flex-1 px-gutter pt-block pb-section">
          <div className="mx-auto max-w-content">
            <CollapsiblePanel
              icon={<LayoutGrid />}
              title="쇼룸 메뉴"
              className="mb-block lg:hidden"
            >
              <UiNav />
            </CollapsiblePanel>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
