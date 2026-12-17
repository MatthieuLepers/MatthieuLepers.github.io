<template>
  <svg
    :viewBox="`0 0 ${props.animationWidth} ${props.animationHeight}`"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid meet"
    role="img"
    ref="root"
  >
    <defs>
      <filter
        id="galaxyHaloBlur"
        x="-100%"
        y="-100%"
        width="300%"
        height="300%"
      >
        <feGaussianBlur stdDeviation="8" />
      </filter>
      <filter
        id="brightStarGlow"
        x="-200%"
        y="-200%"
        width="500%"
        height="500%"
      >
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>
    <!-- Fond -->
    <rect :width="props.animationWidth" :height="props.animationHeight" fill="#05070c" />

    <!-- Étoiles -->
    <g>
      <circle
        v-for="star in stars"
        :key="star.id"
        :cx="star.x"
        :cy="star.y"
        :r="star.radius"
        fill="rgb(170, 195, 220)"
        :opacity="
          star.alpha *
          (
            0.45 +
            (
              0.5 +
              0.5 * Math.sin(
                elapsed * star.twinkleSpeed + star.phase,
              )
            ) * 0.55
          )
        "
      />
    </g>

    <g ref="galaxyGroup">
      <!-- Halo diffus des bras -->
      <g
        fill="none"
        stroke="#6ba8ff"
        stroke-linecap="round"
        opacity="0.7"
      >
        <template v-for="arm in spiralArms" :key="arm.id">
          <path
            v-for="segment in arm.segments"
            :key="segment.id"
            :d="segment.path"
            :stroke-width="segment.width * 2.5"
            :opacity="segment.opacity * 0.3"
          />
        </template>
      </g>

      <!-- Corps des bras -->
      <g
        fill="none"
        stroke="#8ebcff"
        stroke-linecap="round"
      >
        <template v-for="arm in spiralArms" :key="arm.id">
          <path
            v-for="segment in arm.segments"
            :key="segment.id"
            :d="segment.path"
            :stroke-width="segment.width"
            :opacity="segment.opacity"
          />
        </template>
      </g>

      <!-- Filament lumineux central -->
      <g
        fill="none"
        stroke="#d9e8ff"
        stroke-linecap="round"
        opacity="0.12"
      >
        <template v-for="arm in spiralArms" :key="arm.id">
          <path
            v-for="segment in arm.segments"
            :key="segment.id"
            :d="segment.path"
            :stroke-width="segment.width * 0.25"
          />
        </template>
      </g>

      <circle
        v-for="star in projectedStars.filter(({ hasGlow }) => hasGlow)"
        :key="`glow-${star.id}`"
        :cx="star.x"
        :cy="star.y"
        :r="star.size * 3"
        :fill="star.color"
        :opacity="getTwinkleOpacity(
          star.brightness,
          star.phase,
          star.twinkleSpeed,
          0.35
        ) * 0.45"
        filter="url(#brightStarGlow)"
      />

      <!-- Étoiles des bras -->
      <circle
        v-for="star in projectedStars"
        :key="`arm-${star.id}`"
        :cx="star.x"
        :cy="star.y"
        :r="star.size"
        :fill="star.color"
        :opacity="getTwinkleOpacity(
          star.brightness,
          star.phase,
          star.twinkleSpeed,
          0.35
        )"
      />

      <!-- Halo lumineux diffus -->
      <g
        filter="url(#galaxyHaloBlur)"
        opacity="1"
      >
        <circle
          v-for="star in projectedHaloStars"
          :key="star.id"
          :cx="star.x"
          :cy="star.y"
          :r="star.size * 1.5"
          fill="#ffca82"
          :opacity="star.brightness"
        />
      </g>

      <!-- Halo diffus du bulbe -->
      <g>
        <circle
          v-for="star in projectedHaloStars"
          :key="star.id"
          :cx="star.x"
          :cy="star.y"
          :r="star.size"
          fill="#ffca82"
          :opacity="getTwinkleOpacity(
            star.brightness,
            star.phase,
            star.twinkleSpeed,
            0.1
          )"
        />
      </g>

      <!-- Bulbe central -->
      <g>
        <circle
          v-for="star in projectedCoreStars"
          :key="star.id"
          :cx="star.x"
          :cy="star.y"
          :r="star.size"
          fill="#ffe5b0"
          :opacity="getTwinkleOpacity(
            star.brightness,
            star.phase,
            star.twinkleSpeed,
            0.2
          )"
        />
      </g>

      <!-- Noyau galactique -->
      <g>
        <circle
          v-for="star in projectedNucleusStars"
          :key="star.id"
          :cx="star.x"
          :cy="star.y"
          :r="star.size"
          fill="#fff2d6"
          :opacity="getTwinkleOpacity(
            star.brightness,
            star.phase,
            star.twinkleSpeed,
            0.12
          )"
        />
      </g>
    </g>

    <slot
      name="destination"
      :project3D="project3D"
      :rotationMatrix="rotationMatrix"
      :center="center"
      :svgElement="root"
    />
  </svg>
</template>


<script setup lang="ts">
import { ref } from 'vue';

import { useGalaxyAnimation } from '@/views/AnimationPage/animations/Galaxy/composable';
import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/Galaxy/gui';
import type { IProps } from '@/views/AnimationPage/animations/Galaxy/i';

import type { Vector3 } from '../utils';

defineSlots<{
  destination(props: {
    project3D: (point: Vector3) => { x: number; y: number; depth: number };
    rotationMatrix: Vector3;
    center: { x: number; y: number };
    svgElement: SVGSVGElement | null;
  }): void;
}>();

const root = ref<SVGSVGElement | null>(null);
const galaxyGroup = ref<SVGAElement | null>(null);

const props = withDefaults(defineProps<IProps>(), DEFAULT_PROPS);

const {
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
} = useGalaxyAnimation(props);

defineExpose({
  root,
  galaxyGroup,
  project3D,
});
</script>

