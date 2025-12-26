<script setup lang="ts" generic="T">
import { computed } from 'vue';
import type { QTableColumn } from 'quasar';

export interface BaseTableProps<T> {
  rows: T[];
  columns: QTableColumn[];
  loading?: boolean;
  title?: string;
  rowKey?: string;
  selection?: 'none' | 'single' | 'multiple';
  pagination?: {
    page: number;
    rowsPerPage: number;
    rowsNumber?: number;
  };
  filter?: string;
  dense?: boolean;
  flat?: boolean;
  bordered?: boolean;
  square?: boolean;
  separator?: 'horizontal' | 'vertical' | 'cell' | 'none';
  noDataLabel?: string;
  loadingLabel?: string;
}

const props = withDefaults(defineProps<BaseTableProps<T>>(), {
  loading: false,
  rowKey: 'id',
  selection: 'none',
  dense: false,
  flat: false,
  bordered: false,
  square: false,
  separator: 'horizontal',
  noDataLabel: 'Nenhum dado disponível',
  loadingLabel: 'Carregando...',
});

interface RequestProps {
  pagination?: {
    page: number;
    rowsPerPage: number;
    rowsNumber?: number;
    sortBy?: string;
    descending?: boolean;
  };
  filter?: string;
}

const emit = defineEmits<{
  'row-click': [row: T];
  'selection-change': [rows: T[]];
  request: [props: RequestProps];
}>();

const selected = defineModel<T[]>('selected', { default: [] });

const paginationModel = computed({
  get: () => props.pagination,
  set: (val) => val,
});

const handleRowClick = (_evt: Event, row: T) => {
  emit('row-click', row);
};

const handleSelection = (details: {
  rows: readonly T[];
  keys: readonly string[];
  added: boolean;
  evt: Event;
}) => {
  emit('selection-change', [...details.rows]);
};

const handleRequest = (requestProps: {
  pagination?: typeof paginationModel.value;
  filter?: string;
}) => {
  if (requestProps.pagination) {
    emit('request', requestProps as RequestProps);
  }
};
</script>

<template>
  <q-table
    v-model:selected="selected"
    v-model:pagination="paginationModel"
    :rows="rows"
    :columns="columns"
    :loading="loading"
    :title="title"
    :row-key="rowKey"
    :selection="selection"
    :filter="filter"
    :dense="dense"
    :flat="flat"
    :bordered="bordered"
    :square="square"
    :separator="separator"
    :no-data-label="noDataLabel"
    :loading-label="loadingLabel"
    @row-click="handleRowClick"
    @selection="handleSelection"
    @request="handleRequest"
  >
    <!-- Slot para personalização de células -->
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>

    <!-- Slot para ações no topo -->
    <template #top-right>
      <slot name="actions" />
    </template>

    <!-- Slot para customizar loading -->
    <template #loading>
      <q-inner-loading showing color="primary" />
    </template>
  </q-table>
</template>
