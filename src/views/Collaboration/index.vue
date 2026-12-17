<template>
  <main class="collaboration-view">
    <AppHeader hideTitle />

    <div :class="GenerateModifiers('collaboration-content', {
      large: activePanel === 'contractTypes',
    })">
      <h1 class="content__title">
        {{ t('Collaboration.title') }}
      </h1>

      <nav class="content__nav">
        <button
          :class="GenerateModifiers('content__button', {
            active: activePanel === 'contractTypes',
          })"
          @click="actions.handleClickNav('contractTypes')"
        >
          <span v-icon:handshake />
          <span>{{ t('Collaboration.nav.contractTypes') }}</span>
        </button>
        <button
          :class="GenerateModifiers('content__button', {
            active: activePanel === 'receiveCv',
          })"
          @click="actions.handleClickNav('receiveCv')"
        >
          <span v-icon:file />
          <span>{{ t('Collaboration.nav.receiveCv') }}</span>
        </button>
      </nav>

      <div class="content__panels">
        <ContractTypeFreelance v-if="activePanel === 'contractTypes'" />
        <ContractTypeCdi v-if="activePanel === 'contractTypes'" />

        <ReceiveForm
          v-if="activePanel === 'receiveCv' && currentState === 'form'"
          v-model:vuelidate="v$"
          :busy="busy"
          :sendSkillsPortfolio="form.sendSkillsPortfolio"
          :globalField="globalField"
          @submit="actions.handleSubmitRegular"
        />

        <ReceiveFormSuccess
          v-if="activePanel === 'receiveCv'"
          :currentState="currentState"
        />

        <ReceiveFormError
          v-if="activePanel === 'receiveCv'"
          :currentState="currentState"
          :globalMessages="globalMessages"
          @pop="actions.popStackBack"
        />

        <ReceiveFormBlacklisted
          v-if="activePanel === 'receiveCv'"
          v-model:vuelidate="v$"
          :busy="busy"
          :currentState="currentState"
          :globalMessages="globalMessages"
          @submit="actions.handleSubmitAppeal"
          @pop="actions.popStackBack"
        />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useVuelidate } from '@vuelidate/core';
