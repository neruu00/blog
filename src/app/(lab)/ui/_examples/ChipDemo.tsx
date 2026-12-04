/**
 * @file ChipDemo.tsx
 * @description FilterChipGroup 안의 FilterChip. 실제 화면에서는 href가 필터 주소이고 active는 searchParams로 정한다.
 */

import FilterChip from '@/components/ui/FilterChip';
import FilterChipGroup from '@/components/ui/FilterChipGroup';

const SOURCES = ['전체', 'Next.js', 'React', 'Node.js', 'Toss Tech'];

export default function ChipDemo() {
  return (
    <FilterChipGroup label="예시 필터" className="w-full">
      {SOURCES.map((source, index) => (
        <FilterChip key={source} href="/ui/chip" active={index === 0}>
          {source}
        </FilterChip>
      ))}
    </FilterChipGroup>
  );
}
