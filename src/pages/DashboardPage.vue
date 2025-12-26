<template>
  <q-page padding>
    <!-- Header -->
    <div class="q-mb-lg">
      <div class="text-h4 text-weight-bold">Dashboard</div>
      <div class="text-subtitle1 text-grey-7">Bem-vindo, {{ user?.fullName }}!</div>
    </div>

    <!-- Stats Cards - Using Complex StatsCard Component -->
    <div class="row q-col-gutter-md q-mb-lg">
      <!-- Total Funcionários - Com detalhes e tendência -->
      <div class="col-12 col-sm-6 col-md-3">
        <StatsCard
          title="Total de Funcionários"
          value="156"
          icon="group"
          color="primary"
          :trend="12.5"
          description="Crescimento mensal"
          :loading="loading"
          :details-data="employeeDetails"
          :details-columns="detailsColumns"
          @refresh="handleRefresh"
        />
      </div>

      <!-- Funcionários Ativos - Com tendência positiva -->
      <div class="col-12 col-sm-6 col-md-3">
        <StatsCard
          title="Funcionários Ativos"
          value="142"
          icon="check_circle"
          color="positive"
          :trend="5.3"
          description="vs. mês anterior"
          :loading="loading"
          @refresh="handleRefresh"
        />
      </div>

      <!-- Em Licença - Sem tendência -->
      <div class="col-12 col-sm-6 col-md-3">
        <StatsCard
          title="Em Licença"
          value="8"
          icon="schedule"
          color="warning"
          description="Férias e afastamentos"
          :loading="loading"
          @refresh="handleRefresh"
        />
      </div>

      <!-- Usuários Cadastrados - Com ações customizadas -->
      <div class="col-12 col-sm-6 col-md-3">
        <StatsCard
          title="Usuários Cadastrados"
          value="12"
          icon="person"
          color="info"
          :trend="-2.1"
          description="Contas ativas"
          :loading="loading"
          :actions="[
            { label: 'Ver Usuários', icon: 'visibility', action: () => router.push('/users') },
            { label: 'Novo Usuário', icon: 'add', action: () => router.push('/users/new') }
          ]"
          @refresh="handleRefresh"
        />
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="q-mb-lg">
      <div class="text-h6 text-weight-bold q-mb-md">Ações Rápidas</div>
      <div class="row q-col-gutter-md">
        <div v-for="action in quickActions" :key="action.label" class="col-12 col-sm-6 col-md-3">
          <q-card flat bordered clickable @click="navigateTo(action.route)">
            <q-card-section class="text-center">
              <q-icon :name="action.icon" :color="action.color" size="48px" class="q-mb-sm" />
              <div class="text-body1">{{ action.label }}</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>

    <!-- Info Card -->
    <q-card flat bordered>
      <q-card-section>
        <div class="text-h6 text-weight-bold q-mb-md">
          <q-icon name="info" color="primary" class="q-mr-sm" />
          Suas Permissões
        </div>
        <div class="row q-col-gutter-sm">
          <div v-for="permission in user?.permissions || []" :key="permission" class="col-auto">
            <q-chip color="primary" text-color="white" icon="check">
              {{ permission.replace(/_/g, ' ') }}
            </q-chip>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getCurrentUser, hasPermission } from '../utils/permissions';
import { PermissionType } from '../types';
import type { User } from '../types';
import StatsCard from '../components/dashboard/StatsCard.vue';

const router = useRouter();

// Carrega usuário diretamente do localStorage
const user = computed<User | null>(() => getCurrentUser());
const loading = ref(false);

// Dados de exemplo para detalhes
const employeeDetails = [
  { id: '1', name: 'João Silva', department: 'TI', position: 'Desenvolvedor', status: 'Ativo' },
  { id: '2', name: 'Maria Santos', department: 'RH', position: 'Gerente', status: 'Ativo' },
  { id: '3', name: 'Pedro Oliveira', department: 'Financeiro', position: 'Analista', status: 'Férias' },
  { id: '4', name: 'Ana Costa', department: 'Marketing', position: 'Coordenadora', status: 'Ativo' },
  { id: '5', name: 'Carlos Lima', department: 'TI', position: 'Tech Lead', status: 'Ativo' },
];

const detailsColumns = [
  { name: 'name', label: 'Nome', field: 'name', align: 'left' as const, sortable: true },
  { name: 'department', label: 'Departamento', field: 'department', align: 'left' as const, sortable: true },
  { name: 'position', label: 'Cargo', field: 'position', align: 'left' as const, sortable: true },
  { name: 'status', label: 'Status', field: 'status', align: 'center' as const, sortable: true },
];

const handleRefresh = () => {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
  }, 1500);
};

const quickActions = computed(() => {
  const actions = [];

  if (hasPermission(PermissionType.CRIAR_FUNCIONARIO)) {
    actions.push({
      label: 'Novo Funcionário',
      icon: 'person_add',
      color: 'primary',
      route: '/employees/new',
    });
  }

  if (hasPermission(PermissionType.VISUALIZAR_FUNCIONARIO)) {
    actions.push({
      label: 'Ver Funcionários',
      icon: 'group',
      color: 'secondary',
      route: '/employees',
    });
  }

  if (hasPermission(PermissionType.CRIAR_USUARIO)) {
    actions.push({
      label: 'Novo Usuário',
      icon: 'person_add_alt',
      color: 'accent',
      route: '/users/new',
    });
  }

  if (hasPermission(PermissionType.VISUALIZAR_USUARIO)) {
    actions.push({
      label: 'Ver Usuários',
      icon: 'admin_panel_settings',
      color: 'info',
      route: '/users',
    });
  }

  return actions;
});

const navigateTo = (route: string) => {
  router.push(route);
};
</script>
