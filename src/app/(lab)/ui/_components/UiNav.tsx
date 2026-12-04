/**
 * @file UiNav.tsx
 * @description 쇼룸 왼쪽 메뉴. 레지스트리 순서대로 그룹을 나누고, 현재 페이지에 선택 표시를 붙인다.
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import ActiveIndicator from '@/components/ui/ActiveIndicator';
import { useActiveIndicator } from '@/hooks/useActiveIndicator';
import { cn } from '@/lib/utils';

import { UI_ENTRIES, UI_GROUPS } from '../_registry/registry';

const ITEM_CLASS = 'relative block rounded-control px-3 py-1.5 text-sm transition-colors';

export default function UiNav() {
  const pathname = usePathname();
  const [listRef, indicator] = useActiveIndicator<HTMLElement>();

  const links = [
    { href: '/ui', label: '소개' },
    ...UI_GROUPS.flatMap((group) => [
      { heading: group.label },
      ...UI_ENTRIES.filter((entry) => entry.group === group.id).map((entry) => ({
        href: `/ui/${entry.slug}`,
        label: entry.name,
      })),
    ]),
  ];

  return (
    <nav
      ref={listRef}
      aria-label="쇼룸 메뉴"
      data-indicator={indicator ? '' : undefined}
      className="relative flex flex-col gap-0.5"
    >
      <ActiveIndicator rect={indicator} className="rounded-control bg-accent-soft" />
      {links.map((link) =>
        'heading' in link ? (
          <p
            key={link.heading}
            className="mt-stack mb-1 px-3 text-xs font-semibold text-fg-muted first:mt-0"
          >
            {link.heading}
          </p>
        ) : (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? 'page' : undefined}
            className={cn(
              ITEM_CLASS,
              pathname === link.href
                ? 'bg-accent-soft font-medium text-accent-text in-data-[indicator]:bg-transparent'
                : 'text-fg-muted hover:bg-surface-alt hover:text-fg',
            )}
          >
            {link.label}
          </Link>
        ),
      )}
    </nav>
  );
}
