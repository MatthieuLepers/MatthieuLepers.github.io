<template>
  <div
    v-if="v$ && (props.currentState === 'blacklisted' || props.currentState === 'blacklisted-noappeal')"
    class="content__panel panel-form">
    <h2 class="panel-form__title">
      {{ t('Collaboration.panels.receiveCvBlacklisted.title') }}
    </h2>
    <span class="panel-form__subtitle">
      {{ t('Collaboration.panels.receiveCvBlacklisted.subtitle') }}
    </span>
    <h3 class="panel-form__reason-title">
      {{ t('Collaboration.panels.receiveCvBlacklisted.reasonTitle') }}
    </h3>
    <div class="panel-form__reason-list">
      <ul>
        <li v-for="message in props.globalMessages" :key="message">
          {{ message }}
        </li>
      </ul>
    </div>
    <template v-if="props.currentState === 'blacklisted-noappeal'">
      <h3 class="panel-form__subtitle">
        {{ t('Collaboration.panels.receiveCvBlacklisted.cannotAppeal.title') }}
      </h3>
      <div class="panel-form__animation">
        <BlackHole
          v-bind="{ ...DEFAULT_PROPS, mode: 'disintegration' }"
          ref="animRef"
          @phase="(phase) => blackHoleVerdict.phases.push(phase)"
          @finished="blackHoleVerdict.replayable = true"
        />
        <button
          v-if="blackHoleVerdict.phases.includes('verdict')"
          class="panel-form__animation-replay"
          @click="() => {
            blackHoleVerdict.phases = [];
            blackHoleVerdict.replayable = false;
            animRef?.replay();
          }"
        >
          Replay
        </button>
      </div>
      <Quote>
        <Transition name="quote">
          <p v-show="blackHoleVerdict.phases.includes('intro')">
            {{ t('Collaboration.panels.receiveCvBlacklisted.cannotAppeal.quote.line1') }}
          </p>
        </Transition>
        <Transition name="quote">
          <p v-show="blackHoleVerdict.phases.includes('orbit')">
            {{ t('Collaboration.panels.receiveCvBlacklisted.cannotAppeal.quote.line2') }}
          </p>
        </Transition>
        <Transition name="quote">
          <i18n-t
            v-show="blackHoleVerdict.phases.includes('approach')"
            keypath="Collaboration.panels.receiveCvBlacklisted.cannotAppeal.quote.line3"
            tag="p"
          >
            <template #line4>
              <Transition name="quote">
                <span v-show="blackHoleVerdict.phases.includes('disintegration')">
                  {{ t('Collaboration.panels.receiveCvBlacklisted.cannotAppeal.quote.line4') }}
                </span>
              </Transition>
            </template>
          </i18n-t>
        </Transition>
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
    </template>
    <template v-else>
      <h3 class="panel-form__subtitle">
        {{ t('Collaboration.panels.receiveCvBlacklisted.canAppeal.orbitWarning') }}
      </h3>
      <div class="panel-form__animation">
        <BlackHole v-bind="{ ...DEFAULT_PROPS, mode: 'orbit' }" />
      </div>
      <h3 class="panel-form__subtitle">
        {{ t('Collaboration.panels.receiveCvBlacklisted.canAppeal.title') }}
      </h3>
      <form class="panel-form__form" @submit.prevent="emit('submit')">
        <MaterialFormFieldLine>
          <MaterialFormTextarea
            v-model="v$.appealMessage.$model"
            :validator="v$.appealMessage"
            variant="box"
            :label="t('Collaboration.panels.form.fields.appealMessage.label')"
            name="appealMessage"
            required
            :maxlength="1000"
            :placeholder="t('Collaboration.panels.form.fields.appealMessage.placeholder')"
          />
        </MaterialFormFieldLine>
        <span class="panel-form__mandatory">
          {{ t('Collaboration.panels.form.mandatoryFields') }}
        </span>
        <Quote>
          <p>
            {{ t('Collaboration.panels.receiveCvBlacklisted.canAppeal.quote') }}
          </p>
        </Quote>
        <MaterialFormFieldLine :size="2">
          <template #field0>
            <MaterialButton
              type="button"
              class="panel-form__submit"
              :modifiers="{ secondary: true, inverted: true }"
              @click="emit('pop')"
            >
              {{ t('Collaboration.panels.form.submit.retry') }}
            </MaterialButton>
          </template>
          <template #field1>
            <MaterialButton
              type="submit"
              class="panel-form__submit"
              :modifiers="{ secondary: true }"
              :disabled="busy || v$.$invalid"
            >
              {{ t('Collaboration.panels.form.submit.appeal') }}
            </MaterialButton>
          </template>
        </MaterialFormFieldLine>
      </form>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { Validation } from '@vuelidate/core';
import { reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import MaterialButton from '@/components/Materials/Button/index.vue';
import MaterialFormFieldLine from '@/components/Materials/Form/FieldLine.vue';
import MaterialFormTextarea from '@/components/Materials/Form/Textarea.vue';
import BlackHole from '@/views/AnimationPage/animations/BlackHole/index.vue';
import Quote from '@/views/Collaboration/Quote.vue';

import { DEFAULT_PROPS } from '@/views/AnimationPage/animations/BlackHole/gui';
import type { AnimationPhase } from '@/views/AnimationPage/animations/BlackHole/i';
import type { FormType } from '@/views/Collaboration';

const { t } = useI18n();

const emit = defineEmits<{
  submit: [];
  pop: [];
}>();

const animRef = ref<InstanceType<typeof BlackHole> | null>(null);

const v$ = defineModel<Validation>('vuelidate');

const props = defineProps<{
  busy: boolean;
  currentState: FormType;
  globalMessages: Array<string>;
}>();

const blackHoleVerdict = reactive<{
  phases: AnimationPhase[];
  replayable: boolean;
}>({
  phases: [],
  replayable: false,
});
</script>
