/**
 * @file MotionTokens.tsx
 * @description duration과 easing 토큰 비교. 각 줄에 마우스를 올리면 점이 같은 거리를 움직인다.
 */

const ROWS = [
  { label: 'duration-fast', usage: '120ms · 눌림 같은 짧은 피드백', className: 'duration-fast' },
  { label: 'duration-base', usage: '200ms · 색·배경 전환 (기본값)', className: 'duration-base' },
  { label: 'duration-slow', usage: '320ms · 패널 열림, 위치 이동', className: 'duration-slow' },
  {
    label: 'ease-spring',
    usage: '320ms · 선택 표시처럼 살짝 튕긴 뒤 멈춤',
    className: 'duration-slow ease-spring',
  },
];

export default function MotionTokens() {
  return (
    <div className="w-full divide-y divide-divider">
      {ROWS.map((row) => (
        <div
          key={row.label}
          className="group flex flex-wrap items-center gap-x-4 gap-y-2 py-row-dense"
        >
          <div className="w-44">
            <p className="font-mono text-sm text-fg">{row.label}</p>
            <p className="text-xs text-fg-muted">{row.usage}</p>
          </div>
          <div className="relative h-8 min-w-0 flex-1 rounded-full bg-surface-alt">
            <span
              className={`absolute top-1 left-1 size-6 rounded-full bg-accent transition-[translate] group-hover:translate-x-40 motion-reduce:transition-none ${row.className}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
