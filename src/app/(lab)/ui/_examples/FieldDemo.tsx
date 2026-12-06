/**
 * @file FieldDemo.tsx
 * @description 라벨·도움말과 입력칸이 htmlFor·aria-describedby로 자동 연결된다. sm은 메뉴 안의 작은 폼에 쓴다.
 */

import Field from '@/components/ui/Field';
import Input from '@/components/ui/Input';

export default function FieldDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Field label="시리즈 이름" hint="최대 100자">
        <Input placeholder="예: Next.js 따라잡기" maxLength={100} />
      </Field>
      <div className="flex gap-2">
        <Field label="행" size="sm" className="flex-1">
          <Input type="number" inputSize="sm" defaultValue={3} min={1} max={20} />
        </Field>
        <Field label="열" size="sm" className="flex-1">
          <Input type="number" inputSize="sm" defaultValue={3} min={1} max={20} />
        </Field>
      </div>
    </div>
  );
}
