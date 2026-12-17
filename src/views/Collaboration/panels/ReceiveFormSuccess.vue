<template>
  <div
    v-if="props.currentState === 'form-success' || props.currentState === 'blacklisted-success'"
    class="content__panel panel-form"
  >
    <h2 class="panel-form__title">
      {{ t('Collaboration.panels.receiveCvSuccess.title') }}
    </h2>
    <span class="panel-form__subtitle">
      {{ t('Collaboration.panels.receiveCvSuccess.subtitle') }}
    </span>
    <Quote v-if="props.currentState === 'form-success'">
      <p>
        {{ t('Collaboration.panels.receiveCvSuccess.quote.text1') }}
      </p>
      <ul>
        <li>
          <i18n-t keypath="Collaboration.panels.receiveCvSuccess.quote.decision.accepted.text">
            <template #strong>
              <strong>{{ t('Collaboration.panels.receiveCvSuccess.quote.decision.accepted.strong') }}</strong>
            </template>
          </i18n-t>
        </li>
        <li>
          <i18n-t keypath="Collaboration.panels.receiveCvSuccess.quote.decision.rejected.text">
            <template #strong>
              <strong>{{ t('Collaboration.panels.receiveCvSuccess.quote.decision.rejected.strong') }}</strong>
            </template>
          </i18n-t>
        </li>
      </ul>
      <p>
        {{ t('Collaboration.panels.receiveCvSuccess.quote.text2') }}
      </p>
    </Quote>
    <Quote v-else>
      <p>
        {{ t('Collaboration.panels.receiveCvSuccess.appealQuote.text1') }}
      </p>
      <ul>
        <li>
          <i18n-t keypath="Collaboration.panels.receiveCvSuccess.appealQuote.decision.accepted.text">
            <template #strong>
              <strong>{{ t('Collaboration.panels.receiveCvSuccess.appealQuote.decision.accepted.strong') }}</strong>
            </template>
          </i18n-t>
        </li>
        <li>
          <i18n-t keypath="Collaboration.panels.receiveCvSuccess.appealQuote.decision.rejected.text">
            <template #strong>
              <strong>{{ t('Collaboration.panels.receiveCvSuccess.appealQuote.decision.rejected.strong') }}</strong>
            </template>
          </i18n-t>
        </li>
      </ul>
      <p>
        {{ t('Collaboration.panels.receiveCvSuccess.appealQuote.text2') }}
      </p>
      <p>
        {{ t('Collaboration.panels.receiveCvSuccess.appealQuote.text3') }}
      </p>
    </Quote>
    <router-link
      :to="{ name: 'Home' }"
      custom
      v-slot="{ navigate }"
    >
      <MaterialButton
        class="panel-form__submit"
        :modifiers="{ secondary: true }"
        @click="navigate"
      >
        {{ t('Collaboration.panels.form.submit.portfolio') }}
      </MaterialButton>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

import MaterialButton from '@/components/Materials/Button/index.vue';
import Quote from '@/views/Collaboration/Quote.vue';

import type { FormType } from '@/views/Collaboration';

const { t } = useI18n();

const props = defineProps<{
  currentState: FormType;
}>();
</script>
