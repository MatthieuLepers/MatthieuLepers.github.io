import { GUI } from 'lil-gui';

import type { IProps } from './i';

export const DEFAULT_PROPS: Required<IProps> = {
  translationX: 0.5,
  translationY: 0.5,
  animationWidth: 1000,
  animationHeight: 500,
  zoom: 1.27,
  rotationX: 86,
  rotationY: 50,
  rotationZ: 47,
  armCount: 2,
  starPopulation: 140,
  rotationSpeed: 5,
  autoRotate: true,
};

export function createGui(props: Required<IProps>) {
  const gui = new GUI({ width: 340 });
  gui
    .add(props, 'translationX', 0.1, 0.9, 0.01)
    .name('Translation X (%)');
  gui
    .add(props, 'translationY', 0.1, 0.9, 0.01)
    .name('Translation Y (%)');
  gui
    .add(props, 'zoom', 0.5, 2, 0.01)
    .name('Zoom');
  gui
    .add(props, 'rotationX', -180, 180, 1)
    .name('Rotation X');
  gui
    .add(props, 'rotationY', -180, 180, 1)
    .name('Rotation Y');
  gui
    .add(props, 'rotationZ', -180, 180, 1)
    .name('Rotation Z');
  gui
    .add(props, 'armCount', 2, 4, 1)
    .name('Spiral arms');
  gui
    .add(props, 'starPopulation', 10, 350, 10)
    .name('Population (billions)');
  gui
    .add(props, 'autoRotate')
    .name('Auto rotate');
  gui
    .add(props, 'rotationSpeed', 0, 30, 0.1)
    .name('Rotation speed');

  // ─── Reset Button ────────────────────────────────────
  gui
    .add({ reset() { gui.reset(); } }, 'reset')
    .name('Reset to default');

  return gui;
}