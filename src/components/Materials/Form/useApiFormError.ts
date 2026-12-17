import type { Validation } from '@vuelidate/core';
import axios from 'axios';
import {
  nextTick,
  type Ref,
  ref,
  toRef,
} from 'vue';

import type { ApiResponseError, CustomValidationError } from '@/core/services/Axios';

type ExternalErrors = Record<string, string[]>;
type ApiMessages = Record<string, string | string[]>;

function normalizeMessages(message: ApiMessages) {
  const fieldErrors: ExternalErrors = {};
  let globalErrors: string[] = [];

  Object.entries(message).forEach(([field, value]) => {
    const messages = Array.isArray(value) ? value : [value];

    if (field === '_root') {
      globalErrors = messages;
    } else {
      fieldErrors[field] = messages;
    }
  });

  return { fieldErrors, globalErrors };
}

export function useApiErrors(
  externalResults: Ref<ExternalErrors>,
  v$: Ref<Validation>,
) {
  const globalMessages = ref<string[]>([]);
  const customMessageHandlers: Record<string, (error: CustomValidationError) => string[]> = {};

  function setCustomMessageHandler(
    messageId: string,
    handler: (error: CustomValidationError) => string[],
  ) {
    customMessageHandlers[messageId] = handler;
  }

  function clearApiErrors() {
    externalResults.value = {};
    globalMessages.value = [];
    v$.value.$clearExternalResults();
  }

  function handleApiError(error: unknown) {
    if (!axios.isAxiosError<ApiResponseError>(error)) return;

    const response = error.response?.data;
    if (!response) return;

    clearApiErrors();

    switch (response.type) {
      case 'YupValidation': {
        const { fieldErrors, globalErrors } = normalizeMessages(response.message);
        externalResults.value = fieldErrors;
        globalMessages.value = globalErrors;
        break;
      }

      case 'CustomValidation': {
        if (typeof response.message === 'string') {
          if (customMessageHandlers[response.originalMessage as string]) {
            const reason = customMessageHandlers[response.originalMessage as string](response);
            nextTick(() => {
              globalMessages.value = reason;
            });
          } else {
            globalMessages.value = [response.message];
          }
        } else {
          const { fieldErrors, globalErrors } = normalizeMessages(response.message);
          externalResults.value = fieldErrors;
          globalMessages.value = globalErrors;
        }
        break;
      }

      case 'ReCaptchaV3':
        globalMessages.value = [response.message];
        break;
    }
  }

  return {
    handleApiError,
    clearApiErrors,
    setCustomMessageHandler,
    globalMessages,
    globalField: {
      invalid: toRef(true),
      dirty: toRef(true),
      messages: globalMessages,
    },
  };
}