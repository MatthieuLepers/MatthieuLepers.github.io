import { GUI } from 'lil-gui';

import type { IProps } from './i';

export const DEFAULT_PROPS: Required<IProps> = {
  mode: 'orbit',
  animationWidth: 1000,
  animationHeight: 500,
  // Black Hole
  blackHoleX: 0.73,
  blackHoleY: 0.4,
  blackHoleRadius: 102,
  // Accretion Disk
  diskInclination: 0.29,
  debrisCount: 194,
  debrisSpeed: 1,
  // Planet
  planetRadius: 10,
  planetSpeed: 2,
  // Orbit
  orbitAxisX: 0.8,
  orbitAxisY: -0.2,
  orbitScale: 1,
  orbitPerspective: 0.38,
  orbitalPeriod: 12,
  // Orbit Eccentricity
  baseEccentricity: 0.58,
  eccentricityAmplitude: 0.08,
  eccentricityCycle: 12,
};

export function createGui(config: Required<IProps>, disableMode: boolean = false) {
  const gui = new GUI({ width: 240 });

  const modeController = gui
    .add(config, 'mode', ['orbit', 'disintegration'])
    .name('Animation mode');

  if (disableMode) modeController.hide();

  // ─── Black Hole ──────────────────────────────────────
  const blackHoleFolder = gui.addFolder('Black Hole');

  blackHoleFolder
    .add(config, 'blackHoleX', 0.2, 0.8, 0.01)
    .name('X coordinate (%)');
  blackHoleFolder
    .add(config, 'blackHoleY', 0.2, 0.8, 0.01)
    .name('Y coordinate (%)');
  blackHoleFolder
    .add(config, 'blackHoleRadius', 30, 150, 1)
    .name('Radius (px)');

  // ─── Accretion Disk ──────────────────────────────────
  const accretionDiskFolder = gui.addFolder('Accretion Disk');

  accretionDiskFolder
    .add(config, 'diskInclination', 0.05, 0.8, 0.01)
    .name('Inclination');
  accretionDiskFolder
    .add(config, 'debrisCount', 0, 500, 1)
    .name('Debris Count');
  accretionDiskFolder
    .add(config, 'debrisSpeed', 0, 5, 0.05)
    .name('Debris Speed');

  // ─── Planet ──────────────────────────────────────────
  const planetFolder = gui.addFolder('Planet');

  planetFolder
    .add(config, 'planetRadius', 4, 25, 1)
    .name('Radius (px)');
  const planetSpeedController = planetFolder
    .add(config, 'planetSpeed', 0, 5, 0.05)
    .name('Speed');

  // ─── Orbit ───────────────────────────────────────────
  const orbitFolder = gui.addFolder('Orbit');

  orbitFolder
    .add(config, 'orbitAxisX', -1, 1, 0.01)
    .name('Axis X');
  orbitFolder
    .add(config, 'orbitAxisY', -1, 1, 0.01)
    .name('Axis Y');
  orbitFolder
    .add(config, 'orbitScale', 0.5, 1.8, 0.01)
    .name('Scale');
  orbitFolder
    .add(config, 'orbitPerspective', 0.1, 1.2, 0.01)
    .name('Perspective');
  orbitFolder
    .add(config, 'orbitalPeriod', 3, 60, 0.5)
    .name('Orbital period (s)');

  // ─── Orbital Eccentricity ────────────────────────────
  const eccentricityFolder = gui.addFolder('Orbital Eccentricity');

  eccentricityFolder
    .add(config, 'baseEccentricity', 0, 0.9, 0.01)
    .name('Base eccentricity')
    .onChange((value: number) => {
      const maxAmplitude = Math.min(value, 0.99 - value);

      amplitudeController.max(maxAmplitude);

      if (config.eccentricityAmplitude ?? 0 > maxAmplitude) {
        config.eccentricityAmplitude = maxAmplitude;
        amplitudeController.updateDisplay();
      }
    });
  const amplitudeController = eccentricityFolder
    .add(config, 'eccentricityAmplitude', 0,
      Math.min(config.baseEccentricity ?? 0, 0.99 - (config.baseEccentricity ?? 0)),
      0.005,
    )
    .name('Variation amplitude');
  eccentricityFolder
    .add(config, 'eccentricityCycle', 1, 60, 0.5)
    .name('Cycle duration (s)');

  modeController.onChange((value: string) => {
    if (value === 'disintegration') {
      orbitFolder.hide();
      eccentricityFolder.hide();
      planetSpeedController.hide();
    } else {
      orbitFolder.show();
      eccentricityFolder.show();
      planetSpeedController.show();
    }
  });

  // ─── Reset Button ────────────────────────────────────
  gui
    .add({ reset() { gui.reset(); } }, 'reset')
    .name('Reset to default');

  return gui;
}
