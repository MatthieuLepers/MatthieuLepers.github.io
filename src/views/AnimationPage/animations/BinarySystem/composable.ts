
import { computed } from 'vue';

import { useSvgAnimation } from '../useSvgAnimation';
import {
 clamp01,
 degreesToRadians,
 interpolateColor,
 lerpValue,
 smoothstep01,
} from '../utils';
import type { IProps, Prominence, StellarProperties } from './i';

const SOLAR_REFERENCE = {
  radius: 18,
  temperature: 5778,
};

const STELLAR_SPECTRUM = [
  { temperature: 2400, color: '#ff3b20' },
  { temperature: 3700, color: '#ff8a45' },
  { temperature: 5200, color: '#ffd08a' },
  { temperature: 6000, color: '#fff1c4' },
  { temperature: 7500, color: '#ffffff' },
  { temperature: 10000, color: '#c9e2ff' },
  { temperature: 30000, color: '#8bb8ff' },
  { temperature: 40000, color: '#6f9dff' },
];

function solveKeplerEquation(
  meanAnomaly: number,
  eccentricity: number,
): number {
  let eccentricAnomaly = meanAnomaly;

  for (let i = 0; i < 8; i++) {
    eccentricAnomaly -= (
      eccentricAnomaly -
      eccentricity * Math.sin(eccentricAnomaly) -
      meanAnomaly
    ) / (
      1 - eccentricity * Math.cos(eccentricAnomaly)
    );
  }

  return eccentricAnomaly;
}

function getStellarColor(temperature: number): string {
  const spectrum = STELLAR_SPECTRUM;

  for (let i = 0; i < spectrum.length - 1; i++) {
    const current = spectrum[i];
    const next = spectrum[i + 1];

    if (
      temperature >= current.temperature &&
      temperature <= next.temperature
    ) {
      const progress =
        (temperature - current.temperature) /
        (next.temperature - current.temperature);

      return interpolateColor(
        current.color,
        next.color,
        progress,
      );
    }
  }

  return temperature < spectrum[0].temperature
    ? spectrum[0].color
    : spectrum[spectrum.length - 1].color;
}

function getStellarProperties(
  density: number,
  radius: number,
): StellarProperties {
  const relativeRadius = radius / SOLAR_REFERENCE.radius;

  const mass = density * Math.pow(relativeRadius, 3);

  // Approximation artistique : la température dépend de la masse relative.
  const temperature = Math.max(
    2400,
    Math.min(
      40000,
      SOLAR_REFERENCE.temperature * Math.pow(mass, 0.45),
    ),
  );

  return {
    mass,
    temperature,
    color: getStellarColor(temperature),
  };
}

function createProminences(
  count: number,
  activity: number,
): Prominence[] {
  const normalizedActivity = clamp01(activity);

  return Array.from({ length: count }, () => {
    const duration = 2 + Math.random() * 2.5;

    const restDuration =
      lerpValue(20, 5, normalizedActivity) +
      Math.random() * lerpValue(15, 4, normalizedActivity);

    return {
      angle: Math.random() * 360,
      height: 0.7 + Math.random() * 0.8,
      width: 0.5 + Math.random() * 0.5,
      delay: Math.random() * 8,
      duration,
      cycleDuration: duration + restDuration,
    };
  });
}

