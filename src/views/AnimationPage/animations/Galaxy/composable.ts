import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  watchEffect,
} from 'vue';
import { onBeforeRouteLeave } from 'vue-router';

import { useSvgAnimation } from '../useSvgAnimation';
import {
  createSeededRandom,
  degreesToRadians,
  type ProjectedPoint,
  type Vector3,
} from '../utils';
import type {
 GalaxyCoreStar,
 GalaxyHaloStar,
 GalaxyNucleusStar,
 GalaxyStar,
 IProps,
} from './i';

const STAR_COLORS = [
  '#ffffff',
  '#c5dfff',
  '#a8c9ff',
  '#ffe0a3',
  '#ffd1b0',
];

function getSpiralGeometry(progress: number, armAngle: number) {
  const angle = armAngle + progress * Math.PI * 4;

  const baseRadius = 25 + progress * 190;
  const radialWave = Math.sin(progress * Math.PI * 8 + armAngle) * 3 + Math.sin(progress * Math.PI * 17 + armAngle * 2) * 1.5;
  const radius = baseRadius + radialWave;

  const widthVariation = Math.sin(progress * Math.PI * 6 + armAngle) * 2.5 + Math.sin(progress * Math.PI * 13 + armAngle * 2) * 1.2;
  const width = Math.max(3, 5 + progress * 15 + widthVariation);

  return {
    angle,
    radius,
    width,
    opacity: 0.22 - progress * 0.16,
  };
}

