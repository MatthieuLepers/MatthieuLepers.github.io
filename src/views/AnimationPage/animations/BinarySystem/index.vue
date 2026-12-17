<template>
  <svg
    :viewBox="`0 0 ${props.animationWidth} ${props.animationHeight}`"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid meet"
    role="img"
  >
    <defs>
      <!-- Star A -->
      <radialGradient id="starAGradient" cx="30%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="25%" :stop-color="starAProperties.color" />
        <stop offset="100%" :stop-color="starAProperties.color" />
      </radialGradient>

      <radialGradient id="starAHalo">
        <stop offset="0%" :stop-color="starAProperties.color" stop-opacity="0.35" />
        <stop offset="100%" :stop-color="starAProperties.color" stop-opacity="0" />
      </radialGradient>

      <radialGradient id="starACorona">
        <stop offset="0%" :stop-color="starAProperties.color" stop-opacity="0.3" />
        <stop offset="50%" :stop-color="starAProperties.color" stop-opacity="0.12" />
        <stop offset="100%" :stop-color="starAProperties.color" stop-opacity="0" />
      </radialGradient>

      <!-- Star B -->
      <radialGradient id="starBGradient" cx="30%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="25%" :stop-color="starBProperties.color" />
        <stop offset="100%" :stop-color="starBProperties.color" />
      </radialGradient>

      <radialGradient id="starBHalo">
        <stop offset="0%" :stop-color="starBProperties.color" stop-opacity="0.35" />
        <stop offset="100%" :stop-color="starBProperties.color" stop-opacity="0" />
      </radialGradient>

      <radialGradient id="starBCorona">
        <stop offset="0%" :stop-color="starBProperties.color" stop-opacity="0.3" />
        <stop offset="50%" :stop-color="starBProperties.color" stop-opacity="0.12" />
        <stop offset="100%" :stop-color="starBProperties.color" stop-opacity="0" />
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

    <!-- Orbital paths -->
    <g
      v-for="(path, index) in [
        orbitalPaths.starA,
        orbitalPaths.starB,
      ]"
      :key="index"
    >
      <path
        :d="path"
        fill="none"
        stroke="#70c8ee"
        stroke-opacity="0.35"
        stroke-width="1.5"
        stroke-dasharray="5 5"
      />
    </g>

    <g
      v-for="star in orderedStars"
      :key="star.id"
      :transform="`
        translate(${star.position.x} ${star.position.y})
        scale(${star.scale})
      `"
    >
      <circle
        :r="star.radius * 5"
        :fill="`url(#${star.id === 'starA' ? 'starACorona' : 'starBCorona'})`"
      />

      <g
        v-for="(prominence, index) in getAnimatedProminences(
          star.id === 'starA'
            ? starAProminences
            : starBProminences
        )"
        :key="index"
        :transform="`rotate(${prominence.angle})`"
      >
        <path
          :d="`
            M ${-star.radius * prominence.width} ${-star.radius * 0.85}
            C ${-star.radius * prominence.width * 1.5}
              ${-star.radius * (1 + prominence.height * prominence.growth)}
              ${star.radius * prominence.width * 1.5}
              ${-star.radius * (1 + prominence.height * prominence.growth)}
              ${star.radius * prominence.width}
              ${-star.radius * 0.85}
          `"
          fill="none"
          :stroke="star.properties.color"
          stroke-width="1.5"
          stroke-linecap="round"
          :stroke-opacity="0.65 * prominence.opacity"
        />
      </g>

      <circle
        :r="star.radius * 2.8"
        :fill="`url(#${star.id === 'starA' ? 'starAHalo' : 'starBHalo'})`"
        :opacity="star.haloOpacity"
      />

      <circle
        :r="star.radius"
        :fill="`url(#${star.id === 'starA' ? 'starAGradient' : 'starBGradient'})`"
      />
    </g>
  </svg>
</template>

<script setup lang="ts">
import { useBinarySystemAnimation } from '@/views/AnimationPage/animations/BinarySystem/composable';
import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/BinarySystem/gui';
import type { IProps } from '@/views/AnimationPage/animations/BinarySystem/i';

const props = withDefaults(defineProps<IProps>(), DEFAULT_PROPS);

const {
  elapsed,
  stars,
  starAProperties,
  starAProminences,
  starBProperties,
  starBProminences,
  orbitalPaths,
  orderedStars,
  getAnimatedProminences,
} = useBinarySystemAnimation(props);
</script>
