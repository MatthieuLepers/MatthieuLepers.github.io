import { computed } from 'vue';

import { useSvgAnimation } from '../useSvgAnimation';
import { degreesToRadians, type Vector3 } from '../utils';
import type { IProps, Planet, ProjectedVector3 } from './i';

const FORWARD_SPEED = 120;

const PLANET_ORBIT_SAMPLE_COUNT = 120;

const PLANETS: Planet[] = [
  {
    id: 'planet-1',
    orbitRadius: 65,
    radius: 5,
    orbitalPeriod: 0.24,
    color: '#b8a18a',
    phase: 0,
  },
  {
    id: 'planet-2',
    orbitRadius: 105,
    radius: 8,
    orbitalPeriod: 0.62,
    color: '#e5c27a',
    phase: 1.2,
  },
  {
    id: 'planet-3',
    orbitRadius: 155,
    radius: 9,
    orbitalPeriod: 1,
    color: '#55aee8',
    phase: 2.4,
  },
  {
    id: 'planet-4',
    orbitRadius: 215,
    radius: 7,
    orbitalPeriod: 1.88,
    color: '#d88762',
    phase: 3.6,
  },
];

function interpolateDepthCrossing(a: ProjectedVector3, b: ProjectedVector3): ProjectedVector3 {
  const t = a.depth / (a.depth - b.depth);

  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    depth: 0,
  };
}

function splitPathByDepth(points: ProjectedVector3[]) {
  const background: ProjectedVector3[][] = [];
  const foreground: ProjectedVector3[][] = [];

  const getSide = (point: ProjectedVector3) => point.depth < 0 ? background : foreground;

  let currentSegment = [points[0]];
  let currentSide = getSide(points[0]);

  for (let index = 0; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];

    const nextSide = getSide(next);

    if (currentSide === nextSide) {
      currentSegment.push(next);
      continue;
    }

    const crossing = interpolateDepthCrossing(current, next);

    currentSegment.push(crossing);
    currentSide.push(currentSegment);

    currentSegment = [crossing, next];
    currentSide = nextSide;
  }

  currentSide.push(currentSegment);

  return {
    background,
    foreground,
  };
}

export function useSolarSystemAnimation(props: Required<IProps>) {
  const { elapsed, stars, center } = useSvgAnimation(props);

  const rotationMatrix = computed<Vector3>(() => ({
    x: degreesToRadians(props.rotationX),
    y: degreesToRadians(props.rotationY),
    z: degreesToRadians(props.rotationZ),
  }));

  const planetOrbits = computed(() => PLANETS.map((planet) => {
    const points = Array.from({ length: PLANET_ORBIT_SAMPLE_COUNT + 1 }, (_, index) => {
      const angle = (index / PLANET_ORBIT_SAMPLE_COUNT) * Math.PI * 2;

      return project3D({
        x: Math.cos(angle) * planet.orbitRadius,
        y: 0,
        z: Math.sin(angle) * planet.orbitRadius,
      });
    });

    return {
      id: planet.id,
      path: points
        .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
        .join(' '),
    };
  }));

  const planetTrails = computed(() => {
    if (!props.showTrails) return [];

    return PLANETS.map((planet) => {
      const trailDuration = 2 * (props.rotationSpeed > 0
        ? 1 / (planet.orbitalPeriod * props.rotationSpeed)
        : 8)
      ;

      const sampleCount = Math.max(100, Math.ceil(trailDuration * 60));

      const points = Array.from({ length: sampleCount + 1 }, (_, index) => {
        const time = elapsed.value - trailDuration * (1 - index / sampleCount);
        const position = getPlanetPosition(planet, time);
        position.y += FORWARD_SPEED * (time - elapsed.value);

        return project3D(position);
      });

      const start = points[0];
      const end = points[points.length - 1];

      const { background, foreground } = splitPathByDepth(points);

      const createPath = (segments: ReturnType<typeof splitPathByDepth>['background']) =>
        segments.map((segment) =>
          segment.map((point, index) =>
            `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
          ).join(' '),
        ).join(' ');

      return {
        id: planet.id,
        start,
        end,
        backgroundPath: createPath(background),
        foregroundPath: createPath(foreground),
      };
    });
  });

  const sunTrail = computed(() => {
    const trailDuration = 10;

    const start = project3D({
      x: 0,
      y: -FORWARD_SPEED * trailDuration,
      z: 0,
    });

    const end = project3D({ x: 0, y: 0, z: 0 });

    return {
      start,
      end,
      path: `M ${start.x} ${start.y} L ${end.x} ${end.y}`,
    };
  });

  const planetPositions = computed(() =>
    PLANETS
      .map((planet) => ({
        ...planet,
        ...project3D(getPlanetPosition(planet, elapsed.value)),
      }))
      .sort((a, b) => a.depth - b.depth),
  );

  const backgroundPlanets = computed(() => planetPositions.value.filter((planet) => planet.depth < 0));

  const foregroundPlanets = computed(() => planetPositions.value.filter((planet) => planet.depth >= 0));

  function project3D(point: Vector3): ProjectedVector3 {
    const { x, y, z } = rotationMatrix.value;

    // Rotation X
    const y1 = point.y * Math.cos(x) - point.z * Math.sin(x);
    const z1 = point.y * Math.sin(x) + point.z * Math.cos(x);

    // Rotation Y
    const x2 = point.x * Math.cos(y) + z1 * Math.sin(y);
    const z2 = -point.x * Math.sin(y) + z1 * Math.cos(y);

    // Rotation Z
    const x3 = x2 * Math.cos(z) - y1 * Math.sin(z);
    const y3 = x2 * Math.sin(z) + y1 * Math.cos(z);

    return {
      x: center.value.x + x3,
      y: center.value.y + y3,
      depth: z2,
    };
  }

  function getPlanetPosition(planet: Planet, time: number): Vector3 {
    const angle = (planet.phase + time * (1 / planet.orbitalPeriod) * props.rotationSpeed) * Math.PI * 2;

    return {
      x: Math.cos(angle) * planet.orbitRadius,
      y: 0,
      z: Math.sin(angle) * planet.orbitRadius,
    };
  }

  function getPlanetLightPosition(planet: Planet & ProjectedVector3) {
    const dx = center.value.x - planet.x;
    const dy = center.value.y - planet.y;

    const angle = Math.atan2(dy, dx);

    return {
      x: 50 + Math.cos(angle) * 35,
      y: 50 + Math.sin(angle) * 35,
    };
  }

  return {
    elapsed,
    stars,
    center,
    planetPositions,
    sunTrail,
    planetTrails,
    planetOrbits,
    backgroundPlanets,
    foregroundPlanets,
    getPlanetLightPosition,
  };
}
