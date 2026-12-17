import type { IProps as ISvgAnimationProps } from '@/views/AnimationPage/animations/useSvgAnimation';

import type { Vector3 } from '../utils';

export type IProps = ISvgAnimationProps & {
  translationX?: number;
  translationY?: number;
  zoom?: number;
  rotationX?: number;
  rotationY?: number;
  rotationZ?: number;
  armCount?: number;
  starPopulation?: number;
  rotationSpeed?: number;
  autoRotate?: boolean;
};

export interface GalaxyStar {
  id: number;
  position: Vector3;
  size: number;
  brightness: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
  hasGlow: boolean;
}

export type GalaxyCoreStar = Omit<GalaxyStar, 'color' | 'hasGlow'>;

export type GalaxyHaloStar = GalaxyCoreStar;

export type GalaxyNucleusStar = GalaxyCoreStar;
