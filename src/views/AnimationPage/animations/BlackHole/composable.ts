import {
 computed, type EmitFn,
onBeforeMount, onMounted, ref,
watch
} from 'vue';

import { useSvgAnimation } from '../useSvgAnimation';
import {
 clamp01,
 createSeededRandom,
 interpolateColor,
 lerpValue,
 smoothstep01,
} from '../utils';
import type {
 AnimationPhase,
 Debris,
 DiskRing,
 IEmits,
 IProps,
 LensingArc,
 OrbitPosition,
} from './i';

const ANIMATION_TIMING = {
  // Durée totale
  duration: 14,
  recenterDuration: 1.5,

  // Phases
  phase: {
    intro: 0,
    orbit: 1.5,
    approach: 5.5,
    deformation: 7,
    disintegration: 8.5,
    accretion: 10.5,
    verdict: 12,
  },

  // Trajectoire de la planète
  entranceDuration: 2.5,
  captureStart: 2.5,
  captureDuration: 5.5,
  disruptionStart: 7,
  disruptionDuration: 2,

  // Apparence de la planète
  deformationStart: 7,
  deformationDuration: 1.5,
  disappearanceStart: 11,
  disappearanceDuration: 1.5,

  // Fragments planétaires
  fragmentSpawnStart: 8.5,
  fragmentSpawnSpread: 0.9,
  fragmentTransitDuration: 3.1,
  fragmentColorTransitionDuration: 4,
  fragmentFadeInDuration: 0.25,
};

const DISINTEGRATION_PHASES: { time: number; phase: AnimationPhase }[] = [
  { time: ANIMATION_TIMING.phase.intro, phase: 'intro' },
  { time: ANIMATION_TIMING.phase.orbit, phase: 'orbit' },
  { time: ANIMATION_TIMING.phase.approach, phase: 'approach' },
  { time: ANIMATION_TIMING.phase.deformation, phase: 'tidal-deformation' },
  { time: ANIMATION_TIMING.phase.disintegration, phase: 'disintegration' },
  { time: ANIMATION_TIMING.phase.accretion, phase: 'accretion' },
  { time: ANIMATION_TIMING.phase.verdict, phase: 'verdict' },
];

const ORBIT_PHASES: { time: number; phase: AnimationPhase }[] = [
  { time: ANIMATION_TIMING.phase.intro, phase: 'intro' },
  { time: ANIMATION_TIMING.phase.orbit, phase: 'orbit' },
  { time: ANIMATION_TIMING.phase.verdict, phase: 'verdict' },
];

