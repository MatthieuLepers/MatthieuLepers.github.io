import { computed, ref, watch } from 'vue';

import { useSvgAnimation } from '../useSvgAnimation';
import {
  createSeededRandom,
  crossProduct,
  degreesToRadians,
  normalizeVector,
  type Vector3,
} from '../utils';
import type { ConeGeometry, IProps, JetParticle } from './i';

const JET_LENGTH = 1000;

const JET_RADIUS = 45;

function rotateVector(
  vector: Vector3,
  rotationX: number,
  rotationY: number,
  rotationZ: number,
): Vector3 {
  const x = degreesToRadians(rotationX);
  const y = degreesToRadians(rotationY);
  const z = degreesToRadians(rotationZ);

  // Rotation X
  const afterX = {
    x: vector.x,
    y: vector.y * Math.cos(x) - vector.z * Math.sin(x),
    z: vector.y * Math.sin(x) + vector.z * Math.cos(x),
  };

  // Rotation Y
  const afterY = {
    x: afterX.x * Math.cos(y) + afterX.z * Math.sin(y),
    y: afterX.y,
    z: -afterX.x * Math.sin(y) + afterX.z * Math.cos(y),
  };

  // Rotation Z
  return {
    x: afterY.x * Math.cos(z) - afterY.y * Math.sin(z),
    y: afterY.x * Math.sin(z) + afterY.y * Math.cos(z),
    z: afterY.z,
  };
}

function project3D(
  point: Vector3,
  scale = 1,
) {
  const cameraDistance = 100;
  const denominator = Math.max(100, cameraDistance - point.z);
  const perspectiveScale = cameraDistance / denominator;

  return {
    x: point.x * scale * perspectiveScale,
    y: point.y * scale * perspectiveScale,
    depth: point.z,
    scale: perspectiveScale,
  };
}

function rotateAroundY(
  vector: Vector3,
  angle: number,
): Vector3 {
  const radians = degreesToRadians(angle);
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);

  return {
    x: vector.x * cos + vector.z * sin,
    y: vector.y,
    z: -vector.x * sin + vector.z * cos,
  };
}

function createMagneticFieldLine(
  axis: Vector3,
  azimuth: number,
  radius: number,
  right: Vector3,
  up: Vector3,
): string {
  const normalizedAxis = normalizeVector(axis);

  const radial = {
    x: right.x * Math.cos(azimuth) + up.x * Math.sin(azimuth),
    y: right.y * Math.cos(azimuth) + up.y * Math.sin(azimuth),
    z: right.z * Math.cos(azimuth) + up.z * Math.sin(azimuth),
  };

  const points = Array.from({ length: 49 }, (_, index) => {
    const theta = 0.12 + (Math.PI - 0.24) * index / 48;

    // Équation d'une ligne de champ dipolaire
    const distance = radius * Math.sin(theta) ** 2;

    const point = {
      x: normalizedAxis.x * distance * Math.cos(theta)
        + radial.x * distance * Math.sin(theta),
      y: normalizedAxis.y * distance * Math.cos(theta)
        + radial.y * distance * Math.sin(theta),
      z: normalizedAxis.z * distance * Math.cos(theta)
        + radial.z * distance * Math.sin(theta),
    };

    return project3D(point);
  });

  return points.map((point, index) =>
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
  ).join(' ');
}

