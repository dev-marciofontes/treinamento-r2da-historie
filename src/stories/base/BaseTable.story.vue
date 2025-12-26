<script setup lang="ts">
import { ref } from 'vue';
import { logEvent } from 'histoire/client';
import BaseTable from '../../components/base/BaseTable.vue';
import BaseButton from '../../components/base/BaseButton.vue';

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  status: string;
}

const columns = [
  {
    name: 'name',
    label: 'Nome',
    field: 'name',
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
    name: 'department',
    label: 'Departamento',
    field: 'department',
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
    name: 'status',
    label: 'Status',
    field: 'status',
    align: 'center' as const,
    sortable: true,
  },
];

const rows: Employee[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@example.com',
    department: 'TI',
    position: 'Desenvolvedor',
    status: 'Ativo',
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@example.com',
    department: 'RH',
    position: 'Gerente',
    status: 'Ativo',
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    email: 'pedro@example.com',
    department: 'Financeiro',
    position: 'Analista',
    status: 'Inativo',
  },
];

const selected = ref<Employee[]>([]);
const filter = ref('');
</script>

<template>
  <Story title="Base/BaseTable" :layout="{ type: 'single', iframe: true }">
    <Variant title="Default">
      <BaseTable
        :rows="rows"
        :columns="columns"
        title="Funcionários"
        @row-click="logEvent('Row clicked', $event)"
      />
    </Variant>

    <Variant title="With Selection">
      <BaseTable
        v-model:selected="selected"
        :rows="rows"
        :columns="columns"
        title="Selecione Funcionários"
        selection="multiple"
        @selection-change="logEvent('Selection changed', $event)"
      />
      <div style="margin-top: 16px">
        <strong>Selecionados:</strong>
        {{ selected.length }} item(s)
      </div>
    </Variant>

    <Variant title="With Filter">
      <div style="display: flex; flex-direction: column; gap: 16px">
        <input
          v-model="filter"
          placeholder="Filtrar..."
          style="padding: 8px; border: 1px solid #ccc; border-radius: 4px"
        />
        <BaseTable :rows="rows" :columns="columns" :filter="filter" title="Buscar Funcionários" />
      </div>
    </Variant>

    <Variant title="Dense">
      <BaseTable :rows="rows" :columns="columns" title="Tabela Compacta" :dense="true" />
    </Variant>

    <Variant title="Bordered">
      <BaseTable :rows="rows" :columns="columns" title="Com Bordas" :bordered="true" />
    </Variant>

    <Variant title="Loading">
      <BaseTable :rows="[]" :columns="columns" title="Carregando..." :loading="true" />
    </Variant>

    <Variant title="Empty State">
      <BaseTable :rows="[]" :columns="columns" title="Sem Dados" />
    </Variant>

    <Variant title="With Actions Slot">
      <BaseTable :rows="rows" :columns="columns" title="Com Ações">
        <template #actions>
          <BaseButton
            label="Novo"
            icon="add"
            @click="() => logEvent('click', { action: 'Novo' })"
          />
        </template>
      </BaseTable>
    </Variant>

    <Variant title="Custom Cell">
      <BaseTable :rows="rows" :columns="columns" title="Células Customizadas">
        <template #body-cell-status="props">
          <q-td :props="props">
            <q-badge :color="props.row.status === 'Ativo' ? 'positive' : 'grey'">
              {{ props.row.status }}
            </q-badge>
          </q-td>
        </template>
      </BaseTable>
    </Variant>
  </Story>
</template>
