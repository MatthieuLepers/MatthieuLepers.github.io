import type { IProps as ISvgAnimationProps } from '@/views/AnimationPage/animations/useSvgAnimation';

export type IProps = ISvgAnimationProps & {
  zoom?: number;
  // Stellar properties
  starADensity?: number;
  starBDensity?: number;
  starARadius?: number;
  starBRadius?: number;
  starAActivity?: number;
  starBActivity?: number;

  // Orbital properties
  orbitRadius?: number;
  orbitEccentricity?: number;
  orbitalInclination?: number;
  orbitalRotation?: number;
  orbitalSpeed?: number;
  orbitalPerspective?: number;
}

export interface StellarProperties {
  mass: number;
  temperature: number;
  color: string;
}

export interface Prominence {
  angle: number;
  height: number;
  width: number;
  delay: number;
  duration: number;
  cycleDuration: number;
}