export function usePulsarAnimation(props: Required<IProps>) {
  const { elapsed, stars, center } = useSvgAnimation(props);
  const random = createSeededRandom(42);

  const jetParticles = ref<JetParticle[]>([]);
  const zoom = ref<number>(props.zoom);

  const baseMagneticAxis = normalizeVector({
    x: 0.25,
    y: -1,
    z: 0,
  });

  const baseRight = normalizeVector(crossProduct(baseMagneticAxis, { x: 0, y: 0, z: 1 }));
  const baseUp = normalizeVector(crossProduct(baseMagneticAxis, baseRight));

  const jetIntensity = computed(() => 0.8 + Math.sin(elapsed.value * 2.5) * 0.12 + Math.sin(elapsed.value * 4.1 + 0.8) * 0.04);

  const jetWidthPulse = computed(() => 1 + Math.sin(elapsed.value * 1.8) * 0.08);

  const jetSecondaryPulse = computed(() => 1 + Math.sin(elapsed.value * 3.2 + 1.2) * 0.035);

  const pulsarBasis = computed(() => ({
    axis: transformPulsarVector(baseMagneticAxis),
    right: transformPulsarVector(baseRight),
    up: transformPulsarVector(baseUp),
  }));

  const jetDirections = computed(() => {
    const north = pulsarBasis.value.axis;

    return {
      north,
      south: {
        x: -north.x,
        y: -north.y,
        z: -north.z,
      },
    };
  });

  const rotationAngle = computed(() => props.autoRotate ? elapsed.value * props.rotationSpeed * 360 / 10 : 0);

  const jetGeometry = computed(() => {
    const direction = jetDirections.value;

    const createJet = (axis: Vector3) => {
      return {
        outer: createConePath(axis, JET_LENGTH, 90 * jetWidthPulse.value * props.beamWidth),
        middle: createConePath(axis, JET_LENGTH, 35 * jetWidthPulse.value * props.beamWidth),
        core: createConePath(axis, JET_LENGTH, 12 * jetSecondaryPulse.value * props.beamWidth),
      };
    }

    return {
      north: createJet(direction.north),
      south: createJet(direction.south),
    };
  });

  const particleGeometry = computed(() => {
    const directions = [
      jetDirections.value.north,
      jetDirections.value.south,
    ];

    return directions.flatMap((direction, jetIndex) => {
      const axis = normalizeVector(direction);

      const { right, up } = pulsarBasis.value;

      return jetParticles.value.map((particle, index) => {
        const progress = (particle.phase + elapsed.value * 0.22 * particle.speed) % 1;

        const distance = 25 + progress * (JET_LENGTH - 25);
        const radialDistance = JET_RADIUS * props.beamWidth * (distance / JET_LENGTH) * particle.spread;

        const point = {
          x: axis.x * distance + (right.x * Math.cos(particle.angle) + up.x * Math.sin(particle.angle)) * radialDistance,
          y: axis.y * distance + (right.y * Math.cos(particle.angle) + up.y * Math.sin(particle.angle)) * radialDistance,
          z: axis.z * distance + (right.z * Math.cos(particle.angle) + up.z * Math.sin(particle.angle)) * radialDistance,
        };

        const projected = project3D(point);

        const fadeIn = Math.min(1, progress * 8);
        const fadeOut = Math.max(0, 1 - progress);

        return {
          id: `${jetIndex}-${index}`,
          x: projected.x,
          y: projected.y,
          radius: Math.max(0.5, particle.size * projected.scale),
          opacity: fadeIn * fadeOut * 0.85,
        };
      });
    });
  });

  const magneticFieldLines = computed(() => {
    if (!props.showMagneticFieldLines) return [];

    const basis = pulsarBasis.value;

    return Array.from({ length: 8 }, (_, index) => ({
      id: index,
      path: createMagneticFieldLine(basis.axis, index * Math.PI / 4, 250 + (index % 2) * 100, basis.right, basis.up),
    }));
  });

  function createJetParticles() {
    return Array.from({ length: props.particleCount }, () => ({
      phase: random(),
      speed: 0.7 + random() * 0.6,
      size: 0.5 + random() * 1,
      angle: random() * Math.PI * 2,
      spread: random() * 0.65,
    }));
  }

  function transformPulsarVector(vector: Vector3): Vector3 {
    return rotateVector(
      rotateAroundY(vector, rotationAngle.value),
      props.jetRotationX,
      props.jetRotationY,
      props.jetRotationZ,
    );
  }

  function createConePath(
    direction: Vector3,
    length: number,
    radius: number,
  ): ConeGeometry {
    const apex = project3D({ x: 0, y: 0, z: 0 });

    // Projection de l'extrémité du jet
    const baseCenter = project3D({
      x: direction.x * length,
      y: direction.y * length,
      z: direction.z * length,
    });

    // Direction du jet dans le plan SVG
    const dx = baseCenter.x - apex.x;
    const dy = baseCenter.y - apex.y;
    const distance = Math.hypot(dx, dy);

    // Perpendiculaire dans le plan SVG
    const perpendicular = {
      x: -dy / distance,
      y: dx / distance,
    };

    const left = {
      x: baseCenter.x + perpendicular.x * radius,
      y: baseCenter.y + perpendicular.y * radius,
    };

    const right = {
      x: baseCenter.x - perpendicular.x * radius,
      y: baseCenter.y - perpendicular.y * radius,
    };

    const path = [
      `M ${apex.x} ${apex.y}`,
      `L ${left.x} ${left.y}`,
      `L ${right.x} ${right.y}`,
      'Z',
    ].join(' ');

    return {
      path,
      edges: [
        `M ${apex.x} ${apex.y} L ${left.x} ${left.y}`,
        `M ${apex.x} ${apex.y} L ${right.x} ${right.y}`,
      ],
      baseCenter: {
        x: baseCenter.x,
        y: baseCenter.y,
      },
      endRadius: radius * 0.65,
      gradient: {
        x1: apex.x + center.value.x,
        y1: apex.y + center.value.y,
        x2: baseCenter.x + center.value.x,
        y2: baseCenter.y + center.value.y,
      },
    };
  }

  watch(() => props.particleCount, () => {
    jetParticles.value = createJetParticles();
  }, { immediate: true });

  watch(() => props.zoom, (val) => {
    zoom.value = val;
  });

  return {
    elapsed,
    stars,
    center,
    zoom,
    magneticFieldLines,
    jetGeometry,
    jetIntensity,
    particleGeometry,
  };
}
