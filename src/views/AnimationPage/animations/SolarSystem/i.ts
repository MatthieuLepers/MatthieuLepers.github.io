import type { IProps as ISvgAnimationProps } from '@/views/AnimationPage/animations/useSvgAnimation';

export type IProps = ISvgAnimationProps & {
  rotationX?: number;
  rotationY?: number;
  rotationZ?: number;
  rotationSpeed?: number;
  showTrails?: boolean;
}

export interface Planet {
  id: string;
  orbitRadius: number;
  radius: number;
  orbitalPeriod: number;
  color: string;
  phase: number;
}

export type ProjectedVector3 = {
  x: number;
  y: number;
  depth: number;
}
