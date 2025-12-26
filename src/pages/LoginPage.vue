<script setup lang="ts">
import { ref } from 'vue';
import { Notify } from 'quasar';
import { userService } from '../services/user.service';
import BaseInput from '../components/base/BaseInput.vue';
import BaseButton from '../components/base/BaseButton.vue';

const username = ref('');
const password = ref('');
const loading = ref(false);

const handleLogin = async () => {
  if (!username.value || !password.value) {
    Notify.create({
      type: 'negative',
      message: 'Preencha usuário e senha',
      position: 'top',
    });
    return;
  }

  loading.value = true;

  try {
    // Log para debug
    console.log('Tentando login com:', { username: username.value, password: password.value });

    // Autentica diretamente com o serviço
    const authenticatedUser = await userService.authenticate({
      username: username.value,
      password: password.value,
    });

    console.log('Usuário autenticado:', authenticatedUser);

    if (authenticatedUser) {
      // Salva manualmente no localStorage (sem usar a store)
      const token = `token-${authenticatedUser.id}-${Date.now()}`;
      localStorage.setItem('auth_user', JSON.stringify(authenticatedUser));
      localStorage.setItem('auth_token', token);

      Notify.create({
        type: 'positive',
        message: 'Login realizado com sucesso!',
        position: 'top',
      });

      // Aguarda um pouco e redireciona com hash router
      setTimeout(() => {
        window.location.href = '/#/dashboard';
      }, 500);
    } else {
      Notify.create({
        type: 'negative',
        message: 'Usuário ou senha inválidos',
        position: 'top',
      });
    }
  } catch (error) {
    console.error('Erro no login:', error);
    Notify.create({
      type: 'negative',
      message: 'Erro ao fazer login',
      position: 'top',
    });
  } finally {
    loading.value = false;
  }
};

const handleSubmit = (e: Event) => {
  e.preventDefault();
  handleLogin();
};

const resetData = () => {
  localStorage.clear();
  Notify.create({
    type: 'info',
    message: 'Dados resetados! Recarregue a página.',
    position: 'top',
  });
  setTimeout(() => {
    window.location.reload();
  }, 1000);
};
</script>

<template>
  <q-layout>
    <q-page-container>
      <q-page class="flex flex-center bg-gradient">
        <q-card class="login-card q-pa-lg">
          <q-card-section class="text-center q-pb-md">
            <div class="text-h4 text-weight-bold text-primary">SRF</div>
            <div class="text-subtitle2 text-grey-7">Sistema de Registro de Funcionário</div>
          </q-card-section>

          <q-card-section>
            <form @submit="handleSubmit">
              <div class="q-gutter-md">
                <BaseInput
                  v-model="username"
                  label="Usuário"
                  placeholder="Digite seu usuário"
                  icon="person"
                  :required="true"
                  autocomplete="username"
                />

                <BaseInput
                  v-model="password"
                  label="Senha"
                  type="password"
                  placeholder="Digite sua senha"
                  icon="lock"
                  :required="true"
                  autocomplete="current-password"
                />

                <BaseButton
                  label="Entrar"
                  type="submit"
                  color="primary"
                  :full-width="true"
                  :loading="loading"
                  size="lg"
                  class="q-mt-md"
                />
              </div>
            </form>
          </q-card-section>

          <q-card-section class="text-center">
            <div class="text-caption text-grey-7">
              <strong>Usuários de teste:</strong>
              <br />
              admin / admin123 (Todas permissões)
              <br />
              gestor / gestor123 (Gerenciar funcionários)
              <br />
              operador / operador123 (Apenas visualização)
            </div>
          </q-card-section>
        </q-card>

        <!-- Botão de Reset no canto inferior direito -->
        <q-btn
          round
          color="warning"
          icon="refresh"
          size="md"
          class="reset-btn"
          @click="resetData"
        >
          <q-tooltip>Resetar dados do sistema</q-tooltip>
        </q-btn>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<style scoped lang="scss">
.bg-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 100%;
  max-width: 450px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.reset-btn {
  position: fixed;
  bottom: 24px;
  right: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
