<template>
  <main class="home" ref="root">
    <AppHeader>
      {{ t('Home.headerTitle') }}
    </AppHeader>

    <GalaxySvgAnimation
      ref="animation"
      :translationX="translationX"
      :translationY="translationY"
      :animationWidth="viewportWidth"
      :animationHeight="viewportHeight"
      :zoom="zoom"
      :starPopulation="200"
      :autoRotate="autoRotate"
    >
      <template #destination="{ project3D, svgElement }">
        <DestinationIndicator
          :srcElement="hoveredButton"
          :destPoint="destPoint"
          :project3D="project3D"
          :svgElement="svgElement"
        />
      </template>
    </GalaxySvgAnimation>

    <nav class="navigation">
      <h2 class="navigation__title">
        {{ t('Home.menu.title') }}
      </h2>

      <div class="navigation__buttons">
        <router-link
          custom
          :to="{ name: 'Portfolio' }"
          v-slot="{ navigate }"
        >
          <button
            ref="porfolioButton"
            :class="GenerateModifiers('navigation__button', {
              hover: hoveredButton?.dataset.id === 'portfolio',
            })"
            data-id="portfolio"
            @mouseover="actions.handleSetHoverButton"
            @focus="actions.handleSetHoverButton"
            @click="actions.handleClick($event, navigate)"
          >
            {{ t('Home.menu.portfolioBtn') }}
          </button>
        </router-link>

        <router-link
          v-for="obj in MENU_LINKS"
          :key="obj.id"
          custom
          :to="{ name: obj.routeName }"
          v-slot="{ navigate }"
        >
          <button
            :class="GenerateModifiers('navigation__button', {
              hover: hoveredButton?.dataset.id === obj.id,
            })"
            :data-id="obj.id"
            @mouseover="actions.handleSetHoverButton"
            @focus="actions.handleSetHoverButton"
            @click="actions.handleClick($event, navigate)"
          >
            {{ obj.label }}
          </button>
        </router-link>
      </div>
    </nav>
  </main>
</template>

<script setup lang="ts">
import { gsap } from 'gsap';
import {
  computed,
  nextTick,
  onBeforeMount,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';
import type { NavigationFailure } from 'vue-router';

import AppHeader from '@/components/App/Header.vue';
import GalaxySvgAnimation from '@/views/AnimationPage/animations/Galaxy/index.vue';
import DestinationIndicator from '@/views/HomePage/DestinationIndicator.vue';

import { debounce } from '@/core/utils';
import { type Breakpoint, useBreakpoint } from '@/composables/useBreakpoint';

import type { Vector3 } from '@/views/AnimationPage/animations/utils';

type AnimationConfig = {
  zoom?: number;
  translationX?: number;
  translationY?: number;
};

const breakpointConfigs: Partial<Record<Breakpoint, AnimationConfig>> = {
  xxs: {
    zoom: 0.8,
    translationX: 0.5,
    translationY: 0.7,
  },
  xs: {
    zoom: 0.9,
    translationX: 0.5,
    translationY: 0.75,
  },
  s: {
    translationX: 0.75,
    translationY: 0.5,
  },
  m: {
    zoom: 1.5,
    translationX: 0.7,
  },
  l: {
    translationX: 0.65,
  },
  xl: {
    zoom: 2.35,
    translationX: 0.55,
  },
};

const { t } = useI18n();

// I don't like that method...
const { currentBreakpoint, resolveConfig } = useBreakpoint();

const viewportWidth = ref(0);
const viewportHeight = ref(0);
const zoom = ref(2.35);
const autoRotate = ref(true);
const translationX = ref(0.55);
const translationY = ref(0.5);

const root = ref<HTMLElement | null>(null);
const animation = ref<InstanceType<typeof GalaxySvgAnimation>>();
const porfolioButton = ref<HTMLButtonElement | null>(null);
const hoveredButton =  ref<HTMLButtonElement | null>(null);

const P3: Record<string, Vector3> = {
  portfolio: { x: 120, y: 0, z: -95 },
  collaboration: { x: 140, y: 0, z: -75 },
  animations: { x: (viewportWidth.value / 2) + 5, y: 0, z: (viewportHeight.value / 2) - 5 },
  comment: { x: -35, y: 0, z: 150 },
};

const MENU_LINKS = [
  {
    routeName: 'Collaboration',
    id: 'collaboration',
    label: t('Home.menu.collaborationBtn'),
  },
  {
    routeName: 'Animations',
    id: 'animations',
    label: t('Home.menu.animationsBtn'),
  },
  // {
  //   routeName: 'Comment',
  //   id: 'comment',
  //   label: t('Home.menu.commentBtn'),
  // },
];

const destPoint = computed(() => P3[hoveredButton.value?.dataset.id ?? 'portfolio']);

const zoomOrigin = computed(() => animation.value?.project3D(destPoint.value));

const actions = {
  handleClick(e: Event, navigate: (e?: MouseEvent | undefined) => Promise<void | NavigationFailure>) {
    actions.handleSetHoverButton(e);
    autoRotate.value = false;

    if (!animation.value || !zoomOrigin.value) return;

    const { x, y } = zoomOrigin.value;

    const transform = { scale: 1 };

    gsap.to(transform, {
      scale: 80,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate() {
        const progress = this.progress();

        const opacity = gsap.utils.clamp(0, 1, (progress - 0.5) / (0.8 - 0.5));

        animation.value!.galaxyGroup!.setAttribute(
          'transform',
          `translate(${x * (1 - transform.scale)}, ${y * (1 - transform.scale)}) scale(${transform.scale})`,
        );

        root.value!.style.setProperty('--transition-opacity', String(opacity));
      },
      onComplete: () => {
        navigate();
      },
    });
  },
  handleSetHoverButton(e: Event) {
    hoveredButton.value = null;

    if (e.target) {
      const target = e.target as HTMLButtonElement;
      hoveredButton.value = target;
    }
  },
  resize() {
    viewportWidth.value = window.innerWidth;
    viewportHeight.value = window.innerHeight;
  },
};

watch(currentBreakpoint, (newBreakpoint, oldBreakpoint) => {
  if (newBreakpoint === oldBreakpoint) return;
  const config = resolveConfig(breakpointConfigs);

  if (config.zoom) zoom.value = config.zoom;
  if (config.translationX) translationX.value = config.translationX;
  if (config.translationY) translationY.value = config.translationY;
}, { immediate: true });

const handleResizeDebounced = debounce(actions.resize, 100);

onBeforeMount(() => {
  actions.resize();

  window.addEventListener('resize', handleResizeDebounced);
});

onMounted(async () => {
  await nextTick();

  hoveredButton.value = porfolioButton.value;
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResizeDebounced);
});
</script>

<style lang="scss" src="./index.scss">
</style>
