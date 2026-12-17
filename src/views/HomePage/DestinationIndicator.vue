<template>
  <g>
    <line
      v-if="isLineVisible"
      :x1="p1?.x"
      :y1="p1?.y"
      :x2="p2?.x"
      :y2="p2?.y"
      stroke="#9AA0B4"
      stroke-width="2"
      fill="none"
    />
    <circle
      :cx="p3?.x"
      :cy="p3?.y"
      :r="props.radius"
      stroke="#9AA0B4"
      stroke-width="2"
      fill="none"
    />
  </g>
</template>

<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';

import { debounce } from '@/core/utils';
import { type Breakpoint, useBreakpoint } from '@/composables/useBreakpoint';

import type {
  ProjectedPoint,
  Vector2,
  Vector3,
} from '../AnimationPage/animations/utils';

let resizeObserver: ResizeObserver | undefined;

const props = withDefaults(defineProps<{
  srcElement: HTMLButtonElement | null;
  destPoint: Vector3;
  project3D: (point: Vector3) => ProjectedPoint;
  svgElement: SVGSVGElement | null;
  radius?: number;
}>(), {
  radius: 24,
});

const breakpointConfigs: Partial<Record<Breakpoint, { visible: boolean }>> = {
  xs: { visible: false },
  s: { visible: true },
};

const { currentBreakpoint, resolveConfig } = useBreakpoint();

const isLineVisible = ref<boolean>(true);

const p3 = computed(() => props.project3D(props.destPoint));

const p1 = ref<Vector2>();

const p2 = computed<Vector2 | undefined>(() => {
  const src = p1.value;
  const dest = p3.value;

  if (!src) return undefined;

  const dx = src.x - dest.x;
  const dy = src.y - dest.y;

  const distance = Math.sqrt(dx ** 2 + dy ** 2);

  if (distance === 0) return undefined;

  return {
    x: dest.x + (dx / distance) * props.radius,
    y: dest.y + (dy / distance) * props.radius,
  };
});

function updateSrcPoint() {
  if (!props.srcElement || !props.svgElement) return;

  const rect = props.srcElement.getBoundingClientRect();
  const matrix = props.svgElement.getScreenCTM();

  if (!matrix) return;

  const point = new DOMPoint(
    rect.right,
    rect.top + rect.height / 2,
  );

  const localPoint = point.matrixTransform(matrix.inverse());

  p1.value = {
    x: localPoint.x,
    y: localPoint.y,
  };
}

function updateObserver() {
  if (!props.srcElement) return;

  if (resizeObserver) resizeObserver.disconnect();

  resizeObserver = new ResizeObserver(updateSrcPoint);
  resizeObserver.observe(props.srcElement);

  updateSrcPoint();
}

watch(() => props.srcElement, (newEl, oldEl) => {
  if (newEl !== oldEl) {
    updateObserver();
  }
});

watch(currentBreakpoint, (newBreakpoint, oldBreakpoint) => {
  if (newBreakpoint === oldBreakpoint) return;

  const config = resolveConfig(breakpointConfigs);

  if (config.visible !== undefined) isLineVisible.value = config.visible;

  updateObserver();
}, { immediate: true });

const handleResizeDebounced = debounce(updateObserver, 100);

onMounted(() => {
  window.addEventListener('resize', handleResizeDebounced);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResizeDebounced);
  resizeObserver?.disconnect();
});
</script>
