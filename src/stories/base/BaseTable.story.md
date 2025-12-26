# BaseTable - Tabela de Dados

Componente de tabela reutilizável baseado no `q-table` do Quasar.

## 📌 Quando usar

- Exibir listas de dados (funcionários, usuários, etc)
- Tabelas com paginação
- Dados que precisam de ordenação
- Dados com seleção de linhas

## 💡 Exemplos de uso

### Tabela simples

```vue
<BaseTable
  :columns="columns"
  :rows="employees"
  title="Funcionários"
/>
```

### Tabela com paginação

```vue
<BaseTable
  :columns="columns"
  :rows="employees"
  :pagination="{ rowsPerPage: 10 }"
/>
```

### Tabela com seleção

```vue
<BaseTable
  v-model:selected="selected"
  :columns="columns"
  :rows="employees"
  selection="multiple"
/>
```

### Tabela com ações customizadas

```vue
<BaseTable :columns="columns" :rows="employees">
  <template #body-cell-actions="props">
    <q-td :props="props">
      <BaseButton
        icon="edit"
        size="sm"
        flat
        @click="editar(props.row)"
      />
      <BaseButton
        icon="delete"
        size="sm"
        flat
        color="negative"
        @click="deletar(props.row)"
      />
    </q-td>
  </template>
</BaseTable>
```

## ⚙️ Propriedades

| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|--------|-----------|
| `columns` | `Array` | `[]` | Definição das colunas |
| `rows` | `Array` | `[]` | Dados da tabela |
| `title` | `string` | - | Título da tabela |
| `loading` | `boolean` | `false` | Mostra loading |
| `pagination` | `object` | - | Configuração de paginação |
| `selected` | `Array` | - | Linhas selecionadas (v-model) |
| `selection` | `string` | - | Tipo de seleção ('single', 'multiple') |
| `rowKey` | `string` | `'id'` | Campo único de cada linha |

## 📋 Estrutura de Colunas

```typescript
const columns = [
  {
    name: 'name',        // ID único da coluna
    label: 'Nome',       // Texto do cabeçalho
    field: 'name',       // Campo do objeto
    align: 'left',       // Alinhamento
    sortable: true,      // Permite ordenar
  }
]
```

## 🎯 Slots

| Slot | Descrição |
|------|-----------|
| `body-cell-{nome}` | Customiza célula específica |
| `header-cell-{nome}` | Customiza cabeçalho específico |

## 💡 Dicas

- Use `rowKey` para identificar linhas únicas
- Use slots para customizar células com botões de ação
- Use `loading` durante carregamento de dados
- Use `selection` para permitir seleção de múltiplas linhas
