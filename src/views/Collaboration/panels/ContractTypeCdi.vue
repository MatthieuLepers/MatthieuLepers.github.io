<template>
  <div class="content__panel panel-contract">
    <h2 class="panel-contract__type">
      <span class="panel-contract__tag panel-contract__tag">
        {{ t('Collaboration.panels.tag.possible') }}
      </span>
      {{ t('Collaboration.panels.contractTypes.cdi.title') }}
    </h2>
    <h3 class="panel-contract__title">
      {{ t('Collaboration.panels.contractTypes.cdi.description') }}
    </h3>
    <p
      class="panel-contract__text"
      v-for="(text, i) in tm('Collaboration.panels.contractTypes.cdi.paragraphs')"
      :key="i"
    >
      {{ rt(text) }}
    </p>
    <SolarSystem v-bind="{ ...DEFAULT_PROPS, animationHeight: 400 }" />
    <Quote>
      Un collaborateur heureux avance avec les autres, telle une planète au sein d'un système solaire.
    </Quote>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import SolarSystem from '@/views/AnimationPage/animations/SolarSystem/index.vue';
import Quote from '@/views/Collaboration/Quote.vue';

import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/SolarSystem/gui';

const { t, tm, rt } = useI18n();
</script>
