'use client';

import Link from 'next/link';

import LinkPendingSpinner from '@/components/ui/LinkPendingSpinner';
import { useActiveNav } from '@/hooks/useActiveNav';
import { NAV_ITEMS } from '@/lib/constants/nav';

export default function NavLinks() {
  const isActive = useActiveNav();

  return (
    <>
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 rounded-control px-4 py-3 text-sm font-medium transition-colors ${
              active
                ? 'bg-accent-soft text-accent-text'
                : 'text-fg-muted hover:bg-surface-alt hover:text-fg'
            }`}
          >
            <Icon aria-hidden="true" className="h-5 w-5" />
            {label}
            <LinkPendingSpinner className="ml-auto" />
          </Link>
        );
      })}
    </>
  );
}
