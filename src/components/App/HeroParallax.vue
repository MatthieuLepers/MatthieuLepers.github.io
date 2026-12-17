<template>
  <div class="hero-parallax" ref="scene">
    <div class="layer distant-stars" :style="getLayerStyle('distantStars')" />
    <div class="layer near-stars" :style="getLayerStyle('nearStars')" />
    <div class="layer hill-1" :style="getLayerStyle('hill1')" />
    <div class="layer hill-2" :style="getLayerStyle('hill2')" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const scene = ref<HTMLElement | null>(null)

const pointer = ref({ x: 0, y: 0 })

// Amplitude maximale de déplacement en pixels
const layers = {
  background: { x: 0, y: 0 },
  distantStars: { x: 5, y: 5 },
  nearStars: { x: 12, y: 12 },
  hill1: { x: 80, y: 0 },
  hill2: { x: 20, y: 0 },
} as const;

function handlePointerMove(event: PointerEvent) {
  if (!scene.value) return;

  const rect = scene.value.getBoundingClientRect();

  pointer.value = {
    x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
    y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
  };
}

function handlePointerLeave() {
  pointer.value = { x: 0, y: 0 };
}

function getLayerStyle(layer: keyof typeof layers) {
  const amplitude = layers[layer];

  return {
    transform: `translate3d(
      ${-pointer.value.x * amplitude.x}px,
      ${-pointer.value.y * amplitude.y}px,
      0
    )`,
  };
}

onMounted(() => {
  window.addEventListener('pointermove', handlePointerMove);
  window.addEventListener('pointerleave', handlePointerLeave);
})

onUnmounted(() => {
  window.removeEventListener('pointermove', handlePointerMove);
  window.removeEventListener('pointerleave', handlePointerLeave);
});
</script>

<style lang="scss">
@use '~styles/utilities' as *;

.hero-parallax {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  width: 100%;
  height: 100dvh;
  background-image: url('/img/parallax/0.png');
  background-repeat: no-repeat;
  background-position: center bottom;
  background-size: cover;
  overflow: hidden;
  isolation: isolate;

  .layer {
    position: absolute;
    inset: 0;
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    will-change: transform;
  }

  .distant-stars {
    background-image: url('/img/parallax/1.png');
    z-index: 1;
    transition: transform 0.3s ease-out;
  }

  .near-stars {
    background-image: url('/img/parallax/2.png');
    z-index: 2;
    transition: transform 0.2s ease-out;
  }

  /* Collines */
  .hill-1 {
    background-image: url('/img/parallax/3.png');
    z-index: 3;
    transition: transform 0.15s ease-out;
    filter: drop-shadow(0 0 2px #0F2F48);
    scale: 1.1;
  }

  .hill-2 {
    background-image: url('/img/parallax/4.png');
    z-index: 4;
    transition: transform 0.3s ease-out;
    filter: drop-shadow(0 0 2px #051630);
    scale: 1.1;
  }
}
</style>
