# BaseButton - Botão Reutilizável

Este é o componente de botão padrão do sistema. Ele envolve o `q-btn` do Quasar com propriedades simplificadas para facilitar o uso no dia a dia.

## 📌 Quando usar

- **Ações principais:** Salvar, Criar, Confirmar
- **Ações secundárias:** Cancelar, Voltar
- **Ações destrutivas:** Deletar, Remover (use `color="negative"`)

## 🎨 Cores disponíveis

| Cor | Uso | Exemplo |
|-----|-----|---------|
| `primary` | Azul - ações principais | Salvar, Criar |
| `secondary` | Cinza - ações secundárias | Cancelar, Voltar |
| `positive` | Verde - sucesso, confirmação | Confirmar, Aprovar |
| `negative` | Vermelho - deletar, cancelar | Deletar, Remover |
| `warning` | Amarelo - avisos | Atenção |
| `info` | Azul claro - informações | Detalhes, Info |
| `accent` | Roxo - destaque | Especial |

## 📏 Tamanhos

- `xs` - Extra pequeno
- `sm` - Pequeno
- `md` - Médio (padrão)
- `lg` - Grande
- `xl` - Extra grande

## 💡 Exemplos de uso

### Botão simples

```vue
<BaseButton label="Clique aqui" @click="handleClick" />
```

### Botão de sucesso com ícone

```vue
<BaseButton
  label="Salvar"
  color="positive"
  icon="save"
  @click="salvar"
/>
```

### Botão de deletar (perigo)

```vue
<BaseButton
  label="Deletar"
  color="negative"
  icon="delete"
  @click="deletar"
/>
```

### Botão carregando

```vue
<BaseButton
  label="Salvando..."
  :loading="true"
/>
```

### Botão desabilitado

```vue
<BaseButton
  label="Não pode clicar"
  :disabled="true"
/>
```

### Botão com ícone à esquerda

```vue
<BaseButton
  label="Adicionar"
  icon="add"
  color="primary"
  @click="adicionar"
/>
```

### Botão com ícone à direita

```vue
<BaseButton
  label="Próximo"
  icon-right="arrow_forward"
  color="primary"
  @click="proximo"
/>
```

### Botão outline (apenas borda)

```vue
<BaseButton
  label="Cancelar"
  color="primary"
  :outline="true"
  @click="cancelar"
/>
```

### Botão flat (sem fundo)

```vue
<BaseButton
  label="Detalhes"
  color="primary"
  :flat="true"
  @click="verDetalhes"
/>
```

### Botão arredondado

```vue
<BaseButton
  label="Confirmar"
  color="positive"
  :rounded="true"
  @click="confirmar"
/>
```

### Botão com largura total

```vue
<BaseButton
  label="Salvar"
  color="positive"
  :full-width="true"
  @click="salvar"
/>
```

## ⚙️ Propriedades

| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|--------|-----------|
| `label` | `string` | - | Texto do botão |
| `color` | `string` | `'primary'` | Cor do botão (primary, secondary, positive, negative, warning, info, accent, dark) |
| `size` | `string` | `'md'` | Tamanho do botão (xs, sm, md, lg, xl) |
| `outline` | `boolean` | `false` | Botão com borda (não preenchido) |
| `flat` | `boolean` | `false` | Botão sem fundo (apenas texto) |
| `rounded` | `boolean` | `false` | Botão arredondado |
| `disabled` | `boolean` | `false` | Desabilita o botão |
| `loading` | `boolean` | `false` | Mostra animação de loading |
| `icon` | `string` | - | Ícone à esquerda do texto (Material Icons) |
| `iconRight` | `string` | - | Ícone à direita do texto (Material Icons) |
| `fullWidth` | `boolean` | `false` | Botão com largura total (100%) |
| `type` | `string` | `'button'` | Tipo HTML do botão (button, submit, reset) |

## 🎯 Eventos

| Evento | Parâmetros | Descrição |
|--------|-----------|-----------|
| `@click` | `event: Event` | Disparado quando o botão é clicado |

## 💡 Dicas e boas práticas

### ✅ Faça

- Use `color="positive"` para ações de confirmação e sucesso
- Use `color="negative"` para ações destrutivas (deletar, remover)
- Use `:loading="true"` durante operações assíncronas
- Sempre desabilite o botão durante loading para evitar cliques duplicados
- Use ícones para melhorar a clareza das ações
- Use `outline` ou `flat` para ações secundárias

### ❌ Não faça

- Não use muitos botões `primary` na mesma tela (apenas o mais importante)
- Não esqueça de adicionar `@click` handlers
- Não deixe labels muito longas (use textos curtos e diretos)
- Não use `color="negative"` para ações normais

## 🔍 Ícones disponíveis

Este componente usa **Material Icons**. Alguns ícones comuns:

- `add` - Adicionar
- `edit` - Editar
- `delete` - Deletar
- `save` - Salvar
- `cancel` - Cancelar
- `check` - Confirmar
- `close` - Fechar
- `arrow_back` - Voltar
- `arrow_forward` - Avançar
- `search` - Buscar
- `refresh` - Atualizar
- `download` - Baixar
- `upload` - Upload

Veja todos os ícones em: https://fonts.google.com/icons

## 📝 Exemplo completo em um formulário

```vue
<template>
  <div class="q-pa-md">
    <q-form @submit="salvarFormulario">
      <!-- Campos do formulário aqui -->

      <div class="row q-gutter-sm q-mt-md">
        <!-- Botão principal (salvar) -->
        <BaseButton
          label="Salvar"
          color="positive"
          icon="save"
          type="submit"
          :loading="salvando"
        />

        <!-- Botão secundário (cancelar) -->
        <BaseButton
          label="Cancelar"
          color="secondary"
          :outline="true"
          @click="cancelar"
        />

        <!-- Botão destrutivo (limpar) -->
        <BaseButton
          label="Limpar"
          color="negative"
          :flat="true"
          icon="delete"
          @click="limpar"
        />
      </div>
    </q-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import BaseButton from '@/components/base/BaseButton.vue';

const salvando = ref(false);

const salvarFormulario = async () => {
  salvando.value = true;
  try {
    // Lógica de salvamento
    await api.salvar(dados);
  } finally {
    salvando.value = false;
  }
};

const cancelar = () => {
  router.back();
};

const limpar = () => {
  // Limpar formulário
};
</script>
```
