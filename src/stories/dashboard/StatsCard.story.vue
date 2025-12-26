<script setup lang="ts">
import { ref } from 'vue';
import { logEvent } from 'histoire/client';
import StatsCard from '../../components/dashboard/StatsCard.vue';

// Dados de exemplo para a tabela de detalhes
const employeeDetails = [
  { id: '1', name: 'João Silva', department: 'TI', status: 'Ativo' },
  { id: '2', name: 'Maria Santos', department: 'RH', status: 'Ativo' },
  { id: '3', name: 'Pedro Oliveira', department: 'Financeiro', status: 'Férias' },
  { id: '4', name: 'Ana Costa', department: 'Marketing', status: 'Ativo' },
  { id: '5', name: 'Carlos Lima', department: 'TI', status: 'Ativo' },
];

const detailsColumns = [
  { name: 'name', label: 'Nome', field: 'name', align: 'left' as const, sortable: true },
  { name: 'department', label: 'Departamento', field: 'department', align: 'left' as const, sortable: true },
  { name: 'status', label: 'Status', field: 'status', align: 'center' as const, sortable: true },
];

const loading = ref(false);

const handleRefresh = () => {
  loading.value = true;
  logEvent('Refresh', { clicked: true });
  setTimeout(() => {
    loading.value = false;
  }, 1500);
};

const customActions = [
  {
    label: 'Adicionar',
    icon: 'add',
    color: 'positive',
    action: () => logEvent('Adicionar', { clicked: true }),
  },
  {
    label: 'Relatório',
    icon: 'assessment',
    color: 'primary',
    action: () => logEvent('Relatório', { clicked: true }),
  },
];
</script>

<template>
  <Story title="Dashboard/StatsCard" :layout="{ type: 'grid', width: '100%' }">
    <!-- Card com tendência positiva -->
    <Variant title="Total de Funcionários">
      <div style="max-width: 400px">
        <StatsCard
          title="Total de Funcionários"
          icon="people"
          :value="127"
          color="primary"
          :trend="12.5"
          description="Ativos na empresa"
          :loading="loading"
          :details-data="employeeDetails"
          :details-columns="detailsColumns"
          @refresh="handleRefresh"
          @view-details="logEvent('View details', { clicked: true })"
        />
      </div>
    </Variant>

    <!-- Card com tendência negativa -->
    <Variant title="Vagas Abertas">
      <div style="max-width: 400px">
        <StatsCard
          title="Vagas Abertas"
          icon="work"
          :value="8"
          color="warning"
          :trend="-15.3"
          description="Processos seletivos em andamento"
          @refresh="logEvent('Refresh', { clicked: true })"
        />
      </div>
    </Variant>

    <!-- Card de sucesso -->
    <Variant title="Aprovações Pendentes">
      <div style="max-width: 400px">
        <StatsCard
          title="Aprovações Pendentes"
          icon="check_circle"
          :value="23"
          color="positive"
          :trend="5.8"
          description="Aguardando revisão"
          :actions="customActions"
          @refresh="logEvent('Refresh', { clicked: true })"
        />
      </div>
    </Variant>

    <!-- Card de alerta -->
    <Variant title="Férias Programadas">
      <div style="max-width: 400px">
        <StatsCard
          title="Férias Programadas"
          icon="event"
          :value="15"
          color="info"
          description="Próximos 30 dias"
          @refresh="logEvent('Refresh', { clicked: true })"
        />
      </div>
    </Variant>

    <!-- Card de erro/atenção -->
    <Variant title="Documentos Vencidos">
      <div style="max-width: 400px">
        <StatsCard
          title="Documentos Vencidos"
          icon="warning"
          :value="3"
          color="negative"
          :trend="-25.0"
          description="Requerem atenção imediata"
          @refresh="logEvent('Refresh', { clicked: true })"
        />
      </div>
    </Variant>

    <!-- Card com valor string -->
    <Variant title="Taxa de Retenção">
      <div style="max-width: 400px">
        <StatsCard
          title="Taxa de Retenção"
          icon="trending_up"
          value="94.5%"
          color="positive"
          :trend="2.1"
          description="Últimos 12 meses"
          @refresh="logEvent('Refresh', { clicked: true })"
        />
      </div>
    </Variant>

    <!-- Card em loading -->
    <Variant title="Loading State">
      <div style="max-width: 400px">
        <StatsCard
          title="Carregando Dados"
          icon="sync"
          :value="0"
          color="primary"
          :loading="true"
        />
      </div>
    </Variant>

    <!-- Grid de cards (exemplo real) -->
    <Variant title="Dashboard Completo">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 24px; padding: 24px">
        <StatsCard
          title="Total de Funcionários"
          icon="people"
          :value="127"
          color="primary"
          :trend="12.5"
          description="Ativos na empresa"
          :details-data="employeeDetails"
          :details-columns="detailsColumns"
          @refresh="handleRefresh"
        />

        <StatsCard
          title="Novos este Mês"
          icon="person_add"
          :value="8"
          color="positive"
          :trend="33.3"
          description="Admissões em Novembro"
          @refresh="handleRefresh"
        />

        <StatsCard
          title="Vagas Abertas"
          icon="work"
          :value="12"
          color="warning"
          description="Processos ativos"
          :actions="customActions"
          @refresh="handleRefresh"
        />

        <StatsCard
          title="Taxa de Turnover"
          icon="swap_horiz"
          value="3.2%"
          color="info"
          :trend="-1.5"
          description="Últimos 6 meses"
          @refresh="handleRefresh"
        />
      </div>
    </Variant>
  </Story>
</template>
