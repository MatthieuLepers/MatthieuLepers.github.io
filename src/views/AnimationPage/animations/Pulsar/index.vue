<template>
  <svg
    :viewBox="`0 0 ${props.animationWidth} ${props.animationHeight}`"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid meet"
    role="img"
  >
    <defs>
      <!-- Dégradé des jets -->
      <linearGradient id="jetGradient" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="20%" stop-color="#9deaff" stop-opacity="0.65" />
        <stop offset="65%" stop-color="#328cff" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#328cff" stop-opacity="0" />
      </linearGradient>

      <!-- Halo lumineux -->
      <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <!-- Halo intense -->
      <filter id="strongGlow" x="-200%" y="-200%" width="500%" height="500%">
        <feGaussianBlur stdDeviation="22" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <!-- Dégradé du halo de l'étoile -->
      <radialGradient id="pulsarHalo">
        <stop offset="0%" stop-color="#54baff" stop-opacity="0.2" />
        <stop offset="45%" stop-color="#54baff" stop-opacity="0.1" />
        <stop offset="75%" stop-color="#54baff" stop-opacity="0.035" />
        <stop offset="100%" stop-color="#54baff" stop-opacity="0" />
      </radialGradient>

      <!-- Dégradé de l'étoile -->
      <radialGradient id="starGradient">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="45%" stop-color="#e4f7ff" />
        <stop offset="80%" stop-color="#8bdcff" />
        <stop offset="100%" stop-color="#4a9cff" />
      </radialGradient>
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

    <!-- Pulsar -->
    <g :transform="`
      translate(${center.x} ${center.y})
      scale(${zoom})
    `">
      <path
        v-for="line in magneticFieldLines"
        :key="line.id"
        :d="line.path"
        fill="none"
        stroke="#70c8ee"
        stroke-opacity="0.35"
        stroke-width="1.5"
        stroke-dasharray="6 8"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-28"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </path>

      <!-- Jets polairs -->
      <g
        v-for="(jet, index) in [
          jetGeometry.north,
          jetGeometry.south,
        ]"
        :key="index"
      >
        <defs>
          <linearGradient
            :id="`jetOuter-${index}`"
            gradientUnits="userSpaceOnUse"
            v-bind="jet.outer.gradient"
          >
            <stop offset="0%" stop-color="#7bdcff" stop-opacity="0.35" />
            <stop offset="35%" stop-color="#248bff" stop-opacity="0.16" />
            <stop offset="75%" stop-color="#248bff" stop-opacity="0.05" />
            <stop offset="100%" stop-color="#248bff" stop-opacity="0" />
          </linearGradient>

          <linearGradient
            :id="`jetMiddle-${index}`"
            gradientUnits="userSpaceOnUse"
            v-bind="jet.middle.gradient"
          >
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8" />
            <stop offset="25%" stop-color="#48caff" stop-opacity="0.55" />
            <stop offset="70%" stop-color="#328cff" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#328cff" stop-opacity="0" />
          </linearGradient>

          <linearGradient
            :id="`jetCore-${index}`"
            gradientUnits="userSpaceOnUse"
            v-bind="jet.core.gradient"
          >
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
            <stop offset="30%" stop-color="#d9f8ff" stop-opacity="0.75" />
            <stop offset="75%" stop-color="#8bdcff" stop-opacity="0.25" />
            <stop offset="100%" stop-color="#8bdcff" stop-opacity="0" />
          </linearGradient>

          <radialGradient :id="`jetEnd-${index}`">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
            <stop offset="35%" stop-color="#b9f1ff" stop-opacity="0.95" />
            <stop offset="70%" stop-color="#48bdff" stop-opacity="0.65" />
            <stop offset="100%" stop-color="#248bff" stop-opacity="0" />
          </radialGradient>
        </defs>

        <path
          :d="jet.outer.path"
          :fill="`url(#jetOuter-${index})`"
          :opacity="jetIntensity"
          filter="url(#strongGlow)"
        />

        <path
          v-for="(edge, edgeIndex) in jet.outer.edges"
          :key="edgeIndex"
          :d="edge"
          fill="none"
          stroke="#55cfff"
          stroke-width="1.5"
          stroke-opacity="0"
          filter="url(#strongGlow)"
        />

        <path
          :d="jet.middle.path"
          :fill="`url(#jetMiddle-${index})`"
          :opacity="jetIntensity"
          filter="url(#glow)"
        />

        <path
          v-for="(edge, edgeIndex) in jet.middle.edges"
          :key="edgeIndex"
          :d="edge"
          fill="none"
          stroke="#8bdcff"
          stroke-opacity="0"
          stroke-width="1"
          filter="url(#glow)"
        />

        <path
          :d="jet.core.path"
          :fill="`url(#jetCore-${index})`"
          :opacity="jetIntensity"
          filter="url(#glow)"
        />

        <circle
          :cx="jet.outer.baseCenter.x"
          :cy="jet.outer.baseCenter.y"
          :r="jet.outer.endRadius"
          :fill="`url(#jetEnd-${index})`"
          :opacity="jetIntensity"
          filter="url(#strongGlow)"
        />
      </g>

      <!-- Particules lumineuses -->
      <g filter="url(#glow)">
        <circle
          v-for="particle in particleGeometry"
          :key="particle.id"
          :cx="particle.x"
          :cy="particle.y"
          :r="particle.radius"
          fill="#d9f8ff"
          :opacity="particle.opacity"
        />
      </g>

      <!-- Halo diffus -->
      <circle
        r="55"
        fill="url(#pulsarHalo)"
      />

      <!-- Étoile à neutrons -->
      <circle
        r="18"
        fill="url(#starGradient)"
        filter="url(#glow)"
      />

      <!-- Cœur lumineux -->
      <circle
        r="6"
        fill="#ffffff"
        opacity="0.9"
      />
    </g>
  </svg>
</template>

<script setup lang="ts">
import { usePulsarAnimation } from '@/views/AnimationPage/animations/Pulsar/composable';
import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/Pulsar/gui';
import type { IProps } from '@/views/AnimationPage/animations/Pulsar/i';

const props = withDefaults(defineProps<IProps>(), DEFAULT_PROPS);

const {
  elapsed,
  stars,
  center,
  zoom,
  magneticFieldLines,
  jetGeometry,
  jetIntensity,
  particleGeometry,
} = usePulsarAnimation(props);
</script>