export function useGalaxyAnimation(props: Required<IProps>) {
  const { elapsed, stars } = useSvgAnimation(props);
  const spinAngle = ref(0);
  const isVisible = ref(true);
  const accumulatedSpinAngle = ref(0);
  let lastElapsed = 0;

  const center = computed(() => ({
    x: props.animationWidth * props.translationX,
    y: props.animationHeight * props.translationY,
  }));

  const shouldRotate = computed(() => props.autoRotate && isVisible.value);

  const galaxyStars = computed<GalaxyStar[]>(() => {
    const random = createSeededRandom(42);
    const starsPerArm = Math.round(100 + ((props.starPopulation - 10) / 340) * 900);

    const stars: GalaxyStar[] = [];

    for (let arm = 0; arm < props.armCount; arm += 1) {
      const armAngle = (arm / props.armCount) * Math.PI * 2;

      for (let index = 0; index < starsPerArm; index += 1) {
        const progress = random();
        const { angle, radius } = getSpiralGeometry(progress, armAngle);
        // Variation locale de densité
        const clusterFactor = Math.pow(random(), 0.65);
        const clusterSpread = (random() - 0.5) * 0.12;

        const clusteredAngle = angle + clusterSpread * clusterFactor;

        const radialSpread = (random() - 0.5) * (12 + progress * 35);
        const angularSpread = (random() - 0.5) * (0.08 + progress * 0.22);

        const finalRadius = radius + radialSpread;
        const finalAngle = clusteredAngle + angularSpread;

        stars.push({
          id: stars.length,
          position: {
            x: Math.cos(finalAngle) * finalRadius,
            y: (random() - 0.5) * 12,
            z: Math.sin(finalAngle) * finalRadius,
          },
          size: 0.7 + random() * 1.3,
          brightness: Math.min(1, 0.2 + random() * 0.45 + clusterFactor * 0.5),
          color: STAR_COLORS[Math.floor(random() * STAR_COLORS.length)],
          phase: random() * Math.PI * 2,
          twinkleSpeed: 0.5 + random() * 1.5,
          hasGlow: random() < 0.025,
        });
      }
    }

    return stars;
  });

  const spiralArms = computed(() => {
    const segmentCount = 80;

    return Array.from({ length: props.armCount }, (_, arm) => {
      const armAngle = (arm / props.armCount) * Math.PI * 2;

      const points = Array.from({ length: segmentCount + 1 }, (_, index) => {
        const progress = index / segmentCount;
        const { angle, radius } = getSpiralGeometry(progress, armAngle);

        return project3D({
          x: Math.cos(angle) * radius,
          y: 0,
          z: Math.sin(angle) * radius,
        });
      });

      return {
        id: arm,
        segments: points
          .slice(0, -1)
          .map((point, index) => {
            const nextPoint = points[index + 1];
            const progress = index / segmentCount;
            const { width, opacity } = getSpiralGeometry(progress, armAngle);

            return {
              id: index,
              path: `M ${point.x} ${point.y} L ${nextPoint.x} ${nextPoint.y}`,
              width,
              opacity,
            };
          }),
      };
    });
  });

  const coreStars = computed<GalaxyCoreStar[]>(() => {
    const random = createSeededRandom(123);
    const count = 350;

    return Array.from({ length: count }, (_, index) => {
      const angle = random() * Math.PI * 2;

      // Distribution concentrée vers le centre
      const radius = Math.pow(random(), 1.8) * 48;

      // Bulbe aplati dans l'axe vertical
      const height = (random() - 0.5) * 22;

      return {
        id: index,
        position: {
          x: Math.cos(angle) * radius,
          y: height,
          z: Math.sin(angle) * radius,
        },
        size: 0.6 + random() * 1.8,
        brightness: 0.3 + random() * 0.7,
        phase: random() * Math.PI * 2,
        twinkleSpeed: 0.5 + random() * 1.5,
      };
    });
  });

  const haloStars = computed<GalaxyHaloStar[]>(() => {
    const random = createSeededRandom(456);
    const count = 500;

    return Array.from({ length: count }, (_, index) => {
      const angle = random() * Math.PI * 2;
      const radius = Math.pow(random(), 1.2) * 90;

      return {
        id: index,
        position: {
          x: Math.cos(angle) * radius,
          y: (random() - 0.5) * 35,
          z: Math.sin(angle) * radius,
        },
        size: 1 + random() * 2,
        brightness: 0.2 + random() * 0.48,
        phase: random() * Math.PI * 2,
        twinkleSpeed: 0.5 + random() * 1.5,
      };
    });
  });

  const projectedHaloStars = computed(() => haloStars.value
    .map((star) => ({
      ...star,
      ...project3D(star.position),
    }))
    .sort((a, b) => a.depth - b.depth));

  const nucleusStars = computed<GalaxyNucleusStar[]>(() => {
    const random = createSeededRandom(789);
    const count = 180;

    return Array.from({ length: count }, (_, index) => {
      const angle = random() * Math.PI * 2;
      const radius = Math.pow(random(), 2.5) * 12;

      return {
        id: index,
        position: {
          x: Math.cos(angle) * radius,
          y: (random() - 0.5) * 8,
          z: Math.sin(angle) * radius,
        },
        size: 0.8 + random() * 2,
        brightness: 0.5 + random() * 0.5,
        phase: random() * Math.PI * 2,
        twinkleSpeed: 0.5 + random() * 1.5,
      };
    });
  });

  const projectedNucleusStars = computed(() =>
    nucleusStars.value
      .map((star) => ({
        ...star,
        ...project3D(star.position),
      }))
      .sort((a, b) => a.depth - b.depth),
  );

  const rotationMatrix = computed<Vector3>(() => ({
    x: degreesToRadians(props.rotationX),
    y: degreesToRadians(props.rotationY),
    z: degreesToRadians(props.rotationZ),
  }));

  const projectedStars = computed(() =>
    galaxyStars.value
      .map((star) => ({
        ...star,
        ...project3D(star.position),
      }))
      .sort((a, b) => a.depth - b.depth),
  );

  const projectedCoreStars = computed(() => coreStars.value
    .map((star) => ({
      ...star,
      ...project3D(star.position),
    }))
    .sort((a, b) => a.depth - b.depth));

  function getTwinkleOpacity(
    brightness: number,
    phase: number,
    speed: number,
    amplitude: number,
  ) {
    const twinkle = Math.sin(elapsed.value * speed + phase);

    return brightness * (1 - amplitude + amplitude * (0.5 + twinkle * 0.5));
  }

  function project3D(point: Vector3): ProjectedPoint {
    const { x, y, z } = rotationMatrix.value;

    const localX =
      point.x * Math.cos(spinAngle.value) +
      point.z * Math.sin(spinAngle.value);

    const localZ =
      -point.x * Math.sin(spinAngle.value) +
      point.z * Math.cos(spinAngle.value);

    // Rotation X (vue)
    const y1 = point.y * Math.cos(x) - localZ * Math.sin(x);
    const z1 = point.y * Math.sin(x) + localZ * Math.cos(x);

    // Rotation Y (vue)
    const x2 = localX * Math.cos(y) + z1 * Math.sin(y);
    const z2 = -localX * Math.sin(y) + z1 * Math.cos(y);

    // Rotation Z (vue)
    const x3 = x2 * Math.cos(z) - y1 * Math.sin(z);
    const y3 = x2 * Math.sin(z) + y1 * Math.cos(z);

    return {
      x: center.value.x + x3 * props.zoom,
      y: center.value.y + y3 * props.zoom,
      depth: z2,
    };
  }

  watch(shouldRotate, (enabled) => {
    if (enabled) {
      lastElapsed = elapsed.value;
    }
  });

  watchEffect(() => {
    if (!shouldRotate.value) return;

    spinAngle.value = accumulatedSpinAngle.value + (elapsed.value - lastElapsed) * props.rotationSpeed * Math.PI / 180;
  });

  function handleVisibilityChange() {
    isVisible.value = !document.hidden;
  }

  onMounted(() => {
    document.addEventListener('visibilitychange', handleVisibilityChange);
  });

  onBeforeUnmount(() => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  });

  onBeforeRouteLeave(() => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  });

  return {
    elapsed,
    stars,
    center,
    spiralArms,
    projectedStars,
    projectedHaloStars,
    projectedCoreStars,
    projectedNucleusStars,
    rotationMatrix,
    getTwinkleOpacity,
    project3D,
  };
}
