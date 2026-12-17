<template>
  <div class="content__panel panel-form" v-if="v$">
    <h2 class="panel-form__title">
      {{ t('Collaboration.panels.receiveCv.title') }}
    </h2>
    <Quote>
      <p v-for="(text, i) in (tm('Collaboration.panels.receiveCv.quotes') as Array<string>)" :key="i">
        <strong v-if="i === (tm('Collaboration.panels.receiveCv.quotes') as Array<string>).length - 1">
          <strong><u>{{ rt(text) }}</u></strong>
        </strong>
        <template v-else>
          {{ rt(text) }}
        </template>
      </p>
    </Quote>

    <form class="panel-form__form" @submit.prevent="emit('submit')">
      <MaterialFormFieldLine v-if="globalField.messages.value.length">
        <MaterialFormMessageList :field="globalField" />
      </MaterialFormFieldLine>

      <MaterialFormFieldLine :size="2">
        <template #field0>
        <MaterialFormInput
          v-model="v$.lastName.$model"
          :validator="v$.lastName"
          variant="box"
          :label="t('Collaboration.panels.form.fields.lastName.label')"
          name="lastName"
          required
          :placeholder="t('Collaboration.panels.form.fields.lastName.placeholder')"
        />
        </template>
        <template #field1>
          <MaterialFormInput
            v-model="v$.firstName.$model"
            :validator="v$.firstName"
            variant="box"
            :label="t('Collaboration.panels.form.fields.firstName.label')"
            name="firstName"
            required
            :placeholder="t('Collaboration.panels.form.fields.firstName.placeholder')"
          />
        </template>
      </MaterialFormFieldLine>
      <MaterialFormFieldLine>
        <MaterialFormInput
          v-model="v$.email.$model"
          :validator="v$.email"
          variant="box"
          :label="t('Collaboration.panels.form.fields.email.label')"
          name="email"
          type="email"
          required
          :placeholder="t('Collaboration.panels.form.fields.email.placeholder', { at: '@'})"
        />
      </MaterialFormFieldLine>
      <MaterialFormFieldLine>
        <MaterialFormSelect
          v-model="v$.variant.$model"
          :validator="v$.variant"
          :options="options"
          :label="t('Collaboration.panels.form.fields.variant.label')"
          name="variant"
          required
        />
      </MaterialFormFieldLine>
      <MaterialFormFieldLine>
        <MaterialFormTextarea
          v-model="v$.message.$model"
          :validator="v$.message"
          variant="box"
          :label="t('Collaboration.panels.form.fields.message.label')"
          name="message"
          required
          :maxlength="1000"
          :placeholder="t('Collaboration.panels.form.fields.message.placeholder')"
        />
      </MaterialFormFieldLine>
      <span class="panel-form__mandatory">
        {{ t('Collaboration.panels.form.mandatoryFields') }}
      </span>
      <MaterialFormFieldLine>
        <MaterialFormCheckbox
          :value="true"
          :label="t('Collaboration.panels.form.fields.sendSkillsPortfolio.label')"
          name="sendSkillsPortfolio"
          @click="(e, { checked }) => {
            if (v$) v$.sendSkillsPortfolio.$model = checked;
          }"
        />
      </MaterialFormFieldLine>
      <MaterialFormFieldLine>
        <MaterialFormCheckbox
          value="subscribed"
          name="nextUpdateSubscription"
          @click="(e, { checked }) => {
            if (v$) v$.nextUpdateSubscription.$model = checked ? 'subscribed' : 'no';
          }"
        >
          <span>
            {{ t('Collaboration.panels.form.fields.nextUpdateSubscription.label', { count: props.sendSkillsPortfolio ? 2 : 1 }) }}
            <sup>(1)</sup>
        </span>
        </MaterialFormCheckbox>
      </MaterialFormFieldLine>
      <p class="panel-form__consent-warning">
        <sup>(1)</sup> {{ t('Collaboration.panels.form.consentWarning', { count: props.sendSkillsPortfolio ? 2 : 1 }) }}
      </p>
      <MaterialButton
        type="submit"
        class="panel-form__submit"
        :modifiers="{ secondary: true }"
        :disabled="busy || v$.$invalid"
      >
        {{ t('Collaboration.panels.form.submit.label') }}
      </MaterialButton>
      <p class="panel-form__submit-warning">
        {{ t('Collaboration.panels.form.submitWarning', { count: props.sendSkillsPortfolio ? 2 : 1 }) }}
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Validation } from '@vuelidate/core';
import { useI18n } from 'vue-i18n';

import MaterialButton from '@/components/Materials/Button/index.vue';
import MaterialFormCheckbox from '@/components/Materials/Form/Checkbox.vue';
import MaterialFormFieldLine from '@/components/Materials/Form/FieldLine.vue';
import MaterialFormInput from '@/components/Materials/Form/Input.vue';
import MaterialFormMessageList from '@/components/Materials/Form/MessageList.vue';
import MaterialFormSelect from '@/components/Materials/Form/Select.vue';
import MaterialFormTextarea from '@/components/Materials/Form/Textarea.vue';
import Quote from '@/views/Collaboration/Quote.vue';

import type { ComboboxOption } from '@/components/Materials/Headless/Combobox';
import type { UseFieldReturn } from '@/components/Materials/Headless/Field';

const { t, tm, rt } = useI18n();

const emit = defineEmits<{
  submit: [];
}>();

const v$ = defineModel<Validation>('vuelidate');

const props = defineProps<{
  busy: boolean;
  sendSkillsPortfolio: boolean;
  globalField: UseFieldReturn['field'];
}>();

const options: Array<ComboboxOption> = [
  {
    label: t('Collaboration.panels.form.fields.variant.options.generic'),
    value: 'generic',
  },
  {
    label: t('Collaboration.panels.form.fields.variant.options.frontendGeneric'),
    value: 'frontend-generic',
  },
  {
    label: t('Collaboration.panels.form.fields.variant.options.frontendVue'),
    value: 'frontend-vue',
  },
  {
    label: t('Collaboration.panels.form.fields.variant.options.fullstackVueNodeNest'),
    value: 'fullstack-vue-node-nest',
  },
  {
    label: t('Collaboration.panels.form.fields.variant.options.backendNodeNest'),
    value: 'backend-node-nest',
  },
];
</script>
