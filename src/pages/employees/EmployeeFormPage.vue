<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useQuasar } from 'quasar';
import type { EmployeeDTO } from '../../types';
import { EmploymentStatus } from '../../types';
import { employeeService } from '../../services/employee.service';

import BaseButton from '../../components/base/BaseButton.vue';
import BaseInput from '../../components/base/BaseInput.vue';
import { getCurrentUser } from '../../utils/permissions';

const $q = useQuasar();
const router = useRouter();
const route = useRoute();

const isEditMode = computed(() => !!route.params.id);
const employeeId = computed(() => route.params.id as string);

const loading = ref(false);
const saving = ref(false);

const form = ref<EmployeeDTO>({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  position: '',
  department: '',
  salary: 0,
  hireDate: new Date(),
  status: EmploymentStatus.ACTIVE,
});

const statusOptions = [
  { label: 'Ativo', value: EmploymentStatus.ACTIVE },
  { label: 'Inativo', value: EmploymentStatus.INACTIVE },
  { label: 'Em Licença', value: EmploymentStatus.ON_LEAVE },
  { label: 'Desligado', value: EmploymentStatus.TERMINATED },
];

const departments = ref<string[]>([]);
const positions = ref<string[]>([]);

const loadEmployee = async () => {
  if (!isEditMode.value) return;

  loading.value = true;
  try {
    const employee = await employeeService.getById(employeeId.value);
    if (employee) {
      form.value = {
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        phone: employee.phone,
        position: employee.position,
        department: employee.department,
        salary: employee.salary,
        hireDate: employee.hireDate,
        status: employee.status,
      };
    } else {
      $q.notify({
        type: 'negative',
        message: 'Funcionário não encontrado',
        position: 'top',
      });
      router.push('/employees');
    }
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Erro ao carregar funcionário',
      position: 'top',
    });
  } finally {
    loading.value = false;
  }
};

// Computed property para converter Date para string no formato YYYY-MM-DD
const hireDateString = computed({
  get: () => {
    if (!form.value.hireDate) return '';
    const date =
      form.value.hireDate instanceof Date ? form.value.hireDate : new Date(form.value.hireDate);
    return date.toISOString().split('T')[0];
  },
  set: (value: string) => {
    form.value.hireDate = value ? new Date(value) : new Date();
  },
});

const loadOptions = async () => {
  departments.value = await employeeService.getDepartments();
  positions.value = await employeeService.getPositions();
};

const handleSubmit = async () => {
  saving.value = true;
  try {
    if (isEditMode.value) {
      await employeeService.update(employeeId.value, form.value);
      $q.notify({
        type: 'positive',
        message: 'Funcionário atualizado com sucesso',
        position: 'top',
      });
    } else {
      const user = getCurrentUser();
      await employeeService.create(form.value, user?.id || '');
      $q.notify({
        type: 'positive',
        message: 'Funcionário criado com sucesso',
        position: 'top',
      });
    }
    router.push('/employees');
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: error instanceof Error ? error.message : 'Erro ao salvar funcionário',
      position: 'top',
    });
  } finally {
    saving.value = false;
  }
};

const cancel = () => {
  router.push('/employees');
};

onMounted(async () => {
  await loadOptions();
  await loadEmployee();
});
</script>

<template>
  <q-page padding>
    <div class="q-mb-md">
      <div class="text-h5 text-weight-bold">{{ isEditMode ? 'Editar' : 'Novo' }} Funcionário</div>
      <div class="text-caption text-grey-7">Preencha os dados do funcionário</div>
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
                v-model="form.firstName"
                label="Primeiro Nome"
                placeholder="Digite o primeiro nome"
                :required="true"
              />
            </div>

            <div class="col-12 col-md-6">
              <BaseInput
                v-model="form.lastName"
                label="Sobrenome"
                placeholder="Digite o sobrenome"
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

            <div class="col-12 col-md-6">
              <BaseInput
                v-model="form.phone"
                label="Telefone"
                type="tel"
                placeholder="(00) 00000-0000"
                :required="true"
              />
            </div>

            <div class="col-12 col-md-6">
              <q-select
                v-model="form.position"
                outlined
                label="Cargo"
                :options="positions"
                use-input
                input-debounce="0"
                new-value-mode="add-unique"
                :rules="[(val) => !!val || 'Campo obrigatório']"
              />
            </div>

            <div class="col-12 col-md-6">
              <q-select
                v-model="form.department"
                outlined
                label="Departamento"
                :options="departments"
                use-input
                input-debounce="0"
                new-value-mode="add-unique"
                :rules="[(val) => !!val || 'Campo obrigatório']"
              />
            </div>

            <div class="col-12 col-md-6">
              <BaseInput
                v-model.number="form.salary"
                label="Salário"
                type="number"
                placeholder="0.00"
                prefix="R$"
                :required="true"
              />
            </div>

            <div class="col-12 col-md-6">
              <q-input
                v-model="hireDateString"
                outlined
                label="Data de Contratação"
                type="date"
                :rules="[(val) => !!val || 'Campo obrigatório']"
              />
            </div>

            <div class="col-12 col-md-6">
              <q-select
                v-model="form.status"
                outlined
                label="Status"
                :options="statusOptions"
                emit-value
                map-options
                :rules="[(val) => !!val || 'Campo obrigatório']"
              />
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
