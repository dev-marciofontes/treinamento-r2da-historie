<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import type { Employee } from '../../types';
import { EmploymentStatus, PermissionType } from '../../types';
import { employeeService } from '../../services/employee.service';
import { hasPermission } from '../../utils/permissions';
import BaseButton from '../../components/base/BaseButton.vue';
import BaseTable from '../../components/base/BaseTable.vue';
import BaseInput from '../../components/base/BaseInput.vue';

const $q = useQuasar();
const router = useRouter();

const employees = ref<Employee[]>([]);
const loading = ref(false);
const filter = ref('');
const selected = ref<Employee[]>([]);

const canCreate = computed(() => hasPermission(PermissionType.CRIAR_FUNCIONARIO));
const canEdit = computed(() => hasPermission(PermissionType.EDITAR_FUNCIONARIO));
const canDelete = computed(() => hasPermission(PermissionType.DELETAR_FUNCIONARIO));

const columns = [
  {
    name: 'fullName',
    label: 'Nome',
    field: (row: Employee) => `${row.firstName} ${row.lastName}`,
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
    name: 'position',
    label: 'Cargo',
    field: 'position',
    align: 'left' as const,
    sortable: true,
  },
  {
    name: 'department',
    label: 'Departamento',
    field: 'department',
    align: 'left' as const,
    sortable: true,
  },
  {
    name: 'status',
    label: 'Status',
    field: 'status',
    align: 'center' as const,
    sortable: true,
  },
  {
    name: 'actions',
    label: 'Ações',
    field: '',
    align: 'center' as const,
  },
];

const loadEmployees = async () => {
  loading.value = true;
  try {
    employees.value = await employeeService.getAll();
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Erro ao carregar funcionários',
      position: 'top',
    });
  } finally {
    loading.value = false;
  }
};

const createEmployee = () => {
  router.push('/employees/new');
};

const editEmployee = (employee: Employee) => {
  router.push(`/employees/${employee.id}/edit`);
};

const deleteEmployee = async (employee: Employee) => {
  $q.dialog({
    title: 'Confirmar exclusão',
    message: `Deseja realmente excluir ${employee.firstName} ${employee.lastName}?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await employeeService.delete(employee.id);
      $q.notify({
        type: 'positive',
        message: 'Funcionário excluído com sucesso',
        position: 'top',
      });
      await loadEmployees();
    } catch {
      $q.notify({
        type: 'negative',
        message: 'Erro ao excluir funcionário',
        position: 'top',
      });
    }
  });
};

const deleteSelected = async () => {
  if (selected.value.length === 0) return;

  $q.dialog({
    title: 'Confirmar exclusão',
    message: `Deseja realmente excluir ${selected.value.length} funcionário(s)?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      const ids = selected.value.map((e) => e.id);
      await employeeService.deleteMany(ids);
      $q.notify({
        type: 'positive',
        message: `${selected.value.length} funcionário(s) excluído(s) com sucesso`,
        position: 'top',
      });
      selected.value = [];
      await loadEmployees();
    } catch {
      $q.notify({
        type: 'negative',
        message: 'Erro ao excluir funcionários',
        position: 'top',
      });
    }
  });
};

const getStatusColor = (status: EmploymentStatus) => {
  const colors = {
    [EmploymentStatus.ACTIVE]: 'positive',
    [EmploymentStatus.INACTIVE]: 'grey',
    [EmploymentStatus.ON_LEAVE]: 'warning',
    [EmploymentStatus.TERMINATED]: 'negative',
  };
  return colors[status] || 'grey';
};

const getStatusLabel = (status: EmploymentStatus) => {
  const labels = {
    [EmploymentStatus.ACTIVE]: 'Ativo',
    [EmploymentStatus.INACTIVE]: 'Inativo',
    [EmploymentStatus.ON_LEAVE]: 'Em Licença',
    [EmploymentStatus.TERMINATED]: 'Desligado',
  };
  return labels[status] || status;
};

onMounted(() => {
  loadEmployees();
});
</script>

<template>
  <q-page padding>
    <div class="q-mb-md row items-center justify-between">
      <div>
        <div class="text-h5 text-weight-bold">Funcionários</div>
        <div class="text-caption text-grey-7">Gerenciamento de funcionários</div>
      </div>
      <div class="row q-gutter-sm">
        <BaseButton
          v-if="canDelete && selected.length > 0"
          label="Excluir Selecionados"
          color="negative"
          icon="delete"
          @click="deleteSelected"
        />
        <BaseButton
          v-if="canCreate"
          label="Novo Funcionário"
          color="primary"
          icon="add"
          @click="createEmployee"
        />
      </div>
    </div>

    <q-card flat bordered>
      <q-card-section>
        <div class="row q-gutter-md q-mb-md">
          <div class="col">
            <BaseInput
              v-model="filter"
              placeholder="Buscar funcionários..."
              icon="search"
              :clearable="true"
            />
          </div>
        </div>

        <BaseTable
          v-model:selected="selected"
          :rows="employees"
          :columns="columns"
          :loading="loading"
          :filter="filter"
          :selection="canDelete ? 'multiple' : 'none'"
          row-key="id"
        >
          <template #body-cell-status="props">
            <q-td :props="props">
              <q-badge :color="getStatusColor(props.row.status)">
                {{ getStatusLabel(props.row.status) }}
              </q-badge>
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
                @click="editEmployee(props.row)"
              >
                <q-tooltip>Editar</q-tooltip>
              </q-btn>
              <q-btn
                v-if="canDelete"
                flat
                round
                dense
                icon="delete"
                color="negative"
                @click="deleteEmployee(props.row)"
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
