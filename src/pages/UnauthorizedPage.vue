<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goBack = () => {
  router.push('/dashboard');
};
</script>

<template>
  <q-page class="flex flex-center">
    <div class="text-center">
      <q-icon name="block" size="120px" color="negative" />
      <div class="text-h4 q-mt-md text-weight-bold">Acesso Negado</div>
      <div class="text-subtitle1 text-grey-7 q-mt-sm">
        Você não tem permissão para acessar esta página.
      </div>
      <q-btn label="Voltar ao Dashboard" color="primary" class="q-mt-lg" @click="goBack" />
    </div>
  </q-page>
</template>