export function useBinarySystemAnimation(
  props: Required<IProps>,
) {
  const { elapsed, stars, center } = useSvgAnimation(props);

  // Masses relatives : densité × volume sphérique
  const starAMass = computed(() => props.starADensity * Math.pow(props.starARadius, 3));
  const starBMass = computed(() => props.starBDensity * Math.pow(props.starBRadius, 3));
  const totalMass = computed(() => starAMass.value + starBMass.value);

  const orbitalPositions = computed(() => {
    const eccentricity = clamp01(props.orbitEccentricity / 0.9) * 0.9;
    const meanAnomaly = elapsed.value * props.orbitalSpeed;
    const eccentricAnomaly = solveKeplerEquation(meanAnomaly, eccentricity);

    // Position dans le plan orbital
    const orbitalX = props.orbitRadius * (Math.cos(eccentricAnomaly) - eccentricity);
    const orbitalY = props.orbitRadius * Math.sqrt(1 - eccentricity ** 2) * Math.sin(eccentricAnomaly);
    const inclination = degreesToRadians(props.orbitalInclination);
    const rotation = degreesToRadians(props.orbitalRotation);

    // Rotation dans le plan orbital
    const rotatedX = orbitalX * Math.cos(rotation) - orbitalY * Math.sin(rotation);
    const rotatedY = orbitalX * Math.sin(rotation) + orbitalY * Math.cos(rotation);

    // Répartition des distances autour du barycentre
    const ratioA = starBMass.value / totalMass.value;
    const ratioB = starAMass.value / totalMass.value;

    // Coordonnées 3D avant projection
    const positionA3D = {
      x: rotatedX * ratioA,
      y: rotatedY * Math.cos(inclination) * ratioA,
      z: rotatedY * Math.sin(inclination) * ratioA,
    };

    const positionB3D = {
      x: -rotatedX * ratioB,
      y: -rotatedY * Math.cos(inclination) * ratioB,
      z: -rotatedY * Math.sin(inclination) * ratioB,
    };

    // Perspective
    const perspective = clamp01(props.orbitalPerspective);
    const cameraDistance = Math.max(1, props.orbitRadius * (4 - perspective * 2.5));

    const projectPosition = (position: typeof positionA3D) => {
      const scale = cameraDistance / (cameraDistance - position.z);

      return {
        x: center.value.x + position.x * scale * props.zoom,
        y: center.value.y + position.y * scale * props.zoom,
        scale,
        depth: position.z,
      };
    };

    return {
      starA: projectPosition(positionA3D),
      starB: projectPosition(positionB3D),
    };
  });

  const orbitalPaths = computed(() => {
    const eccentricity = clamp01(props.orbitEccentricity / 0.9) * 0.9;
    const inclination = degreesToRadians(props.orbitalInclination);
    const rotation = degreesToRadians(props.orbitalRotation);
    const perspective = clamp01(props.orbitalPerspective);
    const cameraDistance = Math.max(1, props.orbitRadius * (4 - perspective * 2.5));

    const ratios = {
      starA: starBMass.value / totalMass.value,
      starB: starAMass.value / totalMass.value,
    };

    const createPath = (ratio: number, direction: number) => {
      const points: string[] = [];
      const segments = 180;

      for (let i = 0; i <= segments; i++) {
        const eccentricAnomaly = (i / segments) * Math.PI * 2;

        const orbitalX = props.orbitRadius * (Math.cos(eccentricAnomaly) - eccentricity);
        const orbitalY = props.orbitRadius * Math.sqrt(1 - eccentricity ** 2) * Math.sin(eccentricAnomaly);

        const rotatedX = orbitalX * Math.cos(rotation) - orbitalY * Math.sin(rotation);
        const rotatedY = orbitalX * Math.sin(rotation) + orbitalY * Math.cos(rotation);

        const x = rotatedX * ratio * direction;
        const y = rotatedY * Math.cos(inclination) * ratio * direction;
        const z = rotatedY * Math.sin(inclination) * ratio * direction;

        const scale = cameraDistance / (cameraDistance - z);

        const projectedX = center.value.x + x * scale * props.zoom;
        const projectedY = center.value.y + y * scale * props.zoom;

        points.push(`${i === 0 ? 'M' : 'L'} ${projectedX} ${projectedY}`);
      }

      return points.join(' ') + ' Z';
    };

    return {
      starA: createPath(ratios.starA, 1),
      starB: createPath(ratios.starB, -1),
    };
  });

  const starAProperties = computed(() => getStellarProperties(props.starADensity, props.starARadius));

  const starBProperties = computed(() => getStellarProperties(props.starBDensity, props.starBRadius));

  const orderedStars = computed(() => {
    const { starA, starB } = orbitalPositions.value;

    const stars = [
      {
        id: 'starA',
        position: starA,
        radius: props.starARadius,
        properties: starAProperties.value,
        depth: starA.depth,
        scale: starA.scale,
      },
      {
        id: 'starB',
        position: starB,
        radius: props.starBRadius,
        properties: starBProperties.value,
        depth: starB.depth,
        scale: starB.scale,
      },
    ];

    return stars
      .sort((a, b) => a.depth - b.depth)
      .map((star, index) => ({
        ...star,
        haloOpacity: index === 0 ? 0.25 : 0.4,
      }))
    ;
  });

  const starAProminences = createProminences(4, props.starAActivity);
  const starBProminences = createProminences(3, props.starBActivity);

  function getAnimatedProminences(prominences: Prominence[]) {
    return prominences.map((prominence) => {
      const cycleTime = (elapsed.value + prominence.delay) % prominence.cycleDuration;

      if (cycleTime >= prominence.duration) {
        return {
          ...prominence,
          growth: 0,
          opacity: 0,
        };
      }

      const progress = cycleTime / prominence.duration;
      const growth = Math.sin(progress * Math.PI);

      const fadeIn = smoothstep01(clamp01(progress / 0.18));
      const fadeOut = smoothstep01(clamp01((1 - progress) / 0.22));

      return {
        ...prominence,
        growth,
        opacity: fadeIn * fadeOut,
      };
    });
  }

  return {
    elapsed,
    stars,
    starAProperties,
    starAProminences,
    starBProperties,
    starBProminences,
    orbitalPaths,
    orderedStars,
    getAnimatedProminences,
  };
}
