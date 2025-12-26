# StatsCard - Card de Estatísticas Complexo

Componente avançado que combina múltiplos componentes base (BaseButton, BaseModal, BaseTable) para criar cards de estatísticas ricos e interativos.

## 📌 Quando usar

- Dashboards com métricas importantes
- Painéis administrativos
- Páginas de relatórios
- Visão geral de KPIs (Key Performance Indicators)

## ✨ Funcionalidades

✅ **Valor principal destacado** com formatação automática
✅ **Indicador de tendência** (positivo/negativo com percentual)
✅ **Ícone customizável** com cores temáticas
✅ **Botão de atualização** com estado de loading
✅ **Modal de detalhes** com tabela completa de dados
✅ **Ações customizadas** (botões personalizados)
✅ **Animações suaves** ao passar o mouse
✅ **Responsivo** adapta-se a diferentes tamanhos

## 🎨 Cores disponíveis

| Cor | Uso | Exemplo |
|-----|-----|---------|
| `primary` | Métricas principais | Total de funcionários |
| `positive` | Valores positivos | Aprovações, sucessos |
| `negative` | Alertas, problemas | Documentos vencidos |
| `warning` | Atenção necessária | Vagas abertas |
| `info` | Informações gerais | Férias programadas |
| `secondary` | Dados secundários | Estatísticas auxiliares |

## 💡 Exemplos de uso

### Card simples

```vue
<StatsCard
  title="Total de Funcionários"
  icon="people"
  :value="127"
  color="primary"
  description="Ativos na empresa"
  @refresh="handleRefresh"
/>
```

### Card com tendência

```vue
<StatsCard
  title="Novos este Mês"
  icon="person_add"
  :value="15"
  color="positive"
  :trend="25.5"
  description="Aumento em relação ao mês anterior"
/>
```

### Card com detalhes (modal + tabela)

```vue
<template>
  <StatsCard
    title="Funcionários Ativos"
    icon="people"
    :value="127"
    :details-data="funcionarios"
    :details-columns="colunas"
    @refresh="atualizarDados"
  />
</template>

<script setup>
const funcionarios = ref([
  { id: 1, name: 'João', department: 'TI' },
  { id: 2, name: 'Maria', department: 'RH' },
]);

const colunas = [
  { name: 'name', label: 'Nome', field: 'name', align: 'left' },
  { name: 'department', label: 'Depto', field: 'department' },
];
</script>
```

### Card com ações customizadas

```vue
<StatsCard
  title="Vagas Abertas"
  icon="work"
  :value="8"
  :actions="[
    {
      label: 'Nova Vaga',
      icon: 'add',
      color: 'positive',
      action: () => criarVaga()
    },
    {
      label: 'Relatório',
      icon: 'assessment',
      color: 'primary',
      action: () => gerarRelatorio()
    }
  ]"
/>
```

### Grid de cards (Dashboard completo)

```vue
<div class="stats-grid">
  <StatsCard
    title="Total"
    icon="people"
    :value="127"
    color="primary"
    :trend="12.5"
  />

  <StatsCard
    title="Novos"
    icon="person_add"
    :value="8"
    color="positive"
    :trend="33.3"
  />

  <StatsCard
    title="Vagas"
    icon="work"
    :value="12"
    color="warning"
  />

  <StatsCard
    title="Turnover"
    value="3.2%"
    icon="swap_horiz"
    color="info"
    :trend="-1.5"
  />
</div>

<style>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}
</style>
```

## ⚙️ Propriedades

| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|--------|-----------|
| `title` | `string` | **obrigatório** | Título do card |
| `value` | `number \| string` | **obrigatório** | Valor principal da estatística |
| `icon` | `string` | **obrigatório** | Ícone Material Icons |
| `color` | `string` | `'primary'` | Cor do card (primary, positive, negative, warning, info, secondary) |
| `trend` | `number` | - | Variação percentual (ex: 12.5 ou -5.2) |
| `description` | `string` | - | Subtítulo ou descrição |
| `loading` | `boolean` | `false` | Estado de carregamento |
| `detailsData` | `Array` | `[]` | Dados para a tabela de detalhes |
| `detailsColumns` | `Array` | `[]` | Definição das colunas da tabela |
| `actions` | `Array` | `[]` | Ações customizadas (botões) |

### Estrutura de `actions`

```typescript
actions: [
  {
    label: 'Texto do botão',
    icon: 'nome_icone',      // Opcional
    color: 'positive',        // Opcional
    action: () => void        // Função callback
  }
]
```

### Estrutura de `detailsColumns`

