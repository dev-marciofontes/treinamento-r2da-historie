<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useQuasar } from 'quasar';
import type { UserDTO } from '../../types';
import { PermissionType } from '../../types';
import { userService } from '../../services/user.service';
import { defaultPermissions } from '../../mocks/data';
import BaseButton from '../../components/base/BaseButton.vue';
import BaseInput from '../../components/base/BaseInput.vue';

const $q = useQuasar();
const router = useRouter();
const route = useRoute();

const isEditMode = computed(() => !!route.params.id);
const userId = computed(() => route.params.id as string);

const loading = ref(false);
const saving = ref(false);

const form = ref<UserDTO>({
  username: '',
  email: '',
  fullName: '',
  isActive: true,
  permissions: [],
});

const permissionOptions = defaultPermissions.map((p) => ({
  label: p.name,
  value: p.type,
  description: p.description,
}));

const loadUser = async () => {
  if (!isEditMode.value) return;

  loading.value = true;
  try {
    const user = await userService.getById(userId.value);
    if (user) {
      form.value = {
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        isActive: user.isActive,
        permissions: user.permissions,
      };
    } else {
      $q.notify({
        type: 'negative',
        message: 'Usuário não encontrado',
        position: 'top',
      });
      router.push('/users');
    }
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Erro ao carregar usuário',
      position: 'top',
    });
  } finally {
    loading.value = false;
  }
};

// Computed para o campo password
const passwordValue = computed({
  get: () => form.value.password || '',
  set: (value: string) => {
    if (value) {
      form.value.password = value;
    } else {
      delete form.value.password;
    }
  },
});

const handleSubmit = async () => {
  saving.value = true;
  try {
    if (isEditMode.value) {
      await userService.update(userId.value, form.value);
      $q.notify({
        type: 'positive',
        message: 'Usuário atualizado com sucesso',
        position: 'top',
      });
    } else {
      await userService.create(form.value);
      $q.notify({
        type: 'positive',
        message: 'Usuário criado com sucesso',
        position: 'top',
      });
    }
    router.push('/users');
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: error instanceof Error ? error.message : 'Erro ao salvar usuário',
      position: 'top',
    });
  } finally {
    saving.value = false;
  }
};

const cancel = () => {
  router.push('/users');
};

const selectAllPermissions = () => {
  form.value.permissions = Object.values(PermissionType);
};

const clearAllPermissions = () => {
  form.value.permissions = [];
};

onMounted(async () => {
  await loadUser();
});
</script>

<template>
  <q-page padding>
    <div class="q-mb-md">
      <div class="text-h5 text-weight-bold">{{ isEditMode ? 'Editar' : 'Novo' }} Usuário</div>
      <div class="text-caption text-grey-7">Preencha os dados do usuário</div>
    </div>

    <q-card flat bordered>
      <q-card-section v-if="loading">
        <q-skeleton height="400px" />
      </q-card-section>

      <q-form v-else @submit.prevent="handleSubmit">
        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <BaseInput
                v-model="form.username"
                label="Nome de Usuário"
                placeholder="Digite o nome de usuário"
                :required="true"
                :readonly="isEditMode"
                hint="Não pode ser alterado após criação"
              />
            </div>

            <div class="col-12 col-md-6">
              <BaseInput
                v-model="form.fullName"
                label="Nome Completo"
                placeholder="Digite o nome completo"
                :required="true"
              />
            </div>

            <div class="col-12 col-md-6">
              <BaseInput
                v-model="form.email"
                label="Email"
                type="email"
                placeholder="exemplo@email.com"
                :required="true"
              />
            </div>

            <div v-if="!isEditMode" class="col-12 col-md-6">
              <BaseInput
                v-model="passwordValue"
                label="Senha"
                type="password"
                placeholder="Digite a senha"
                hint="Senha padrão: senha123 se deixar em branco"
              />
            </div>

            <div class="col-12 col-md-6">
              <q-toggle v-model="form.isActive" label="Usuário Ativo" color="primary" />
            </div>

            <div class="col-12">
              <q-separator class="q-my-md" />
              <div class="text-h6 q-mb-md">
                Permissões
                <q-btn
                  flat
                  dense
                  label="Selecionar Todas"
                  size="sm"
                  class="q-ml-md"
                  @click="selectAllPermissions"
                />
                <q-btn flat dense label="Limpar Todas" size="sm" @click="clearAllPermissions" />
              </div>

              <div class="row q-col-gutter-sm">
                <div
                  v-for="option in permissionOptions"
                  :key="option.value"
                  class="col-12 col-sm-6 col-md-4"
                >
                  <q-checkbox v-model="form.permissions" :val="option.value" :label="option.label">
                    <q-tooltip>{{ option.description }}</q-tooltip>
                  </q-checkbox>
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-px-md q-pb-md">
          <BaseButton label="Cancelar" flat @click="cancel" />
          <BaseButton label="Salvar" type="submit" color="primary" :loading="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-page>
</template>
