/**
 * @file page.tsx
 * @description /ui 소개 페이지. 레지스트리의 모든 항목을 그룹별로 보여 준다.
 */

import Link from 'next/link';

import PageHeader from '@/components/common/PageHeader';

import { UI_ENTRIES, UI_GROUPS } from './_registry/registry';

export const dynamic = 'force-static';

export default function UiIndexPage() {
  return (
    <>
      <PageHeader
        title="UI"
        description="이 블로그를 이루는 디자인 토큰과 컴포넌트를 실제 코드 그대로 보여 주는 곳입니다. 예시는 블로그가 쓰는 컴포넌트를 직접 import합니다."
      />

      {UI_GROUPS.map((group) => (
        <section key={group.id} className="mb-section">
          <h2 className="mb-group text-xl font-bold text-fg">{group.label}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {UI_ENTRIES.filter((entry) => entry.group === group.id).map((entry) => (
              <Link
                key={entry.slug}
                href={`/ui/${entry.slug}`}
                className="group rounded-surface bg-surface-alt p-panel transition-colors hover:bg-surface-muted"
              >
                <p className="mb-tight font-semibold text-fg transition-colors group-hover:text-accent-text">
                  {entry.name}
                </p>
                <p className="text-sm text-fg-body">{entry.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
