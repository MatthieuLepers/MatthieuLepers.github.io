import axios, { type AxiosError } from 'axios';

import i18n from '@/plugins/i18n';

export type ApiResponse = {
  ok: boolean;
  status: number;
};

type ErrorTransformator = {
  [K in ApiResponseError['type']]: (data: Extract<ApiResponseError, { type: K }>) => void;
};

export type ReCaptchaV3Error = {
  type: 'ReCaptchaV3';
  error: string;
  statusCode: number;
  message: string;
  originalMessage: string;
};

export type YupValidationError = {
  type: 'YupValidation';
  error: string;
  statusCode: number;
  message: Record<string, string[]>;
  originalMessage: Record<string, string[]>;
};

export type CustomValidationError = {
  type: 'CustomValidation';
  error: string;
  statusCode: number;
  message: string | Record<string, string>;
  originalMessage: string | Record<string, string>;
  details?: Record<string, unknown>;
};

export type ApiResponseError = ReCaptchaV3Error
  | YupValidationError
  | CustomValidationError
;

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_SERVER_BASE_URL}/api/v1/`,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    const locale = i18n.global.locale.value;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers['Accept-Language'] = locale;

    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      transformErrors(error);
    }

    return Promise.reject(error);
  },
);

function translateErrorMessage(errorType: ApiResponseError['type'], message: string) {
  return i18n.global.te(`AxiosErrors.${errorType}.${message}`)
    ? i18n.global.t(`AxiosErrors.${errorType}.${message}`)
    : message
  ;
}

const TRANSFORMATORS: ErrorTransformator = {
  ReCaptchaV3(data) {
    data.message = translateErrorMessage(data.type, data.message);
  },
  YupValidation(data) {
    Object.entries(data.message).forEach(([field, messages]) => {
      data.message[field] = messages.map((message) => translateErrorMessage(data.type, message));
    });
  },
  CustomValidation(data) {
    data.message = typeof data.message === 'string'
      ? translateErrorMessage(data.type, data.message)
      : Object.fromEntries(
          Object.entries(data.message).map(([field, message]) => [
            field,
            translateErrorMessage(data.type, message),
          ]));
},
};

function transformError<T extends ApiResponseError>(data: T): void {
  const transformator = TRANSFORMATORS[data.type] as (data: T) => void;

  data.originalMessage = data.message;
  transformator(data);
}

export function transformErrors(error: AxiosError<unknown>): void {
  const data = error.response?.data;

  if (
    typeof data !== 'object' ||
    data === null ||
    !('type' in data) ||
    typeof data.type !== 'string' ||
    !(data.type in TRANSFORMATORS)
  ) {
    return;
  }

  transformError(data as ApiResponseError);
}

export default axiosInstance;
