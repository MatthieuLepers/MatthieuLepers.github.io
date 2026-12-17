<template>
  <main class="animation-view">
    <AppHeader hideTitle />

    <div class="content">
      <h1 class="content__title">
        {{ t('Animations.title') }}
      </h1>

      <div class="content__left">
        <MaterialCombobox
          class="content__nav content__nav--xxs"
          v-model="currentAnimName"
          :label="t('Animations.title')"
          :options="comboboxOptions"
          variant="box"
        />
        <nav class="content__nav content__nav--s">
          <button
            v-for="(_, animName) in ANIMATIONS"
            :key="animName"
            type="button"
            :class="GenerateModifiers('content__button', {
              active: currentAnimName === animName,
            })"
            @click="currentAnimName = animName"
          >
            {{ t(`Animations.${animName}.btn`) }}
          </button>
        </nav>
      </div>
      <div class="content__right">
        <div class="animation">
          <h2 class="animation__title">
            {{ t(`Animations.${currentAnimName}.title`) }}
          </h2>
          <span class="animation__desc">
            {{ t(`Animations.${currentAnimName}.desc`) }}
          </span>
          <WithGui
            :key="currentAnimName"
            :defaultConfig="{ ...animation.config }"
            :createGui="animation.createGui as ((config?: typeof animation.config) => GUI)"
          >
            <template #anim="{ config }">
              <component :is="animation.component" v-bind="config" />
            </template>
          </WithGui>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import type { GUI } from 'lil-gui';
import {
  computed,
  onBeforeMount,
  ref,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import AppHeader from '@/components/App/Header.vue';
import MaterialCombobox from '@/components/Materials/Headless/Combobox.vue';
import BinarySystem from '@/views/AnimationPage/animations/BinarySystem/index.vue';
import BlackHole from '@/views/AnimationPage/animations/BlackHole/index.vue';
import Galaxy from '@/views/AnimationPage/animations/Galaxy/index.vue';
import Pulsar from '@/views/AnimationPage/animations/Pulsar/index.vue';
import SolarSystem from '@/views/AnimationPage/animations/SolarSystem/index.vue';
import WithGui from '@/views/AnimationPage/animations/WithGui.vue';

import type { ComboboxOption } from '@/components/Materials/Headless/Combobox';

import { createGui as createBinarySystemGui, DEFAULT_PROPS as BINARYSYSTEM_DEFAULT_PROPS } from '@/views/AnimationPage/animations/BinarySystem/gui';
import { createGui as createBlackHoleGui, DEFAULT_PROPS as BLACKHOLE_DEFAULT_Props } from '@/views/AnimationPage/animations/BlackHole/gui';
import { createGui as createGalaxyGui, DEFAULT_PROPS as GALAXY_DEFAULT_PROPS } from '@/views/AnimationPage/animations/Galaxy/gui';
import { createGui as createPulsarGui, DEFAULT_PROPS as PULSAR_DEFAULT_PROPS } from '@/views/AnimationPage/animations/Pulsar/gui';
import { createGui as createSolarSystemGui, DEFAULT_PROPS as SOLARSYSTEM_DEFAULT_PROPS } from '@/views/AnimationPage/animations/SolarSystem/gui';

const { t } = useI18n();
const router = useRouter();
const route = useRoute();

type AnimationKey = keyof typeof ANIMATIONS;

const currentAnimName = ref<AnimationKey>('galaxy');

const ANIMATIONS = {
  galaxy: {
    component: Galaxy,
    createGui: createGalaxyGui,
    config: GALAXY_DEFAULT_PROPS,
  },
  blackHole: {
    component: BlackHole,
    createGui: createBlackHoleGui,
    config: BLACKHOLE_DEFAULT_Props,
  },
  pulsar: {
    component: Pulsar,
    createGui: createPulsarGui,
    config: PULSAR_DEFAULT_PROPS,
  },
  solarSystem: {
    component: SolarSystem,
    createGui: createSolarSystemGui,
    config: SOLARSYSTEM_DEFAULT_PROPS,
  },
  binarySystem: {
    component: BinarySystem,
    createGui: createBinarySystemGui,
    config: BINARYSYSTEM_DEFAULT_PROPS,
  },
};

const comboboxOptions = Object
  .keys(ANIMATIONS)
  .reduce((acc, animName) => [
    ...acc,
    {
      label: t(`Animations.${animName}.btn`),
      value: animName,
    },
  ], [] as ComboboxOption[])
;

const animation = computed(() => ANIMATIONS[currentAnimName.value]);

watch(currentAnimName, (animName) => {
  router.replace({
    name: route.name,
    query: {
      ...route.query,
      anim: animName,
    },
  });
});

onBeforeMount(() => {
  const { anim } = route.query;

  if (anim && anim.toString() in ANIMATIONS) {
    currentAnimName.value = anim as AnimationKey;
  }
});
</script>

<style lang="scss" src="./index.scss">
</style>
