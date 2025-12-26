import { defineConfig } from 'histoire';
import { HstVue } from '@histoire/plugin-vue';
import vue from '@vitejs/plugin-vue';
import { quasar } from '@quasar/vite-plugin';

export default defineConfig({
  plugins: [HstVue()],
  vite: {
    plugins: [
      vue(),
      quasar(),
    ],
  },
  setupFile: './src/histoire-setup.ts',
  theme: {
    title: 'SRF - Sistema de Registro de Funcionário',
    logoHref: '/icons/favicon-128x128.png',
  },
  tree: {
    groups: [
      {
        id: 'base',
        title: 'Componentes Base',
      },
      {
        id: 'forms',
        title: 'Formulários',
      },
      {
        id: 'features',
        title: 'Features',
      },
    ],
  },
});
