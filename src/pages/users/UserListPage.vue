<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import type { User } from '../../types';
import { PermissionType } from '../../types';
import { userService } from '../../services/user.service';
import { hasPermission, getCurrentUser } from '../../utils/permissions';

import BaseButton from '../../components/base/BaseButton.vue';
import BaseTable from '../../components/base/BaseTable.vue';
import BaseInput from '../../components/base/BaseInput.vue';

const $q = useQuasar();
const router = useRouter();

const currentUser = computed<User | null>(() => getCurrentUser());

const canCreate = computed(() => hasPermission(PermissionType.CRIAR_USUARIO));
const canEdit = computed(() => hasPermission(PermissionType.EDITAR_USUARIO));
const canDelete = computed(() => hasPermission(PermissionType.DELETAR_USUARIO));

const users = ref<User[]>([]);
const loading = ref(false);
const filter = ref('');

const columns = [
  {
    name: 'username',
    label: 'Usuário',
    field: 'username',
    align: 'left' as const,
    sortable: true,
  },
  {
    name: 'fullName',
    label: 'Nome Completo',
    field: 'fullName',
    align: 'left' as const,
    sortable: true,
  },
  {
    name: 'email',
    label: 'Email',
    field: 'email',
    align: 'left' as const,
    sortable: true,
  },
  {
    name: 'isActive',
    label: 'Status',
    field: 'isActive',
    align: 'center' as const,
    sortable: true,
  },
  {
    name: 'permissions',
    label: 'Permissões',
    field: 'permissions',
    align: 'left' as const,
  },
  {
    name: 'actions',
    label: 'Ações',
    field: '',
    align: 'center' as const,
  },
];

const loadUsers = async () => {
  loading.value = true;
  try {
    users.value = await userService.getAll();
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Erro ao carregar usuários',
      position: 'top',
    });
  } finally {
    loading.value = false;
  }
};

const createUser = () => {
  router.push('/users/new');
};

const editUser = (user: User) => {
  router.push(`/users/${user.id}/edit`);
};

const deleteUser = async (user: User) => {
  if (user.id === currentUser.value?.id) {
    $q.notify({
      type: 'warning',
      message: 'Você não pode excluir seu próprio usuário',
      position: 'top',
    });
    return;
  }

  $q.dialog({
    title: 'Confirmar exclusão',
    message: `Deseja realmente excluir o usuário ${user.username}?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await userService.delete(user.id);
      $q.notify({
        type: 'positive',
        message: 'Usuário excluído com sucesso',
        position: 'top',
      });
      await loadUsers();
    } catch {
      $q.notify({
        type: 'negative',
        message: 'Erro ao excluir usuário',
        position: 'top',
      });
    }
  });
};

onMounted(() => {
  loadUsers();
});
</script>

<template>
  <q-page padding>
    <div class="q-mb-md row items-center justify-between">
      <div>
        <div class="text-h5 text-weight-bold">Usuários</div>
        <div class="text-caption text-grey-7">Gerenciamento de usuários do sistema</div>
      </div>
      <BaseButton
        v-if="canCreate"
        label="Novo Usuário"
        color="primary"
        icon="add"
        @click="createUser"
      />
    </div>

    <q-card flat bordered>
      <q-card-section>
        <div class="row q-gutter-md q-mb-md">
          <div class="col">
            <BaseInput
              v-model="filter"
              placeholder="Buscar usuários..."
              icon="search"
              :clearable="true"
            />
          </div>
        </div>

        <BaseTable
          :rows="users"
          :columns="columns"
          :loading="loading"
          :filter="filter"
          row-key="id"
        >
          <template #body-cell-isActive="props">
            <q-td :props="props">
              <q-badge :color="props.row.isActive ? 'positive' : 'grey'">
                {{ props.row.isActive ? 'Ativo' : 'Inativo' }}
              </q-badge>
            </q-td>
          </template>

          <template #body-cell-permissions="props">
            <q-td :props="props">
              <q-badge color="primary" class="q-mr-xs">
                {{ props.row.permissions.length }}
              </q-badge>
              <span class="text-caption">permissões</span>
            </q-td>
          </template>

          <template #body-cell-actions="props">
            <q-td :props="props">
              <q-btn
                v-if="canEdit"
                flat
                round
                dense
                icon="edit"
                color="primary"
                @click="editUser(props.row)"
              >
                <q-tooltip>Editar</q-tooltip>
              </q-btn>
              <q-btn
                v-if="canDelete && props.row.id !== currentUser?.id"
                flat
                round
                dense
                icon="delete"
                color="negative"
                @click="deleteUser(props.row)"
              >
                <q-tooltip>Excluir</q-tooltip>
              </q-btn>
            </q-td>
          </template>
        </BaseTable>
      </q-card-section>
    </q-card>
  </q-page>
</template>
