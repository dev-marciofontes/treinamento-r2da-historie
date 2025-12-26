<script setup lang="ts">
/**
 * # BaseButton
 *
 * Botão reutilizável do sistema baseado no q-btn do Quasar.
 *
 * ## Quando usar
 * - Para ações principais (salvar, criar, confirmar)
 * - Para ações secundárias (cancelar, voltar)
 * - Para ações destrutivas (deletar, remover)
 *
 * ## Exemplos de uso
 *
 * ```vue
 * <!-- Botão simples -->
 * <BaseButton label="Clique aqui" @click="handleClick" />
 *
 * <!-- Botão de sucesso com ícone -->
 * <BaseButton
 *   label="Salvar"
 *   color="positive"
 *   icon="save"
 *   @click="salvar"
 * />
 *
 * <!-- Botão de deletar (perigo) -->
 * <BaseButton
 *   label="Deletar"
 *   color="negative"
 *   icon="delete"
 *   @click="deletar"
 * />
 *
 * <!-- Botão carregando -->
 * <BaseButton
 *   label="Salvando..."
 *   :loading="true"
 * />
 * ```
 */
import { computed } from 'vue';

/**
 * Propriedades do componente BaseButton
 *
 * Este é o botão padrão do sistema. Ele usa o Quasar por baixo
 * mas com props simplificadas para facilitar o uso.
 */
export interface BaseButtonProps {
  /** Texto que aparece dentro do botão */
  label?: string;

  /**
   * Cor do botão
   * @values primary, secondary, accent, positive, negative, warning, info, dark
   * @default primary
   */
  color?:
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'positive'
    | 'negative'
    | 'warning'
    | 'info'
    | 'dark';

  /**
   * Tamanho do botão
   * @values xs, sm, md, lg, xl
   * @default md
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  /** Se true, mostra apenas o contorno do botão (não preenchido) */
  outline?: boolean;

  /** Se true, remove o fundo do botão (apenas texto) */
  flat?: boolean;

  /** Se true, deixa o botão arredondado */
  rounded?: boolean;

  /** Se true, desabilita o botão (não pode clicar) */
  disabled?: boolean;

  /** Se true, mostra animação de loading */
  loading?: boolean;

  /** Ícone que aparece à esquerda do texto. Ex: 'add', 'edit', 'delete' */
  icon?: string;

  /** Ícone que aparece à direita do texto. Ex: 'arrow_forward' */
  iconRight?: string;

  /** Se true, o botão ocupa 100% da largura disponível */
  fullWidth?: boolean;

  /**
   * Tipo HTML do botão
   * @values button, submit, reset
   * @default button
   */
  type?: 'button' | 'submit' | 'reset';
}

const props = withDefaults(defineProps<BaseButtonProps>(), {
  color: 'primary',
  size: 'md',
  outline: false,
  flat: false,
  rounded: false,
  disabled: false,
  loading: false,
  fullWidth: false,
  type: 'button',
});

const emit = defineEmits<{
  click: [event: Event];
}>();

const buttonClass = computed(() => ({
  'full-width': props.fullWidth,
}));

const handleClick = (event: Event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};
</script>

<template>
  <q-btn
    :label="label"
    :color="color"
    :size="size"
    :outline="outline"
    :flat="flat"
    :rounded="rounded"
    :disable="disabled"
    :loading="loading"
    :icon="icon"
    :icon-right="iconRight"
    :type="type"
    :class="buttonClass"
    @click="handleClick"
  >
    <slot />
  </q-btn>
</template>

<style scoped lang="scss">
.full-width {
  width: 100%;
}
</style>
