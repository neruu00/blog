'use client';

import Link from 'next/link';

import ActiveIndicator from '@/components/ui/ActiveIndicator';
import LinkPendingSpinner from '@/components/ui/LinkPendingSpinner';
import { useActiveIndicator } from '@/hooks/useActiveIndicator';
import { useActiveNav } from '@/hooks/useActiveNav';
import { NAV_ITEMS } from '@/lib/constants/nav';

export default function NavLinks() {
  const isActive = useActiveNav();
  const [listRef, indicator] = useActiveIndicator<HTMLDivElement>();

  // 활성 배경은 ActiveIndicator가 그려 메뉴를 옮길 때 미끄러져 이동한다. 표시가 잡히기 전(첫 HTML)에는 링크 자체 배경을 쓴다
  return (
    <div
      ref={listRef}
      data-indicator={indicator ? '' : undefined}
      className="relative flex flex-col gap-1"
    >
      <ActiveIndicator rect={indicator} className="rounded-control bg-accent-soft" />
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`relative flex items-center gap-3 rounded-control px-4 py-3 text-sm font-medium transition-colors ${
              active
                ? 'bg-accent-soft text-accent-text in-data-[indicator]:bg-transparent'
                : 'text-fg-muted hover:bg-surface-alt hover:text-fg'
            }`}
          >
            <Icon aria-hidden="true" className="h-5 w-5" />
            {label}
            <LinkPendingSpinner className="ml-auto" />
          </Link>
        );
      })}
    </div>
  );
}
