
<template>
  <svg
    :viewBox="`0 0 ${props.animationWidth} ${props.animationHeight}`"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid meet"
    role="img"
  >
    <defs>
      <radialGradient id="black-hole-halo">
        <stop offset="0%" stop-color="#ff8237" stop-opacity=".16" />
        <stop offset="35%" stop-color="#b45a32" stop-opacity=".07" />
        <stop offset="100%" stop-color="#000000"  stop-opacity="0" />
      </radialGradient>

      <linearGradient id="accretion-disk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#784128" stop-opacity=".1" />
        <stop offset="15%" stop-color="#a85a32" stop-opacity=".65" />
        <stop offset="35%" stop-color="#e38b4e" stop-opacity=".9" />
        <stop offset="50%" stop-color="#ffd291" stop-opacity="1" />
        <stop offset="65%" stop-color="#e38b4e" stop-opacity=".9" />
        <stop offset="85%" stop-color="#a85a32" stop-opacity=".65" />
        <stop offset="100%" stop-color="#784128" stop-opacity=".1" />
      </linearGradient>

      <radialGradient id="planet-surface" cx="30%" cy="30%">
        <stop offset="0%" stop-color="#a9d8e8" />
        <stop offset="45%" stop-color="#367a9d" />
        <stop offset="100%" stop-color="#102c48" />
      </radialGradient>

      <radialGradient id="planet-light" cx="30%" cy="30%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".65" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
      </radialGradient>

      <filter id="soft-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="12" />
      </filter>

      <filter id="disk-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="5" />
      </filter>

      <filter id="lensing-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>

      <filter id="planet-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="4" />
      </filter>

      <clipPath id="planet-clip">
        <circle :r="props.planetRadius" />
      </clipPath>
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

    <!-- Halo -->
    <circle
      :cx="blackHole.x"
      :cy="blackHole.y"
      :r="blackHole.radius * 3.5"
      fill="url(#black-hole-halo)"
    />

    <!-- Halo de l'horizon des évènements -->
      <circle
      :cx="blackHole.x"
      :cy="blackHole.y"
      :r="blackHole.radius * 1.12"
      fill="none"
      stroke="#ffa55f"
      :stroke-width="blackHole.radius * 0.3"
      :opacity="0.12 + diskPulse"
    />

    <!-- Lentille gravitationnelle arrière -->
    <g :transform="`translate(${blackHole.x} ${blackHole.y})`">
      <g v-for="arc in lensingArcs" :key="`lensing-back-${arc.id}`">
        <!-- Halo diffus -->
        <path
          :d="getHalfEllipsePath(
            arc.radius,
            arc.thickness,
            'back',
            1,
          )"
          fill="#e9a66b"
          :opacity="arc.glowOpacity"
          filter="url(#lensing-glow)"
        />

        <!-- Contour lumineux -->
        <path
          :d="getHalfEllipsePath(
            arc.radius,
            arc.thickness,
            'back',
            1,
          )"
          fill="#e9bd91"
          :opacity="arc.opacity"
        />
      </g>
    </g>

    <!-- Disque d'accrétion arrière -->
    <g :transform="`translate(${blackHole.x} ${blackHole.y})`">
      <g
        v-for="ring in diskRings"
        :key="`back-${ring.id}`"
      >
        <!-- Halo diffus -->
        <path
          :d="getHalfEllipsePath(ring.radius, ring.thickness, 'back')"
          fill="url(#accretion-disk)"
          opacity=".5"
          filter="url(#disk-glow)"
        />

        <!-- Bande de matière -->
        <path
          :d="getHalfEllipsePath(ring.radius, ring.thickness, 'back')"
          fill="url(#accretion-disk)"
          :opacity="0.75 + diskPulse * 0.25"
        />
      </g>
    </g>

    <!-- Trajectoire de la planète -->
    <ellipse
      v-if="mode === 'orbit'"
      :cx="orbit.centerX"
      :cy="orbit.centerY"
      :rx="orbit.semiMajorAxis"
      :ry="orbit.semiMinorAxis"
      :transform="`
        rotate(${orbit.rotation} ${orbit.centerX} ${orbit.centerY})
      `"
      fill="none"
      stroke="#7da5c3"
      stroke-width="1"
      stroke-dasharray="3 7"
      opacity=".3"
    />

    <!-- Planète derrière -->
    <g
      v-if="position.depth < 0"
      :transform="`
        translate(${position.x} ${position.y})
        rotate(${position.angle * 180 / Math.PI})
      `"
      :opacity="planetOpacity"
    >
      <g :transform="`scale(
        ${1 + planetDeformation * 4.5}
        ${1 - planetDeformation * 0.75}
      )`">
        <circle
          :r="props.planetRadius * 1.5"
          fill="#70c8ee"
          opacity=".35"
          filter="url(#planet-glow)"
        />
        <circle :r="props.planetRadius" fill="url(#planet-surface)" />
        <circle :r="props.planetRadius" fill="url(#planet-light)" />

        <g clip-path="url(#planet-clip)">
          <path
            d="M-12 -2 Q-4 -9 1 -3 T12 -6 M-10 5 Q-2 0 4 5 T12 2"
            fill="none"
            stroke="#b6e4ec"
            stroke-width="2"
            opacity=".5"
          />
        </g>

        <circle
          :r="props.planetRadius"
          fill="none"
          stroke="#a9e3fa"
          stroke-width=".8"
          opacity=".8"
        />
      </g>
    </g>

    <!-- Horizon des événements -->
    <circle
      :cx="blackHole.x"
      :cy="blackHole.y"
      :r="blackHole.radius * 1.12"
      fill="none"
      stroke="#a8d7f0"
      stroke-width="3"
      opacity=".2"
      filter="url(#soft-glow)"
    />

    <circle
      :cx="blackHole.x"
      :cy="blackHole.y"
      :r="blackHole.radius"
      fill="#000000"
      stroke="#d88a54"
      stroke-width="2"
      stroke-opacity=".65"
    />

    <!-- Lentille gravitationnelle avant -->
    <g :transform="`translate(${blackHole.x} ${blackHole.y})`">
      <g v-for="arc in lensingArcs" :key="`lensing-front-${arc.id}`">
        <!-- Halo diffus -->
        <path
          :d="getHalfEllipsePath(
            arc.radius,
            arc.thickness,
            'front',
            1,
          )"
          fill="#e9a66b"
          :opacity="arc.glowOpacity"
          filter="url(#lensing-glow)"
        />

        <!-- Contour lumineux -->
        <path
          :d="getHalfEllipsePath(
            arc.radius,
            arc.thickness,
            'front',
            1,
          )"
          fill="#e9bd91"
          :opacity="arc.opacity"
        />
      </g>
    </g>

    <!-- Disque d'accrétion avant -->
    <g :transform="`translate(${blackHole.x} ${blackHole.y})`">
      <g
        v-for="ring in diskRings"
        :key="`front-${ring.id}`"
      >
        <!-- Halo diffus -->
        <path
          :d="getHalfEllipsePath(ring.radius, ring.thickness, 'front')"
          fill="url(#accretion-disk)"
          opacity=".5"
          filter="url(#disk-glow)"
        />

        <!-- Bande de matière -->
        <path
          :d="getHalfEllipsePath(ring.radius, ring.thickness, 'front')"
          fill="url(#accretion-disk)"
          :opacity="0.75 + diskPulse * 0.25"
        />
      </g>
    </g>

    <!-- Fragments du disque -->
    <g>
      <rect
        v-for="fragment in debris"
        :key="fragment.id"
        :x="-fragment.width / 2"
        :y="-fragment.height / 2"
        :width="fragment.width"
        :height="fragment.height"
        :transform="`
          translate(${fragment.x} ${fragment.y})
          rotate(${fragment.rotation})
        `"
        :fill="fragment.color"
        :opacity="fragment.opacity"
        rx=".5"
      />
    </g>

    <!-- Planète devant -->
    <g
      v-if="position.depth >= 0"
      :transform="`
        translate(${position.x} ${position.y})
        rotate(${position.angle * 180 / Math.PI})
      `"
      :opacity="planetOpacity"
    >
      <g :transform="`scale(
        ${1 + planetDeformation * 4.5}
        ${1 - planetDeformation * 0.75}
      )`">
        <circle
          :r="props.planetRadius * 1.5"
          fill="#70c8ee"
          opacity=".35"
          filter="url(#planet-glow)"
        />
        <circle :r="props.planetRadius" fill="url(#planet-surface)" />
        <circle :r="props.planetRadius" fill="url(#planet-light)" />

        <g clip-path="url(#planet-clip)">
          <path
            d="M-12 -2 Q-4 -9 1 -3 T12 -6 M-10 5 Q-2 0 4 5 T12 2"
            fill="none"
            stroke="#b6e4ec"
            stroke-width="2"
            opacity=".5"
          />
        </g>

        <circle
          :r="props.planetRadius"
          fill="none"
          stroke="#a9e3fa"
          stroke-width=".8"
          opacity=".8"
        />
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { useBlackHoleAnimation } from '@/views/AnimationPage/animations/BlackHole/composable';
import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/BlackHole/gui';
import type { IEmits, IProps } from '@/views/AnimationPage/animations/BlackHole/i';

const props = withDefaults(defineProps<IProps>(), DEFAULT_PROPS);

const emit = defineEmits<IEmits>();

const {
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
} = useBlackHoleAnimation(props, emit);

defineExpose({ replay });
</script>
