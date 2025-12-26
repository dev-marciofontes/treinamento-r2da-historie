# BaseModal - Modal / Dialog

Componente de modal reutilizável baseado no `q-dialog` do Quasar.

## 📌 Quando usar

- Confirmações (deletar, cancelar)
- Formulários em popup
- Detalhes de itens
- Avisos e alertas

## 💡 Exemplos de uso

### Modal simples

```vue
<BaseButton label="Abrir" @click="showModal = true" />

<BaseModal v-model="showModal" title="Título do Modal">
  <p>Conteúdo do modal aqui</p>
</BaseModal>
```

### Modal de confirmação

```vue
<BaseModal
  v-model="showConfirm"
  title="Confirmar exclusão"
  :persistent="true"
>
  <p>Tem certeza que deseja deletar este item?</p>

  <template #actions="{ close }">
    <BaseButton label="Cancelar" flat @click="close" />
    <BaseButton
      label="Deletar"
      color="negative"
      @click="deletar(); close()"
    />
  </template>
</BaseModal>
```

### Modal com formulário

```vue
<BaseModal
  v-model="showForm"
  title="Novo Funcionário"
  :persistent="true"
  :maximized="false"
>
  <q-form @submit="salvar">
    <BaseInput v-model="form.name" label="Nome" />
    <BaseInput v-model="form.email" label="Email" type="email" />

    <template #actions="{ close }">
      <BaseButton label="Cancelar" flat @click="close" />
      <BaseButton
        label="Salvar"
        color="positive"
        type="submit"
      />
    </template>
  </q-form>
</BaseModal>
```

### Modal maximizado (tela cheia)

```vue
<BaseModal
  v-model="showMax"
  title="Detalhes"
  :maximized="true"
>
  <p>Conteúdo em tela cheia</p>
</BaseModal>
```

## ⚙️ Propriedades

| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|--------|-----------|
| `modelValue` | `boolean` | `false` | Controla visibilidade (v-model) |
| `title` | `string` | - | Título do modal |
| `persistent` | `boolean` | `false` | Não fecha ao clicar fora |
| `maximized` | `boolean` | `false` | Modal em tela cheia |
| `fullWidth` | `boolean` | `false` | Largura total |
| `fullHeight` | `boolean` | `false` | Altura total |

## 🎯 Slots

| Slot | Parâmetros | Descrição |
|------|------------|-----------|
| `default` | - | Conteúdo do modal |
| `actions` | `{ close }` | Botões de ação no rodapé |

## 🎯 Eventos

| Evento | Descrição |
|--------|-----------|
| `@update:modelValue` | Modal abriu/fechou |

## 💡 Dicas

### ✅ Faça

- Use `persistent` para modais de confirmação
- Use slot `actions` para botões de ação
- Sempre ofereça uma forma de fechar o modal

### ❌ Não faça

- Não coloque modais dentro de modais
- Não esqueça de adicionar botão de fechar em modais persistentes
- Não use modais para informações simples (use notificações)

## 📝 Exemplo completo

```vue
<template>
  <div>
    <BaseButton
      label="Deletar"
      color="negative"
      @click="confirmarDelete = true"
    />

    <BaseModal
      v-model="confirmarDelete"
      title="Confirmar exclusão"
      :persistent="true"
    >
      <p>Tem certeza que deseja deletar <strong>{{ item.name }}</strong>?</p>
      <p class="text-negative">Esta ação não pode ser desfeita!</p>

      <template #actions="{ close }">
        <BaseButton
          label="Cancelar"
          flat
          @click="close"
        />
        <BaseButton
          label="Deletar"
          color="negative"
          :loading="deletando"
          @click="handleDelete"
        />
      </template>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const confirmarDelete = ref(false);
const deletando = ref(false);

const handleDelete = async () => {
  deletando.value = true;
  try {
    await api.delete(item.id);
    confirmarDelete.value = false;
  } finally {
    deletando.value = false;
  }
};
</script>
```
