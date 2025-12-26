<script setup lang="ts">
/**
 * IMPORTAÇÕES
 *
 * - logEvent: Função do Histoire que mostra no console quando você clica no botão
 *   É útil para testar se os eventos estão funcionando
 *
 * - BaseButton: O componente que vamos documentar
 */
import { logEvent } from 'histoire/client';
import BaseButton from '../../components/base/BaseButton.vue';
</script>

<template>
  <!--
    STORY: Define uma história (documentação) de um componente

    - title: Nome que aparece no menu do Histoire (Base/BaseButton)
    - layout: Como organizar as variantes na tela
      - type: 'grid' = em grade, 'single' = uma por vez
      - width: largura de cada item
  -->
  <Story title="Base/BaseButton" :layout="{ type: 'grid', width: 300 }">
    <!--
      VARIANT: Cada variante mostra o componente de um jeito diferente
      É como mostrar "o botão normal", "o botão desabilitado", etc.

      Por que criar variantes?
      - Para mostrar TODAS as possibilidades do componente
      - Para garantir que todas as props funcionam
      - Para servir de exemplo de uso
    -->

    <!-- Variante 1: Botão primário (padrão, cor azul) -->
    <Variant title="Primary">
      <BaseButton label="Primary Button" @click="logEvent('Primary clicked', $event)" />
    </Variant>

    <!-- Variante 2: Botão secundário (cor cinza) -->
    <Variant title="Secondary">
      <BaseButton
        label="Secondary Button"
        color="secondary"
        @click="logEvent('Secondary clicked', $event)"
      />
    </Variant>

    <!-- Variante 3: Botão de sucesso (cor verde) -->
    <Variant title="Positive">
      <BaseButton
        label="Success Button"
        color="positive"
        @click="logEvent('Positive clicked', $event)"
      />
    </Variant>

    <!-- Variante 4: Botão de perigo (cor vermelha) -->
    <Variant title="Negative">
      <BaseButton
        label="Danger Button"
        color="negative"
        @click="logEvent('Negative clicked', $event)"
      />
    </Variant>

    <!-- Variante 5: Botão de aviso (cor laranja) -->
    <Variant title="Warning">
      <BaseButton
        label="Warning Button"
        color="warning"
        @click="logEvent('Warning clicked', $event)"
      />
    </Variant>

    <!-- Variante 6: Botão com borda (sem preenchimento) -->
    <Variant title="Outline">
      <BaseButton label="Outline Button" outline @click="logEvent('Outline clicked', $event)" />
    </Variant>

    <!-- Variante 7: Botão flat (sem borda, sem preenchimento) -->
    <Variant title="Flat">
      <BaseButton label="Flat Button" flat @click="logEvent('Flat clicked', $event)" />
    </Variant>

    <!-- Variante 8: Botão com cantos arredondados -->
    <Variant title="Rounded">
      <BaseButton label="Rounded Button" rounded @click="logEvent('Rounded clicked', $event)" />
    </Variant>

    <!-- Variante 9: Botão com ícone à esquerda -->
    <Variant title="With Icon">
      <BaseButton label="Add" icon="add" @click="logEvent('Icon button clicked', $event)" />
    </Variant>

    <!-- Variante 10: Botão com ícone à direita -->
    <Variant title="Icon Right">
      <BaseButton
        label="Next"
        icon-right="arrow_forward"
        @click="logEvent('Icon right clicked', $event)"
      />
    </Variant>

    <!-- Variante 11: Botão em estado de carregamento (loading) -->
    <Variant title="Loading">
      <BaseButton label="Loading" :loading="true" />
    </Variant>

    <!-- Variante 12: Botão desabilitado (não pode clicar) -->
    <Variant title="Disabled">
      <BaseButton label="Disabled" :disabled="true" />
    </Variant>

    <!-- Variante 13: Todos os tamanhos disponíveis -->
    <Variant title="Sizes">
      <div style="display: flex; flex-direction: column; gap: 12px">
        <BaseButton label="Extra Small" size="xs" />
        <BaseButton label="Small" size="sm" />
        <BaseButton label="Medium (Default)" size="md" />
        <BaseButton label="Large" size="lg" />
        <BaseButton label="Extra Large" size="xl" />
      </div>
    </Variant>

    <!-- Variante 14: Botão que ocupa toda a largura disponível -->
    <Variant title="Full Width">
      <BaseButton
        label="Full Width Button"
        :full-width="true"
        @click="logEvent('Full width clicked', $event)"
      />
    </Variant>
  </Story>
</template>

<style scoped>
/**
 * ESTILOS
 *
 * Aqui você pode colocar estilos CSS específicos para a documentação
 * (não afeta o componente real, só como ele aparece no Histoire)
 */
</style>