export function useBlackHoleAnimation(
  props: Required<IProps>,
  emit: EmitFn<IEmits>,
) {
  const {
    elapsed,
    startTime,
    stars,
  } = useSvgAnimation(props, animate);

  const position = ref<OrbitPosition>({
    x: 0,
    y: 0,
    angle: 0,
    depth: 0,
  });

  const orbit = ref({
    centerX: 0,
    centerY: 0,
    rotation: 0,
    semiMajorAxis: 0,
    semiMinorAxis: 0,
  });

  const debris = ref<Debris[]>([]);
  const diskRings = ref<DiskRing[]>([]);
  const lensingArcs = ref<LensingArc[]>([]);

  let lastPhase: AnimationPhase | null = null;
  let finishedEmitted = false;

  const blackHole = computed(() => {
    const progress = props.mode === 'disintegration'
      ? smoothstep01((elapsed.value - ANIMATION_TIMING.duration) / ANIMATION_TIMING.recenterDuration)
      : 0
    ;

    return {
      x: lerpValue(props.animationWidth * props.blackHoleX, props.animationWidth * 0.5, progress),
      y: lerpValue(props.animationHeight * props.blackHoleY, props.animationHeight * 0.5, progress),
      radius: lerpValue(props.blackHoleRadius, 120, progress),
    };
  });

  const diskPulse = computed(() => Math.sin(elapsed.value / 0.7) * 0.025);

  const planetDeformation = computed(() => {
    if (props.mode !== 'disintegration') return 0;

    return smoothstep01((elapsed.value - ANIMATION_TIMING.deformationStart) / ANIMATION_TIMING.deformationDuration);
  });

  const planetOpacity = computed(() => {
    if (props.mode !== 'disintegration') return 1;

    return 1 - smoothstep01((elapsed.value - ANIMATION_TIMING.disappearanceStart) / ANIMATION_TIMING.disappearanceDuration);
  });

  function createDiskRings() {
    return Array.from({ length: 5 }, (_, index) => ({
      id: index,
      radius: blackHole.value.radius * (1.45 + index * 0.27),
      thickness: blackHole.value.radius * (0.12 + diskPulse.value * 0.015),
    }));
  }

  function createLensingArcs() {
    return Array.from({ length: 3 }, (_, index) => ({
      id: index,
      radius: blackHole.value.radius * (1.35 + index * 0.2),
      thickness: 1.5,
      opacity: 0.23 - index * 0.05,
      glowOpacity: (0.23 - index * 0.05) / 2,
    }));
  }

  function getHalfEllipsePath(
    radius: number,
    thickness: number,
    half: 'back' | 'front',
    inclination = props.diskInclination,
  ): string {
    const outerX = radius;
    const outerY = radius * inclination;

    const innerX = radius - thickness;
    const innerY = innerX * inclination;

    const sweep = half === 'back' ? 1 : 0;
    const reverseSweep = half === 'back' ? 0 : 1;

    return [
      `M ${-outerX} 0`,
      `A ${outerX} ${outerY} 0 0 ${sweep} ${outerX} 0`,
      `L ${innerX} 0`,
      `A ${innerX} ${innerY} 0 0 ${reverseSweep} ${-innerX} 0`,
      'Z',
    ].join(' ');
  }

  function createDebris(): Debris[] {
    const random = createSeededRandom(123);

    // Débris orbitaux habituels
    const orbitalDebris: Debris[] = Array.from({ length: props.debrisCount }, (_, id) => {
      const radius = blackHole.value.radius * (1.2 + random() * 1.65);

      return {
        id,
        type: 'orbital',
        radius,
        phase: random() * Math.PI * 2,
        angularSpeed: Math.sqrt((blackHole.value.radius * 2) / radius),
        width: 3 + random() * 7,
        height: 1 + random() * 2.5,
        rotationOffset: random() * 30 - 15,
        baseOpacity: 0.35 + random() * 0.55,
        x: 0,
        y: 0,
        rotation: 0,
        opacity: 0,
        color: '#f5a66b',
      };
    });

    // Fragments issus de la planète
    const fragmentRandom = createSeededRandom(9876);
    const fragmentCount = 65;

    const planetPosition = getDisintegrationPosition(ANIMATION_TIMING.fragmentSpawnStart);

    const planetFragments: Debris[] = Array.from({ length: fragmentCount }, (_, index) => {
      const id = props.debrisCount + index;
      const angle = fragmentRandom() * Math.PI * 2;
      const distance = props.planetRadius * (0.3 + fragmentRandom() * 0.8);
      const radius = blackHole.value.radius * (1.2 + fragmentRandom() * 1.65);

      return {
        id,
        type: 'planet-fragment',

        // Orbite cible après la phase de transition
        radius,
        phase: fragmentRandom() * Math.PI * 2,
        angularSpeed: Math.sqrt((blackHole.value.radius * 2) / radius),

        width: 2 + fragmentRandom() * 4,
        height: 1 + fragmentRandom() * 2,
        rotationOffset: fragmentRandom() * 360,
        baseOpacity: 0.7 + fragmentRandom() * 0.3,

        // Position initiale autour de la planète
        startX: planetPosition.x + Math.cos(angle) * distance,
        startY: planetPosition.y + Math.sin(angle) * distance,
        startAngle: angle,

        // Décalage d'apparition après 8 500 ms
        spawnDelay: fragmentRandom() * ANIMATION_TIMING.fragmentSpawnSpread,
        fragmentSize: 0.6 + fragmentRandom() * 0.8,

        x: 0,
        y: 0,
        rotation: 0,
        opacity: 0,
        color: '#ffd19a',
      };
    });

    return [...orbitalDebris, ...planetFragments];
  }

  function getDisintegrationPosition(time: number): OrbitPosition {
    const { x: cx, y: cy, radius } = blackHole.value;

    const rx = Math.min(props.animationWidth * 0.32, props.animationHeight * 0.75);
    const ry = props.animationHeight * 0.24;

    const entranceProgress = clamp01(time / ANIMATION_TIMING.entranceDuration);
    const captureProgress = smoothstep01((time - ANIMATION_TIMING.captureStart) / ANIMATION_TIMING.captureDuration);

    const angularProgress = 0.65 * captureProgress + 0.35 * captureProgress ** 2;

    const totalRevolutions = 3.2;
    const angle = Math.PI + angularProgress * Math.PI * 2 * totalRevolutions;

    const eccentricity = lerpValue(0.15, 0.58, smoothstep01(captureProgress));

    const semiMajorAxis = Math.exp(-2.2 * captureProgress);

    const orbitalRadius = semiMajorAxis * (1 - eccentricity * Math.cos(angle)) / (1 + eccentricity);

    const precession = 0.045 * Math.sin(angle * 0.5) * captureProgress;

    const finalAngle = angle + precession;

    const orbitalX = cx + Math.cos(finalAngle) * rx * orbitalRadius;
    const orbitalY = cy + Math.sin(finalAngle) * ry * orbitalRadius;

    // Trajectoire d'entrée : interpolation de Hermite
    const t = entranceProgress;
    const t2 = t * t;
    const t3 = t2 * t;

    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;

    const startX = -40;
    const startY = cy + ry * 0.65;

    const tangentX = -Math.sin(finalAngle) * rx;
    const tangentY = Math.cos(finalAngle) * ry;

    const handleLength = Math.min(props.animationWidth * 0.35, 250);

    let x = h00 * startX + h10 * handleLength * 1.5 + h01 * orbitalX + h11 * tangentX * 0.8;

    let y = h00 * startY + h10 * props.animationHeight * 0.15 + h01 * orbitalY + h11 * tangentY * 0.8;

    // Capture progressive vers l'horizon
    const disruptionProgress = smoothstep01((time - ANIMATION_TIMING.disruptionStart) / ANIMATION_TIMING.disruptionDuration);

    const approachAngle = Math.atan2(y - cy, x - cx);
    const visibleRadius = radius * 1.9;

    const finalX = cx + Math.cos(approachAngle) * visibleRadius;
    const finalY = cy + Math.sin(approachAngle) * visibleRadius * 0.29;

    x = lerpValue(x, finalX, disruptionProgress);
    y = lerpValue(y, finalY, disruptionProgress);

    return {
      x,
      y,
      angle: Math.atan2(tangentY, tangentX),
      depth: Math.sin(finalAngle),
    };
  }

  function getOrbitalPosition(time: number): OrbitPosition {
    const { x: cx, y: cy, radius } = blackHole.value;

    const eccentricity = props.baseEccentricity + Math.sin((time / props.eccentricityCycle) * Math.PI * 2) * props.eccentricityAmplitude;
    const maxEccentricity = props.baseEccentricity + props.eccentricityAmplitude;

    const semiMajorAxis = Math.max(Math.min(props.animationWidth * 0.32, props.animationHeight * 0.72), (radius * 1.5) / (1 - maxEccentricity)) * props.orbitScale;
    const semiMinorAxis = semiMajorAxis * Math.sqrt(1 - eccentricity ** 2) * props.orbitPerspective;

    const axisAngle = Math.atan2(props.orbitAxisY, props.orbitAxisX,);
    const axisX = Math.cos(axisAngle);
    const axisY = Math.sin(axisAngle);

    const minorX = -axisY;
    const minorY = axisX;

    const meanAnomaly = (time * props.planetSpeed / props.orbitalPeriod) * Math.PI * 2;

    let eccentricAnomaly = meanAnomaly;

    for (let i = 0; i < 8; i += 1) {
      eccentricAnomaly -=
        (
          eccentricAnomaly -
          eccentricity * Math.sin(eccentricAnomaly) -
          meanAnomaly
        ) / (1 - eccentricity * Math.cos(eccentricAnomaly));
    }

    const cosE = Math.cos(eccentricAnomaly);
    const sinE = Math.sin(eccentricAnomaly);

    const majorPosition = semiMajorAxis * (cosE - eccentricity);
    const minorPosition = semiMinorAxis * sinE;

    const x = cx + majorPosition * axisX + minorPosition * minorX;

    const y = cy + majorPosition * axisY + minorPosition * minorY;

    const velocityX = -semiMajorAxis * sinE * axisX + semiMinorAxis * cosE * minorX;

    const velocityY = -semiMajorAxis * sinE * axisY + semiMinorAxis * cosE * minorY;

    orbit.value = {
      centerX: cx - semiMajorAxis * eccentricity * axisX,
      centerY: cy - semiMajorAxis * eccentricity * axisY,
      rotation: (axisAngle * 180) / Math.PI,
      semiMajorAxis,
      semiMinorAxis,
    };

    return {
      x,
      y,
      angle: Math.atan2(velocityY, velocityX),
      depth: sinE,
    };
  }

  function updateDebris(time: number) {
    const { x: cx, y: cy, radius } = blackHole.value;

    debris.value = debris.value.map((fragment) => {
      // ─── Fragments issus de la planète ────────────────
      if (fragment.type === 'planet-fragment') {
        if (props.mode !== 'disintegration') {
          return { ...fragment, opacity: 0 };
        }

        const spawnTime = ANIMATION_TIMING.fragmentSpawnStart + (fragment.spawnDelay ?? 0);

        const progress = smoothstep01((time - spawnTime) / ANIMATION_TIMING.fragmentTransitDuration);

        if (time < spawnTime) {
          return {
            ...fragment,
            opacity: 0,
          };
        }

        // Position orbitale cible
        const angle = fragment.phase + time * fragment.angularSpeed * props.debrisSpeed;

        const targetX = cx + Math.cos(angle) * fragment.radius;
        const targetY = cy + Math.sin(angle) * fragment.radius * props.diskInclination;

        // Trajectoire depuis la planète vers le disque
        const x = lerpValue(fragment.startX ?? targetX, targetX, progress);

        const y = lerpValue(fragment.startY ?? targetY, targetY, progress);

        const tangentX = -Math.sin(angle);
        const tangentY = Math.cos(angle) * props.diskInclination;

        const rotation = Math.atan2(tangentY, tangentX) * (180 / Math.PI) + fragment.rotationOffset;

        // Couleur initiale selon le côté du fragment
        const startColor = Math.cos(fragment.startAngle ?? 0) >= 0
          ? '#70c8ee'
          : '#a66a45';

        // Couleur finale selon la profondeur orbitale
        const depth = Math.sin(angle);

        const targetColor = depth < 0
          ? '#bd7045'
          : '#ffd19a';

        const colorProgress = smoothstep01((time - spawnTime) / ANIMATION_TIMING.fragmentColorTransitionDuration);

        const color = interpolateColor(startColor, targetColor, colorProgress);

        const distance = Math.hypot(x - cx, y - cy);

        const visibility = depth < 0
          ? smoothstep01((distance - radius * 0.95) / (radius * 0.25))
          : 1;

        const depthBrightness = 0.55 + Math.max(0, depth) * 0.45;

        const fadeIn = smoothstep01((time - spawnTime) / ANIMATION_TIMING.fragmentFadeInDuration);

        return {
          ...fragment,
          x,
          y,
          rotation,
          color,
          opacity: fragment.baseOpacity * depthBrightness * visibility * fadeIn,
        };
      }

      // ─── Débris orbitaux classiques ───────────────────
      const angle = fragment.phase + time * fragment.angularSpeed * props.debrisSpeed;

      const x = cx + Math.cos(angle) * fragment.radius;
      const y = cy + Math.sin(angle) * fragment.radius * props.diskInclination;

      const tangentX = -Math.sin(angle);
      const tangentY = Math.cos(angle) * props.diskInclination;

      const rotation = Math.atan2(tangentY, tangentX) * (180 / Math.PI) + fragment.rotationOffset;

      const depth = Math.sin(angle);
      const distance = Math.hypot(x - cx, y - cy);

      const visibility = depth < 0
        ? smoothstep01((distance - radius * 0.95) / (radius * 0.25))
        : 1;

      const depthBrightness = 0.55 + Math.max(0, depth) * 0.45;

      return {
        ...fragment,
        x,
        y,
        rotation,
        opacity: fragment.baseOpacity * depthBrightness * visibility,
        color: depth < 0 ? '#bd7045' : '#ffd19a',
      };
    });
  }

  function animate() {
    const time = elapsed.value;

    position.value = props.mode === 'disintegration'
      ? getDisintegrationPosition(time)
      : getOrbitalPosition(time)
    ;

    updateDebris(time);

    const phases = props.mode === 'disintegration'
      ? DISINTEGRATION_PHASES
      : ORBIT_PHASES
    ;

    const currentPhase = [...phases]
      .reverse()
      .find((entry) => time >= entry.time)?.phase;

    if (currentPhase && currentPhase !== lastPhase) {
      lastPhase = currentPhase;
      emit('phase', currentPhase);
    }

    if (time >= ANIMATION_TIMING.duration && !finishedEmitted) {
      finishedEmitted = true;
      emit('finished');
    }
  }

  function replay() {
    startTime.value = null;
    elapsed.value = 0;
    lastPhase = null;
    finishedEmitted = false;

    debris.value = createDebris();
  }

  onMounted(replay);

  onBeforeMount(() => {
    diskRings.value = createDiskRings();
    lensingArcs.value = createLensingArcs();
  });

  watch(() => props.mode, () => {
    replay();
  });

  watch(() => blackHole.value.radius, () => {
    debris.value = createDebris();
    diskRings.value = createDiskRings();
    lensingArcs.value = createLensingArcs();
  });

  watch(() => props.debrisCount, () => {
    debris.value = createDebris();
  });

  return {
    elapsed,
    stars,
    blackHole,
    diskPulse,
    diskRings,
    lensingArcs,
    orbit,
    position,
    planetOpacity,
    planetDeformation,
    debris,
    getHalfEllipsePath,
    replay,
  };
}
