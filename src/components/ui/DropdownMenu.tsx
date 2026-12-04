/**
 * @file DropdownMenu.tsx
 * @description 트리거와 패널로 구성된 드롭다운 메뉴. 외부 클릭이나 ESC로 닫힌다.
 */

'use client';

import { useState, useRef, useEffect, createContext, useContext } from 'react';

import { cn } from '@/lib/utils';

interface DropdownContextValue {
  isOpen: boolean;
  close: () => void;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error('DropdownMenu.Item must be used inside DropdownMenu');
  return ctx;
}

interface ItemProps {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
  /** 행/열 추가처럼 연속 조작이 자연스러운 항목은 false로 둬 메뉴를 열어둔다 */
  closeOnClick?: boolean;
}

function Item({ children, onClick, icon, className = '', closeOnClick = true }: ItemProps) {
  const { close } = useDropdownContext();

  const handleClick = () => {
    if (closeOnClick) close();
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        'flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-fg transition-colors hover:bg-accent-soft hover:text-accent-text',
        className,
      )}
    >
      {icon && <span className="h-4 w-4 flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
}

interface TriggerProps {
  onClick: () => void;
  'aria-expanded': boolean;
}

interface DropdownMenuProps {
  /** 트리거 렌더 함수. 받은 props를 실제 버튼에 그대로 펼쳐야 열림 상태가 접근성 트리에 올라간다 */
  trigger: (props: TriggerProps) => React.ReactNode;
  children: React.ReactNode;
  /** 패널 정렬 방향 (기본값: 'right') */
  align?: 'left' | 'right';
  /** 패널이 트리거 위/아래에 표시될 방향 (기본값: 'down') */
  direction?: 'up' | 'down';
  className?: string;
}

export default function DropdownMenu({
  trigger,
  children,
  align = 'right',
  direction = 'down',
  className = '',
}: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const alignClass = align === 'right' ? 'right-0' : 'left-0';
  const directionClass = direction === 'up' ? 'bottom-full mb-2' : 'top-full mt-2';
  const ORIGIN = {
    'down-right': 'origin-top-right',
    'down-left': 'origin-top-left',
    'up-right': 'origin-bottom-right',
    'up-left': 'origin-bottom-left',
  } as const;
  const originClass = ORIGIN[`${direction}-${align}`];

  return (
    <DropdownContext.Provider value={{ isOpen, close }}>
      <div ref={containerRef} className={`relative ${className}`}>
        {trigger({ onClick: toggle, 'aria-expanded': isOpen })}

        {isOpen && (
          <div
            className={`absolute ${alignClass} ${directionClass} ${originClass} animate-pop-in z-50 min-w-[180px] overflow-hidden rounded-surface border border-divider bg-surface py-1.5 shadow-float`}
          >
            {children}
          </div>
        )}
      </div>
    </DropdownContext.Provider>
  );
}

DropdownMenu.Item = Item;
/** 패널 안의 커스텀 컨텐츠(폼 등)가 작업 후 메뉴를 닫을 때 쓴다 */
DropdownMenu.useClose = () => useDropdownContext().close;
