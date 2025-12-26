<template>
  <q-card class="stats-card" :class="`stats-card--${color}`">
    <!-- Header com título e ações -->
    <q-card-section class="stats-card__header">
      <div class="stats-card__header-content">
        <div class="stats-card__icon-wrapper" :class="`bg-${color}`">
          <q-icon :name="icon" size="32px" color="white" />
        </div>

        <div class="stats-card__title-section">
          <div class="text-h6 text-weight-bold text-grey-9">{{ title }}</div>
          <div v-if="description" class="text-caption text-grey-6">{{ description }}</div>
        </div>
      </div>

      <div class="stats-card__actions">
        <q-btn
          flat
          dense
          round
          icon="refresh"
          size="sm"
          :loading="loading"
          @click="handleRefresh"
        >
          <q-tooltip>Atualizar</q-tooltip>
        </q-btn>
      </div>
    </q-card-section>

    <q-separator />

    <!-- Valor principal -->
    <q-card-section class="stats-card__value">
      <q-inner-loading :showing="loading" color="primary">
        <q-spinner-dots size="50px" />
      </q-inner-loading>

      <div class="stats-card__main-value" :class="{ 'stats-card--loading': loading }">
        <span class="text-h3 text-weight-bold" :class="`text-${color}`">
          {{ formattedValue }}
        </span>

        <!-- Indicador de tendência -->
        <div v-if="trend !== undefined" class="stats-card__trend" :class="`text-${trendColor}`">
          <q-icon :name="trendIcon" size="24px" />
          <span class="text-h6">{{ Math.abs(trend) }}%</span>
        </div>
      </div>

      <div v-if="trend !== undefined" class="text-caption text-grey-6 q-mt-sm" :class="{ 'stats-card--loading': loading }">
        {{ trend > 0 ? 'Aumento' : 'Diminuição' }} em relação ao período anterior
      </div>
    </q-card-section>

    <!-- Ações customizadas -->
    <q-card-actions v-if="actions.length > 0 || detailsData.length > 0" align="right">
      <q-btn
        v-for="(action, index) in actions"
        :key="index"
        :label="action.label"
        :icon="action.icon"
        :color="action.color || 'primary'"
        :disable="loading"
        flat
        size="sm"
        @click="action.action"
      />

      <q-btn
        v-if="detailsData.length > 0"
        label="Ver Detalhes"
        icon="visibility"
        color="primary"
        :disable="loading"
        outline
        size="sm"
        @click="handleViewDetails"
      />
    </q-card-actions>

    <!-- Modal com detalhes -->
    <q-dialog v-if="detailsData.length > 0" v-model="showDetails">
      <q-card style="min-width: 600px">
        <q-card-section>
          <div class="text-h6">Detalhes - {{ title }}</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <q-table
            :rows="detailsData"
            :columns="detailsColumns"
            :rows-per-page-options="[10]"
            row-key="id"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Fechar" @click="showDetails = false" />
          <q-btn flat label="Exportar" icon="download" color="primary" @click="() => {}" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-card>
</template>

<script setup lang="ts">
/**
 * StatsCard - Card de Estatísticas Complexo
 *
 * Componente que exibe estatísticas com gráficos, ações e detalhes.
 * Combina múltiplos componentes base para criar uma interface rica.
 */
import { computed, ref } from 'vue';

interface StatsCardProps {
  /** Título do card */
  title: string;
  /** Valor principal da estatística */
  value: number | string;
  /** Ícone do card (Material Icons) */
  icon: string;
  /** Cor do card */
  color?: 'primary' | 'secondary' | 'positive' | 'negative' | 'warning' | 'info';
  /** Variação percentual (ex: +12.5 ou -5.2) */
  trend?: number;
  /** Descrição ou subtítulo */
  description?: string;
  /** Se true, mostra loading */
  loading?: boolean;
  /** Dados detalhados para modal */
  detailsData?: Array<Record<string, unknown>>;
  /** Colunas para a tabela de detalhes */
  detailsColumns?: Array<{
    name: string;
    label: string;
    field: string;
    align?: 'left' | 'center' | 'right';
    sortable?: boolean;
  }>;
  /** Ações customizadas */
  actions?: Array<{
    label: string;
    icon?: string;
    color?: string;
    action: () => void;
  }>;
}

const props = withDefaults(defineProps<StatsCardProps>(), {
  color: 'primary',
  loading: false,
  detailsData: () => [],
  detailsColumns: () => [],
  actions: () => [],
});

const emit = defineEmits<{
  refresh: [];
  viewDetails: [];
}>();

const showDetails = ref(false);

const trendColor = computed(() => {
  if (!props.trend) return 'grey';
  return props.trend > 0 ? 'positive' : 'negative';
});

const trendIcon = computed(() => {
  if (!props.trend) return '';
  return props.trend > 0 ? 'trending_up' : 'trending_down';
});

const formattedValue = computed(() => {
  if (typeof props.value === 'number') {
    return props.value.toLocaleString('pt-BR');
  }
  return props.value;
});

const handleRefresh = () => {
  emit('refresh');
};

const handleViewDetails = () => {
  showDetails.value = true;
  emit('viewDetails');
};
</script>

<style scoped lang="scss">
.stats-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    transform: translateY(-4px);
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 20px;
  }

  &__header-content {
    display: flex;
    gap: 16px;
    align-items: center;
    flex: 1;
  }

  &__icon-wrapper {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__title-section {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__actions {
    display: flex;
    gap: 8px;
  }

  &__value {
    padding: 24px 20px;
    flex: 1;
  }

  &__main-value {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__trend {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 12px;
    border-radius: 20px;
    background-color: rgba(0, 0, 0, 0.05);
  }

  &--loading {
    opacity: 0.4;
    pointer-events: none;
  }

  // Variações de cor
  &--primary {
    border-top: 4px solid var(--q-primary);
  }

  &--secondary {
    border-top: 4px solid var(--q-secondary);
  }

  &--positive {
    border-top: 4px solid var(--q-positive);
  }

  &--negative {
    border-top: 4px solid var(--q-negative);
  }

  &--warning {
    border-top: 4px solid var(--q-warning);
  }

  &--info {
    border-top: 4px solid var(--q-info);
  }
}
</style>
