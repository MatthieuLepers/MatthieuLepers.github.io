<template>
  <div class="content__panel panel-contract">
    <h2 class="panel-contract__type">
      <span class="panel-contract__tag panel-contract__tag--primary">
        {{ t('Collaboration.panels.tag.favorite') }}
      </span>
      {{ t('Collaboration.panels.contractTypes.freelance.title') }}
    </h2>
    <h3 class="panel-contract__title">
      {{ t('Collaboration.panels.contractTypes.freelance.description') }}
    </h3>
    <p
      class="panel-contract__text"
      v-for="(text, i) in tm('Collaboration.panels.contractTypes.freelance.paragraphs')"
      :key="i"
    >
      {{ rt(text) }}
    </p>
    <BinarySystem v-bind="{
      ...DEFAULT_PROPS,
      animationHeight: 400,
      orbitalInclination: 53,
    }" />
    <Quote>
      Un freelance est comme une étoile qui accompagne une autre étoile pendant un temps.
    </Quote>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import BinarySystem from '@/views/AnimationPage/animations/BinarySystem/index.vue';
import Quote from '@/views/Collaboration/Quote.vue';

import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/BinarySystem/gui';

const { t, tm, rt } = useI18n();
</script>
