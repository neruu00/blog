/**
 * @file Footer.tsx
 * @description 저작권 정보와 소셜 링크를 보여주는 하단 푸터.
 */

export default function Footer() {
  return (
    <footer className="border-t border-divider py-block">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-gutter">
        <p className="text-xs text-fg-muted">© 2026 neruu00. All rights reserved.</p>
      </div>
    </footer>
  );
}
