
<template>
  <svg
    :viewBox="`0 0 ${props.animationWidth} ${props.animationHeight}`"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid meet"
    role="img"
  >
    <defs>
      <radialGradient
        v-for="planet in planetPositions"
        :id="`planet-${planet.id}-gradient`"
        :key="planet.id"
        :cx="`${getPlanetLightPosition(planet).x}%`"
        :cy="`${getPlanetLightPosition(planet).y}%`"
        r="70%"
      >
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="35%" :stop-color="planet.color" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.65" />
      </radialGradient>

      <radialGradient id="sunGradient">
        <stop offset="0%" stop-color="#fffef0" />
        <stop offset="25%" stop-color="#fff4bd" />
        <stop offset="60%" stop-color="#ffd36a" />
        <stop offset="100%" stop-color="#ff8b32" />
      </radialGradient>

      <radialGradient id="sunHaloGradient">
        <stop offset="0%" stop-color="#fff5c2" stop-opacity="0.55" />
        <stop offset="35%" stop-color="#ffb347" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#ff8b32" stop-opacity="0" />
      </radialGradient>

      <radialGradient id="sunOuterHaloGradient">
        <stop offset="0%" stop-color="#ffcf70" stop-opacity="0.18" />
        <stop offset="45%" stop-color="#ff9e42" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#ff8b32" stop-opacity="0" />
      </radialGradient>

      <filter
        id="trailGlow"
        x="-100%"
        y="-100%"
        width="300%"
        height="300%"
      >
        <feGaussianBlur stdDeviation="2" />
      </filter>

      <!-- Traînée solaire -->
      <linearGradient
        id="sunTrailGradient"
        gradientUnits="userSpaceOnUse"
        :x1="sunTrail.start.x"
        :y1="sunTrail.start.y"
        :x2="sunTrail.end.x"
        :y2="sunTrail.end.y"
      >
        <stop offset="0%" stop-color="#05070c" stop-opacity="0" />
        <stop offset="100%" stop-color="#ffd36a" stop-opacity="0.65" />
      </linearGradient>

      <!-- Traînées planétaires -->
      <linearGradient
        v-for="trail in planetTrails"
        :id="`trail-${trail.id}`"
        :key="trail.id"
        gradientUnits="userSpaceOnUse"
        :x1="trail.start.x"
        :y1="trail.start.y"
        :x2="trail.end.x"
        :y2="trail.end.y"
      >
        <stop offset="0%" stop-color="#05070c" stop-opacity="0" />
        <stop offset="100%" stop-color="#63bfff" stop-opacity="0.35" />
      </linearGradient>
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

    <!-- Orbites classiques -->
    <g
      fill="none"
      stroke="#8abbdc"
      stroke-width="1"
      stroke-opacity="0.3"
      stroke-dasharray="4 6"
    >
      <path
        v-for="orbit in planetOrbits"
        :key="orbit.id"
        :d="orbit.path"
      />
    </g>

    <!-- Traînées orbitales avant étoile et planètes -->
    <g v-if="showTrails" fill="none" stroke-linecap="round">
      <!-- Halo diffus -->
      <g
        fill="none"
        stroke-linecap="round"
        stroke-width="2"
        opacity="0.2"
        filter="url(#trailGlow)"
      >
        <path
          :d="sunTrail.path"
          stroke="#ffb52e"
        />

        <path
          v-for="trail in planetTrails"
          :key="trail.id"
          :d="trail.backgroundPath"
          stroke="#45aaff"
        />
      </g>

      <!-- Trait principal -->
      <g stroke-width="1.5">
        <path
          :d="sunTrail.path"
          stroke="url(#sunTrailGradient)"
        />

        <path
          v-for="trail in planetTrails"
          :key="trail.id"
          :d="trail.backgroundPath"
          :stroke="`url(#trail-${trail.id})`"
        />
      </g>
    </g>

    <!-- Planètes en arrière-plan -->
    <circle
      v-for="planet in backgroundPlanets"
      :key="planet.id"
      :cx="planet.x"
      :cy="planet.y"
      :r="planet.radius"
      :fill="`url(#planet-${planet.id}-gradient)`"
    />

    <!-- Étoile centrale -->
    <g>
      <!-- Halo externe -->
      <circle
        :cx="center.x"
        :cy="center.y"
        r="115"
        fill="url(#sunOuterHaloGradient)"
      />

      <!-- Halo solaire -->
      <circle
        :cx="center.x"
        :cy="center.y"
        r="75"
        fill="url(#sunHaloGradient)"
      />

      <!-- Étoile -->
      <circle
        :cx="center.x"
        :cy="center.y"
        r="24"
        fill="url(#sunGradient)"
      />
    </g>

    <!-- Traînées orbitales après étoile -->
    <g v-if="props.showTrails" fill="none" stroke-linecap="round">
      <!-- Halo diffus -->
      <g
        fill="none"
        stroke-linecap="round"
        stroke-width="2"
        opacity="0.35"
        filter="url(#trailGlow)"
      >
        <path
          v-for="trail in planetTrails"
          :key="trail.id"
          :d="trail.foregroundPath"
          stroke="#45aaff"
        />
      </g>

      <!-- Trait principal -->
      <g stroke-width="1.5">
        <path
          v-for="trail in planetTrails"
          :key="trail.id"
          :d="trail.foregroundPath"
          :stroke="`url(#trail-${trail.id})`"
        />
      </g>
    </g>

    <!-- Planètes au premier plan -->
    <circle
      v-for="planet in foregroundPlanets"
      :key="planet.id"
      :cx="planet.x"
      :cy="planet.y"
      :r="planet.radius"
      :fill="`url(#planet-${planet.id}-gradient)`"
    />
  </svg>
</template>

<script setup lang="ts">
import { useSolarSystemAnimation } from '@/views/AnimationPage/animations/SolarSystem/composable';
import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/SolarSystem/gui';
import type { IProps } from '@/views/AnimationPage/animations/SolarSystem/i';

const props = withDefaults(defineProps<IProps>(), DEFAULT_PROPS);

const {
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
} = useSolarSystemAnimation(props);
</script>
