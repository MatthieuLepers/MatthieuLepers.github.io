import { createApp } from 'vue';
import { VueReCaptcha } from 'vue-recaptcha-v3';

import App from '@/App.vue';

import { vIcon } from '@/directives/v-icon';
import DateFormat from '@/plugins/DateFormat';
import GenerateModifiers from '@/plugins/GenerateModifiers';
import i18n from '@/plugins/i18n';
import router from '@/plugins/router';

window.history.scrollRestoration = 'manual';

const app = createApp(App);

app.directive('icon', vIcon);

app.use(router);
app.use(i18n);
app.use(GenerateModifiers);
app.use(DateFormat);
app.use(VueReCaptcha, {
  siteKey: import.meta.env.VITE_GOOGLE_RECAPTCHA_CLIENT,
  loaderOptions: {
    useRecaptchaNet: true,
    autoHideBadge: true,
  },
});
app.mount('#app');
