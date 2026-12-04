/**
 * @file page.tsx
 * @description 쇼룸 항목 페이지. 예시(미리 보기·코드), props, 규칙, 쓰는 곳을 레지스트리에서 만든다.
 */

import { notFound } from 'next/navigation';

import PageHeader from '@/components/common/PageHeader';
import StaticCodeBlock from '@/components/content/StaticCodeBlock';

import ExampleTabs from '../_components/ExampleTabs';
import { UI_EXAMPLES } from '../_registry/examples';
import { getEntry, UI_ENTRIES } from '../_registry/registry';
import { findUsages, readExampleSource } from '../_registry/source';

import type { Metadata } from 'next';

/** 예시 코드와 사용처를 빌드할 때 파일에서 읽으므로 모든 페이지를 정적으로 만든다 */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return UI_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const entry = getEntry((await params).slug);
  return entry ? { title: entry.name, description: entry.description } : {};
}

export default async function UiEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getEntry((await params).slug);
  if (!entry) notFound();

  const examples = UI_EXAMPLES[entry.slug] ?? [];
  const usages = entry.source ? findUsages(entry.source) : [];

  return (
    <>
      <PageHeader title={entry.name} description={entry.description}>
        {entry.source && <p className="mt-stack font-mono text-xs text-fg-muted">{entry.source}</p>}
      </PageHeader>

      {examples.map((example) => (
        <section key={example.id} className="mb-block">
          {example.title && (
            <h2 className="mb-tight text-lg font-semibold text-fg">{example.title}</h2>
          )}
          {example.description && (
            <p className="mb-stack text-sm text-fg-muted">{example.description}</p>
          )}
          {example.showCode === false ? (
            <example.Component />
          ) : (
            <ExampleTabs
              preview={<example.Component />}
              code={<StaticCodeBlock language="typescript" code={readExampleSource(example.id)} />}
            />
          )}
        </section>
      ))}

      {entry.props && (
        <section className="mb-block">
          <h2 className="mb-stack text-lg font-semibold text-fg">Props</h2>
          <div className="overflow-x-auto rounded-surface border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-alt text-fg">
                <tr>
                  <th className="px-4 py-2 font-semibold">이름</th>
                  <th className="px-4 py-2 font-semibold">타입</th>
                  <th className="px-4 py-2 font-semibold">기본값</th>
                  <th className="px-4 py-2 font-semibold">설명</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-divider">
                {entry.props.map((prop) => (
                  <tr key={prop.name}>
                    <td className="px-4 py-2 font-mono text-fg">{prop.name}</td>
                    <td className="px-4 py-2 font-mono text-xs text-accent-text">{prop.type}</td>
                    <td className="px-4 py-2 font-mono text-xs text-fg-muted">
                      {prop.default ?? '—'}
                    </td>
                    <td className="px-4 py-2 text-fg-body">{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {entry.rules && (
        <section className="mb-block">
          <h2 className="mb-stack text-lg font-semibold text-fg">규칙</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <ul className="space-y-2 rounded-surface bg-surface-alt p-panel text-sm text-fg-body">
              {entry.rules.do.map((rule) => (
                <li key={rule}>
                  <span className="mr-2 font-semibold text-green-700">✓</span>
                  {rule}
                </li>
              ))}
            </ul>
            <ul className="space-y-2 rounded-surface bg-surface-alt p-panel text-sm text-fg-body">
              {entry.rules.dont.map((rule) => (
                <li key={rule}>
                  <span className="mr-2 font-semibold text-red-700">✕</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {entry.source && (
        <section>
          <h2 className="mb-stack text-lg font-semibold text-fg">
            쓰는 곳 <span className="text-sm font-normal text-fg-muted">{usages.length}곳</span>
          </h2>
          {usages.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {usages.map((file) => (
                <li
                  key={file}
                  className="rounded-tag bg-surface-muted px-2 py-0.5 font-mono text-xs text-fg-body"
                >
                  {file.replace(/^src\//, '')}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-fg-muted">
              블로그에서 이 컴포넌트를 import하는 곳이 없습니다.
            </p>
          )}
        </section>
      )}
    </>
  );
}
