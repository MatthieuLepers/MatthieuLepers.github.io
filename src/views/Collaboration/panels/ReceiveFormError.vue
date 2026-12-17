<template>
  <div
    v-if="props.currentState === 'form-error' || props.currentState === 'blacklisted-error'"
    class="content__panel panel-form"
  >
    <h2 class="panel-form__title">
      {{ t('Collaboration.panels.receiveCvError.title') }}
    </h2>
    <span class="panel-form__subtitle">
      {{ t('Collaboration.panels.receiveCvError.subtitle') }}
    </span>
    <Quote>
      <p>
        {{ t('Collaboration.panels.receiveCvError.quote', { count: props.globalMessages.length }) }}
      </p>
      <ul>
        <li v-for="message in props.globalMessages" :key="message">
          {{ message }}
        </li>
      </ul>
    </Quote>
    <MaterialButton
      class="panel-form__submit"
      :modifiers="{ secondary: true }"
      @click="emit('pop')"
    >
      {{ t('Collaboration.panels.form.submit.retry') }}
    </MaterialButton>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import MaterialButton from '@/components/Materials/Button/index.vue';
import Quote from '@/views/Collaboration/Quote.vue';

import type { FormType } from '@/views/Collaboration';

const { t } = useI18n();

const emit = defineEmits<{
  pop: [];
}>();

const props = defineProps<{
  currentState: FormType;
  globalMessages: string[];
}>();
</script>