```typescript
detailsColumns: [
  {
    name: 'id',              // ID único
    label: 'Nome',           // Cabeçalho
    field: 'name',           // Campo do objeto
    align: 'left',           // left, center, right
    sortable: true           // Permite ordenar
  }
]
```

## 🎯 Eventos

| Evento | Parâmetros | Descrição |
|--------|-----------|-----------|
| `@refresh` | - | Disparado ao clicar no botão de atualizar |
| `@viewDetails` | - | Disparado ao abrir o modal de detalhes |

## 🎨 Componentes utilizados

Este componente **combina**:

- ✅ **BaseButton** - Ações e botão de refresh
- ✅ **BaseModal** - Modal de detalhes
- ✅ **BaseTable** - Tabela de dados detalhados
- ✅ **Quasar Card** - Estrutura base do card
- ✅ **Quasar Icon** - Ícones e indicadores

## 💡 Dicas e boas práticas

### ✅ Faça

- Use cores consistentes (primary para principal, positive para bom, negative para ruim)
- Forneça descrições claras e concisas
- Use ícones que representem bem a métrica
- Implemente o evento `@refresh` para atualizar dados
- Use `trend` para mostrar variações importantes
- Agrupe cards relacionados em grids

### ❌ Não faça

- Não use valores muito longos (mantenha números compactos)
- Não abuse de ações customizadas (máx 2-3 por card)
- Não esqueça do estado de loading ao atualizar
- Não misture muitas cores no mesmo dashboard

## 📊 Exemplos práticos

### Dashboard de RH

```vue
<template>
  <div class="dashboard">
    <h1>Dashboard RH</h1>

    <div class="stats-grid">
      <!-- Total de funcionários -->
      <StatsCard
        title="Total de Funcionários"
        icon="people"
        :value="totalFuncionarios"
        color="primary"
        :trend="trendFuncionarios"
        description="Ativos na empresa"
        :loading="loading"
        :details-data="funcionarios"
        :details-columns="colunasFunc"
        @refresh="atualizarFuncionarios"
      />

      <!-- Admissões -->
      <StatsCard
        title="Admissões este Mês"
        icon="person_add"
        :value="admissoes"
        color="positive"
        :trend="trendAdmissoes"
        description="Novos colaboradores"
        :actions="[
          { label: 'Nova Admissão', icon: 'add', color: 'positive', action: novaAdmissao }
        ]"
        @refresh="atualizarAdmissoes"
      />

      <!-- Vagas abertas -->
      <StatsCard
        title="Vagas Abertas"
        icon="work"
        :value="vagasAbertas"
        color="warning"
        description="Processos seletivos ativos"
        :actions="[
          { label: 'Nova Vaga', icon: 'add', action: novaVaga },
          { label: 'Ver Todas', icon: 'list', action: verVagas }
        ]"
        @refresh="atualizarVagas"
      />

      <!-- Taxa de turnover -->
      <StatsCard
        title="Taxa de Turnover"
        icon="swap_horiz"
        value="3.2%"
        color="info"
        :trend="-0.8"
        description="Últimos 6 meses"
        @refresh="atualizarTurnover"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import StatsCard from '@/components/dashboard/StatsCard.vue';

const loading = ref(false);
const totalFuncionarios = ref(127);
const admissoes = ref(8);
const vagasAbertas = ref(12);
const trendFuncionarios = ref(5.2);
const trendAdmissoes = ref(33.3);

const atualizarFuncionarios = async () => {
  loading.value = true;
  // Buscar dados da API
  loading.value = false;
};

const novaAdmissao = () => {
  // Abrir formulário de admissão
};

const novaVaga = () => {
  // Abrir formulário de vaga
};
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-top: 24px;
}
</style>
```

## 🎯 Casos de uso reais

1. **Dashboard Executivo** - KPIs principais da empresa
2. **Painel de RH** - Métricas de pessoal
3. **Financeiro** - Receitas, despesas, lucros
4. **Vendas** - Metas, conversões, pipeline
5. **Suporte** - Tickets, SLA, satisfação
6. **Marketing** - Leads, conversões, ROI

## 🔍 Diferencial deste componente

Este **NÃO** é um componente base simples. É um **componente complexo** que:

✨ Combina 3+ componentes (Button, Modal, Table)
✨ Gerencia estado interno (modal aberto/fechado)
✨ Emite eventos customizados
✨ Aceita slots e callbacks
✨ Estilização avançada com SCSS
✨ Animações e transições
✨ Lógica de negócio (formatação, cálculos)

Perfeito para demonstrar **composição de componentes** e **arquitetura escalável**! 🚀
