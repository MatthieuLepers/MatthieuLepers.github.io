import { GUI } from 'lil-gui';

import type { IProps } from './i';

export const DEFAULT_PROPS: Required<IProps> = {
  animationWidth: 1000,
  animationHeight: 500,
  zoom: 2,
  // Stars
  starADensity: 1,
  starARadius: 18,
  starAActivity: 0.5,
  starBDensity: 1,
  starBRadius: 14,
  starBActivity: 0.5,
  // Orbit
  orbitRadius: 150,
  orbitEccentricity: 0,
  orbitalInclination: 25,
  orbitalRotation: 0,
  orbitalSpeed: 0.8,
  orbitalPerspective: 0.5,
};

export function createGui(config: Required<IProps> = DEFAULT_PROPS) {
  const gui = new GUI({ width: 240 });

  gui
    .add(config, 'zoom', 0.5, 2.5, 0.1)
    .name('Zoom');

  // ─── Stars ──────────────────────────────────────────
  const starsFolder = gui.addFolder('Stars');

  starsFolder
    .add(config, 'starADensity', 0.1, 5, 0.1)
    .name('Star A density');
  starsFolder
    .add(config, 'starARadius', 5, 40, 1)
    .name('Star A radius');
  starsFolder
    .add(config, 'starAActivity', 0, 1, 0.05)
    .name('Star A activity');
  starsFolder
    .add(config, 'starBDensity', 0.1, 5, 0.1)
    .name('Star B density');
  starsFolder
    .add(config, 'starBRadius', 5, 40, 1)
    .name('Star B radius');
  starsFolder
    .add(config, 'starBActivity', 0, 1, 0.05)
    .name('Star B activity');

  // ─── Orbital Parameters ──────────────────────────────
  const orbitFolder = gui.addFolder('Orbital Parameters');

  orbitFolder
    .add(config, 'orbitRadius', 50, 350, 5)
    .name('Orbit radius');
  orbitFolder
    .add(config, 'orbitEccentricity', 0, 0.9, 0.01)
    .name('Eccentricity');
  orbitFolder
    .add(config, 'orbitalInclination', 0, 85, 1)
    .name('Inclination');
  orbitFolder
    .add(config, 'orbitalRotation', -180, 180, 1)
    .name('Rotation');
  orbitFolder
    .add(config, 'orbitalSpeed', 0, 2, 0.05)
    .name('Orbital speed');
  orbitFolder
    .add(config, 'orbitalPerspective', 0, 1, 0.05)
    .name('Perspective');

  // ─── Reset Button ────────────────────────────────────
  gui
    .add({ reset() { gui.reset(); } }, 'reset')
    .name('Reset to default');

  return gui;
}
