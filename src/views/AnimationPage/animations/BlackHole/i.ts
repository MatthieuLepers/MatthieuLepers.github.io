import type { IProps as ISvgAnimationProps } from '@/views/AnimationPage/animations/useSvgAnimation';

export type IProps = ISvgAnimationProps & {
  mode?: AnimationMode;
  blackHoleX?: number;
  blackHoleY?: number;
  blackHoleRadius?: number;
  planetRadius?: number;
  orbitAxisX?: number;
  orbitAxisY?: number;
  orbitScale?: number;
  orbitPerspective?: number;
  planetSpeed?: number;
  debrisSpeed?: number;
  debrisCount?: number;
  diskInclination?: number;
  orbitalPeriod?: number;
  eccentricityCycle?: number;
  baseEccentricity?: number;
  eccentricityAmplitude?: number;
}

export interface IEmits {
  phase: [phase: AnimationPhase];
  finished: [];
}

export type TEmit = (event: keyof IEmits, ...args: IEmits[keyof IEmits]) => void;

export type AnimationMode = 'orbit' | 'disintegration';

export type AnimationPhase =
  | 'intro'
  | 'orbit'
  | 'approach'
  | 'tidal-deformation'
  | 'disintegration'
  | 'accretion'
  | 'verdict'
;

export interface OrbitPosition {
  x: number;
  y: number;
  angle: number;
  depth: number;
}

export interface Debris {
  id: number;
  type?: 'orbital' | 'planet-fragment';
  radius: number;
  phase: number;
  angularSpeed: number;
  width: number;
  height: number;
  rotationOffset: number;
  baseOpacity: number;
  x: number;
  startX?: number;
  y: number;
  startY?: number;
  rotation: number;
  opacity: number;
  startColor?: string;
  color: string;
  startAngle?: number;
  spawnDelay?: number;
  fragmentSize?: number;
}

export interface DiskRing {
  id: number;
  radius: number;
  thickness: number;
}

export interface LensingArc {
  id: number;
  radius: number;
  thickness: number;
  opacity: number;
  glowOpacity: number;
}
