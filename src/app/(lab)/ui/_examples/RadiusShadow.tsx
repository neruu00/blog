/**
 * @file RadiusShadow.tsx
 * @description 모서리 세 단계와 그림자 세 단계 견본.
 */

const RADII = [
  { className: 'rounded-tag', label: 'rounded-tag', usage: '뱃지, 인라인 코드' },
  { className: 'rounded-control', label: 'rounded-control', usage: '버튼, 입력칸, 메뉴 항목' },
  { className: 'rounded-surface', label: 'rounded-surface', usage: '패널, 카드, 드롭다운, 모달' },
  { className: 'rounded-full', label: 'rounded-full', usage: '알약, 원형' },
];

const SHADOWS = [
  { className: 'shadow-raised', label: 'shadow-raised', usage: 'sticky 툴바' },
  { className: 'shadow-float', label: 'shadow-float', usage: '드롭다운, 토스트, FAB' },
  { className: 'shadow-overlay', label: 'shadow-overlay', usage: '모달, 검색, 드로어' },
];

export default function RadiusShadow() {
  return (
    <div className="flex w-full flex-col gap-block">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {RADII.map((item) => (
          <div key={item.label}>
            <div className={`mb-tight h-20 bg-selected ${item.className}`} />
            <p className="font-mono text-sm text-fg">{item.label}</p>
            <p className="text-xs text-fg-muted">{item.usage}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 rounded-surface bg-surface-alt p-panel md:grid-cols-3">
        {SHADOWS.map((item) => (
          <div key={item.label}>
            <div className={`mb-stack h-20 rounded-surface bg-surface ${item.className}`} />
            <p className="font-mono text-sm text-fg">{item.label}</p>
            <p className="text-xs text-fg-muted">{item.usage}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
