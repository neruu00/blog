/**
 * @file Field.tsx
 * @description 라벨 + 입력칸 + 도움말을 한 묶음으로 만든다. 안의 Input은 라벨의 htmlFor와 도움말의 id에 자동으로 연결된다.
 */

'use client';

import { createContext, useContext, useId } from 'react';

import { cn } from '@/lib/utils';

import Label from './Label';

interface FieldContextValue {
  id: string;
  describedBy?: string;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/** Field 밖에서는 null을 돌려준다. 입력칸이 Field 없이도 동작해야 하기 때문이다 */
export function useFieldContext() {
  return useContext(FieldContext);
}

interface FieldProps {
  label: React.ReactNode;
  /** 입력칸 아래 안내 문구 */
  hint?: React.ReactNode;
  /** sm: 메뉴 안의 작은 폼처럼 라벨을 작게 쓴다 */
  size?: 'sm' | 'md';
  className?: string;
  children: React.ReactNode;
}

export default function Field({ label, hint, size = 'md', className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <FieldContext.Provider value={{ id, describedBy: hintId }}>
      <div data-slot="field" className={cn('flex flex-col gap-1', className)}>
        <Label htmlFor={id} size={size}>
          {label}
        </Label>
        {children}
        {hint && (
          <p id={hintId} className="text-xs text-fg-muted">
            {hint}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}
