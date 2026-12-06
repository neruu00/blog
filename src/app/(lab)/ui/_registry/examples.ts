/**
 * @file examples.ts
 * @description 쇼룸 페이지별 예시. id는 _examples/ 안의 파일 이름이고, 코드 탭이 이 파일을 읽는다.
 */

import ActiveIndicatorDemo from '../_examples/ActiveIndicatorDemo';
import BadgeDemo from '../_examples/BadgeDemo';
import ButtonShimmer from '../_examples/ButtonShimmer';
import ButtonSizes from '../_examples/ButtonSizes';
import ButtonToggle from '../_examples/ButtonToggle';
import ButtonVariants from '../_examples/ButtonVariants';
import ChipDemo from '../_examples/ChipDemo';
import ColorTokens from '../_examples/ColorTokens';
import DropdownMenuDemo from '../_examples/DropdownMenuDemo';
import FieldDemo from '../_examples/FieldDemo';
import InputEnter from '../_examples/InputEnter';
import InputVariants from '../_examples/InputVariants';
import KbdDemo from '../_examples/KbdDemo';
import ModalDemo from '../_examples/ModalDemo';
import MotionTokens from '../_examples/MotionTokens';
import RadiusShadow from '../_examples/RadiusShadow';
import SeparatorDemo from '../_examples/SeparatorDemo';
import SkeletonDemo from '../_examples/SkeletonDemo';
import SpacingScale from '../_examples/SpacingScale';
import SpinnerDemo from '../_examples/SpinnerDemo';
import ToastDemo from '../_examples/ToastDemo';
import TooltipDemo from '../_examples/TooltipDemo';
import TypeScale from '../_examples/TypeScale';

import type { ComponentType } from 'react';

export interface UiExample {
  /** _examples/ 안의 파일 이름(확장자 제외) */
  id: string;
  title?: string;
  description?: string;
  Component: ComponentType;
  /** 기초 페이지처럼 코드가 의미 없는 예시는 false. 미리 보기 틀 없이 그대로 그린다 */
  showCode?: boolean;
}

export const UI_EXAMPLES: Record<string, UiExample[]> = {
  colors: [{ id: 'ColorTokens', Component: ColorTokens, showCode: false }],
  typography: [{ id: 'TypeScale', Component: TypeScale, showCode: false }],
  spacing: [{ id: 'SpacingScale', Component: SpacingScale, showCode: false }],
  'radius-shadow': [{ id: 'RadiusShadow', Component: RadiusShadow, showCode: false }],
  motion: [{ id: 'MotionTokens', Component: MotionTokens, showCode: false }],
  button: [
    { id: 'ButtonVariants', title: 'Variant', Component: ButtonVariants },
    { id: 'ButtonSizes', title: '크기 · 링크', Component: ButtonSizes },
    {
      id: 'ButtonToggle',
      title: '토글',
      description: 'aria-pressed를 주면 ghost가 눌린 상태 스타일을 입는다.',
      Component: ButtonToggle,
    },
    {
      id: 'ButtonShimmer',
      title: 'Shimmer',
      description:
        '마우스를 올리고 있으면 그라데이션 세 겹이 서로 다른 방향·속도로 흐르고 광택이 지나간다. 모션 최소화 설정에서는 멈춘다.',
      Component: ButtonShimmer,
    },
  ],
  input: [
    { id: 'InputVariants', title: 'Variant · 크기', Component: InputVariants },
    {
      id: 'InputEnter',
      title: 'onEnter',
      description: '한글을 입력하고 Enter를 눌러도 항목이 한 번만 추가된다.',
      Component: InputEnter,
    },
  ],
  field: [{ id: 'FieldDemo', Component: FieldDemo }],
  kbd: [{ id: 'KbdDemo', Component: KbdDemo }],
  separator: [{ id: 'SeparatorDemo', Component: SeparatorDemo }],
  badge: [{ id: 'BadgeDemo', Component: BadgeDemo }],
  chip: [{ id: 'ChipDemo', Component: ChipDemo }],
  'dropdown-menu': [{ id: 'DropdownMenuDemo', Component: DropdownMenuDemo }],
  tooltip: [{ id: 'TooltipDemo', Component: TooltipDemo }],
  toast: [{ id: 'ToastDemo', Component: ToastDemo }],
  modal: [{ id: 'ModalDemo', Component: ModalDemo }],
  skeleton: [{ id: 'SkeletonDemo', Component: SkeletonDemo }],
  spinner: [{ id: 'SpinnerDemo', Component: SpinnerDemo }],
  'active-indicator': [{ id: 'ActiveIndicatorDemo', Component: ActiveIndicatorDemo }],
};
