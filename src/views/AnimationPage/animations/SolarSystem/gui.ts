import { GUI } from 'lil-gui';

import type { IProps } from './i';

export const DEFAULT_PROPS: Required<IProps> = {
  animationWidth: 1000,
  animationHeight: 500,
  rotationX: 60,
  rotationY: 20,
  rotationZ: -45,
  rotationSpeed: 0.1,
  showTrails: true,
};

export function createGui(props: Required<IProps>) {
  const gui = new GUI({ width: 240 });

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
    .add(props, 'rotationSpeed', 0.1, 1, 0.05)
    .name('Planet Rotation Speed');
  gui
    .add(props, 'showTrails')
    .name('Show Trails');

  // ─── Reset Button ────────────────────────────────────
  gui
    .add({ reset() { gui.reset(); } }, 'reset')
    .name('Reset to default');

  return gui;
}