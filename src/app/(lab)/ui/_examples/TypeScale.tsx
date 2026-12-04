/**
 * @file TypeScale.tsx
 * @description 글자 크기 단계와 쓰는 곳. 페이지 제목은 page-title 유틸리티를 쓴다.
 */

const SCALE = [
  {
    className: 'page-title',
    label: 'page-title',
    usage: '페이지 제목 h1 (모바일 24px, md 이상 30px)',
  },
  { className: 'text-xl font-bold text-fg', label: 'text-xl bold', usage: '섹션 제목' },
  {
    className: 'text-lg font-semibold text-fg',
    label: 'text-lg semibold',
    usage: '목록 카드 제목',
  },
  { className: 'text-base text-fg', label: 'text-base', usage: '본문' },
  { className: 'text-sm text-fg-muted', label: 'text-sm muted', usage: '메타 정보, 보조 문구' },
  { className: 'text-xs text-fg-muted', label: 'text-xs muted', usage: '뱃지, 상대 시간' },
];

export default function TypeScale() {
  return (
    <div className="w-full divide-y divide-divider">
      {SCALE.map((item) => (
        <div
          key={item.label}
          className="grid gap-1 py-row md:grid-cols-[1fr_auto] md:items-baseline md:gap-4"
        >
          <p className={item.className}>조용한 화면, 반응하는 손끝</p>
          <p className="text-xs text-fg-muted">
            <span className="font-mono text-fg-body">{item.label}</span> · {item.usage}
          </p>
        </div>
      ))}
    </div>
  );
}
