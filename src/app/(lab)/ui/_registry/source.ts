/**
 * @file source.ts
 * @description 쇼룸이 빌드할 때 읽는 소스 정보. 예시 코드와 "쓰는 곳"을 파일 시스템에서 찾는다.
 *              페이지가 정적으로 생성되므로 런타임에는 실행되지 않는다.
 */

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const EXAMPLES_DIR = path.join(ROOT, 'src/app/(lab)/ui/_examples');

/** 예시 파일의 소스. 맨 위 @file 주석은 코드 탭에 필요 없어 뺀다 */
export function readExampleSource(id: string) {
  const source = readFileSync(path.join(EXAMPLES_DIR, `${id}.tsx`), 'utf8');
  return source.replace(/^\/\*\*[\s\S]*?\*\/\s*/, '').trimEnd();
}

/**
 * 컴포넌트 파일을 import하는 소스 파일 목록. 쇼룸 자신(`(lab)`)은 뺀다.
 * @param source 저장소 기준 경로. 예: 'src/components/ui/Button.tsx'
 */
export function findUsages(source: string) {
  const specifier = `@/${source.replace(/^src\//, '').replace(/\.tsx?$/, '')}`;
  const files = readdirSync(path.join(ROOT, 'src'), { recursive: true, encoding: 'utf8' });

  return files
    .filter((file) => /\.tsx?$/.test(file) && !file.includes('(lab)'))
    .map((file) => `src/${file.split(path.sep).join('/')}`)
    .filter((file) => file !== source)
    .filter((file) => {
      const text = readFileSync(path.join(ROOT, file), 'utf8');
      return text.includes(`'${specifier}'`);
    })
    .sort();
}
