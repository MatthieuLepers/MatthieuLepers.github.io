import type { IProps as ISvgAnimationProps } from '@/views/AnimationPage/animations/useSvgAnimation';

export type IProps = ISvgAnimationProps & {
  // View
  zoom?: number;
  showMagneticFieldLines?: boolean;
  // Rotation
  rotationSpeed?: number;
  autoRotate?: boolean;
  // Jets
  jetRotationX?: number;
  jetRotationY?: number;
  jetRotationZ?: number;
  beamWidth?: number;
  particleCount?: number;
}

export interface JetParticle {
  phase: number;
  speed: number;
  size: number;
  angle: number;
  spread: number;
}

export interface ConeGeometry {
  path: string;
  edges: [string, string];
  baseCenter: {
    x: number;
    y: number;
  };
  endRadius: number;
  gradient: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  };
}
