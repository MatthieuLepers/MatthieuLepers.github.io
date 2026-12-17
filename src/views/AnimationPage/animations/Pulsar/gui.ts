import { GUI } from 'lil-gui';

import type { IProps } from './i';

export const DEFAULT_PROPS: Required<IProps> = {
  // View
  zoom: 1,
  animationWidth: 1000,
  animationHeight: 500,
  showMagneticFieldLines: false,
  // Rotation
  rotationSpeed: 2,
  autoRotate: true,
  // Jets
  jetRotationX: 0,
  jetRotationY: 0,
  jetRotationZ: 25,
  beamWidth: 1,
  particleCount: 40,
};

export function createGui(config: Required<IProps>) {
  const gui = new GUI({ width: 240 });

  // View
  gui
    .add(config, 'zoom', 0.5, 2.5, 0.05)
    .name('Zoom');
  gui
    .add(config, 'showMagneticFieldLines')
    .name('Show Magnetic Field Lines');

  // ─── Rotation ────────────────────────────────────────
  const rotationFolder = gui.addFolder('Rotation');

  rotationFolder
    .add(config, 'rotationSpeed', 0, 10, 0.1)
    .name('Rotation Speed');
  rotationFolder
    .add(config, 'autoRotate')
    .name('Auto Rotate');

  // ─── Jets ────────────────────────────────────────────
  const jetsFolder = gui.addFolder('Jets');

  jetsFolder
    .add(config, 'jetRotationX', -180, 180, 1)
    .name('Rotation X');
  jetsFolder
    .add(config, 'jetRotationY', -180, 180, 1)
    .name('Rotation Y');
  jetsFolder
    .add(config, 'jetRotationZ', -180, 180, 1)
    .name('Rotation Z');
  jetsFolder
    .add(config, 'beamWidth', 0.5, 10, 0.05)
    .name('Beam Width');
  jetsFolder
    .add(config, 'particleCount', 0, 100, 1)
    .name('Particle Count');

  // ─── Reset Button ────────────────────────────────────
  gui
    .add({ reset() { gui.reset(); } }, 'reset')
    .name('Reset to default');

  return gui;
}