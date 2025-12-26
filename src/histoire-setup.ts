import { defineSetupVue3 } from '@histoire/plugin-vue';
import { Quasar, Notify, Dialog } from 'quasar';
import iconSet from 'quasar/icon-set/material-icons';
import '@quasar/extras/material-icons/material-icons.css';
import 'quasar/dist/quasar.css';
import './css/app.scss';

export const setupVue3 = defineSetupVue3(({ app }) => {
  // Instala o Quasar com configuração mínima para SSR
  app.use(Quasar, {
    plugins: {
      Notify,
      Dialog,
    },
    iconSet,
  });
});