import {
 email,
 helpers,
 maxLength,
 required,
 requiredIf,
} from '@vuelidate/validators';
import {
  computed,
  reactive,
  ref,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';
import { useReCaptcha } from 'vue-recaptcha-v3';

import AppHeader from '@/components/App/Header.vue';
import ContractTypeCdi from '@/views/Collaboration/panels/ContractTypeCdi.vue';
import ContractTypeFreelance from '@/views/Collaboration/panels/ContractTypeFreelance.vue';
import ReceiveForm from '@/views/Collaboration/panels/ReceiveForm.vue';
import ReceiveFormBlacklisted from '@/views/Collaboration/panels/ReceiveFormBlacklisted.vue';
import ReceiveFormError from '@/views/Collaboration/panels/ReceiveFormError.vue';
import ReceiveFormSuccess from '@/views/Collaboration/panels/ReceiveFormSuccess.vue';

import { analyticsStore } from '@/core/analytics/store';
import axiosInstance from '@/core/services/Axios';
import { useApiErrors } from '@/components/Materials/Form/useApiFormError';

import type { FormType } from '@/views/Collaboration';

const { executeRecaptcha, recaptchaLoaded } = useReCaptcha()!;
const { t } = useI18n();

const busy = ref(false);
const activePanel = ref<'contractTypes' | 'receiveCv'>('contractTypes');
const externalResults = ref<Record<string, string[]>>({});
const formStack = ref<FormType[]>(['form']);

const currentState = computed(() => formStack.value[formStack.value.length - 1]);

const form = reactive({
  lastName: '',
  firstName: '',
  email: '',
  message: '',
  variant: 'fullstack-vue-node-nest',
  appealMessage: '',
  nextUpdateSubscription: 'no',
  sendSkillsPortfolio: false,
});
const rules = {
  lastName: {
    required: helpers.withMessage(t('AxiosErrors.YupValidation.MANDATORY_FIELD_ERROR'), required),
  },
  firstName: {
    required: helpers.withMessage(t('AxiosErrors.YupValidation.MANDATORY_FIELD_ERROR'), required),
  },
  email: {
    required: helpers.withMessage(t('AxiosErrors.YupValidation.MANDATORY_FIELD_ERROR'), required),
    email: helpers.withMessage(t('AxiosErrors.YupValidation.EMAIL_FORMAT_ERROR'), email),
  },
  message: {
    required: helpers.withMessage(t('AxiosErrors.YupValidation.MANDATORY_FIELD_ERROR'), required),
    maxLength: helpers.withMessage(t('AxiosErrors.YupValidation.MAXIMUM_FIELD_LENGTH_ERROR'), maxLength(1000)),
  },
  variant: {
    required: helpers.withMessage(t('AxiosErrors.YupValidation.MANDATORY_FIELD_ERROR'), required),
    oneOf: helpers.withMessage(t('AxiosErrors.YupValidation.UNKNOWN_DOCUMENT_VARIANT_ERROR'), (val: string) => ['generic', 'frontend-generic', 'frontend-vue', 'frontend-react', 'fullstack-vue-node-nest', 'backend-node-nest'].includes(val)),
  },
  appealMessage: {
    required: helpers.withMessage(t('AxiosErrors.YupValidation.MANDATORY_FIELD_ERROR'), requiredIf(() => currentState.value === 'blacklisted')),
    maxLength: helpers.withMessage(t('AxiosErrors.YupValidation.MAXIMUM_FIELD_LENGTH_ERROR'), maxLength(1000)),
  },
  nextUpdateSubscription: {},
  sendSkillsPortfolio: {},
};

const v$ = useVuelidate(rules, form, {
  $scope: 'Form',
  $externalResults: externalResults,
});

const {
  handleApiError,
  clearApiErrors,
  setCustomMessageHandler,
  globalMessages,
  globalField,
} = useApiErrors(externalResults, v$);

// Handles the case where the company is blacklisted and provides a reason for it.
// It also checks if the user can appeal the decision or not.
setCustomMessageHandler('BLACKLISTED_COMPAGNY_ERROR', (error) => {
  const { canAppeal, reason } = error.details as { canAppeal: boolean; reason: string[] };
  formStack.value.push(canAppeal ? 'blacklisted' : 'blacklisted-noappeal');

  return reason;
});

const actions = {
  handleClickNav(type: 'contractTypes' | 'receiveCv', auto: boolean = false) {
    activePanel.value = type;
    analyticsStore.actions.onChangecollaborationTab({
      type,
      auto,
    });
  },
  popStackBack() {
    if (formStack.value.length > 1) {
      formStack.value.pop();
    }
    clearApiErrors();
  },
  async handleSubmitRegular() {
    clearApiErrors();
    busy.value = true;

    analyticsStore.actions.onFormSubmitEvent({
      type: 'default',
      domain: form.email.substring(form.email.indexOf('@')),
    });

    try {
      await recaptchaLoaded();
      const token = await executeRecaptcha('makeRequest');

      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        message: form.message,
        variant: form.variant,
        nextUpdateSubscription: form.nextUpdateSubscription,
        sendSkillsPortfolio: form.sendSkillsPortfolio,
        token,
      };
      await axiosInstance.post<number>('requests/cv', payload);
      formStack.value.push('form-success');
    } catch (e) {
      handleApiError(e);

      // Runs only if the error is not a blacklist error,
      // because the blacklist error already pushes the correct state to the stack
      if (formStack.value.length === 1 && globalMessages.value.length > 0) {
        formStack.value.push('form-error');
      }
    } finally {
      busy.value = false;
    }
  },
  async handleSubmitAppeal() {
    clearApiErrors();
    busy.value = true;

    analyticsStore.actions.onFormSubmitEvent({
      type: 'appeal',
      domain: form.email.substring(form.email.indexOf('@')),
    });

    try {
      await recaptchaLoaded();
      const token = await executeRecaptcha('makeRequest');

      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        message: form.appealMessage,
        token,
      };
      await axiosInstance.post<number>('requests/blacklist_appeal', payload);
      formStack.value.push('blacklisted-success');
    } catch (e) {
      handleApiError(e);
      formStack.value.push('blacklisted-error');
    } finally {
      busy.value = false;
    }
  },
};

watch(() => form, () => {
  clearApiErrors();
}, { deep: true });
</script>

<style lang="scss" src="./index.scss">
</style>
