<script setup lang="ts">
import { ref } from 'vue';
import { logEvent } from 'histoire/client';
import BaseInput from '../../components/base/BaseInput.vue';

const textValue = ref('');
const emailValue = ref('');
const passwordValue = ref('');
const numberValue = ref<number | null>(null);
const withIcon = ref('');
const withPrefix = ref('');
</script>

<template>
  <Story title="Base/BaseInput" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Default">
      <BaseInput
        v-model="textValue"
        label="Nome"
        placeholder="Digite seu nome"
        @focus="logEvent('Focus', $event)"
      />
    </Variant>

    <Variant title="With Hint">
      <BaseInput label="Username" placeholder="Digite seu username" hint="Mínimo 3 caracteres" />
    </Variant>

    <Variant title="Email">
      <BaseInput v-model="emailValue" label="Email" type="email" placeholder="exemplo@email.com" />
    </Variant>

    <Variant title="Password">
      <BaseInput
        v-model="passwordValue"
        label="Senha"
        type="password"
        placeholder="Digite sua senha"
      />
    </Variant>

    <Variant title="Number">
      <BaseInput v-model="numberValue" label="Idade" type="number" placeholder="Digite sua idade" />
    </Variant>

    <Variant title="Required">
      <BaseInput
        label="Campo Obrigatório"
        placeholder="Este campo é obrigatório"
        :required="true"
      />
    </Variant>

    <Variant title="With Error">
      <BaseInput
        label="Email com Erro"
        type="email"
        model-value="email-invalido"
        error="Este email já está em uso"
      />
    </Variant>

    <Variant title="Disabled">
      <BaseInput label="Campo Desabilitado" model-value="Valor desabilitado" :disabled="true" />
    </Variant>

    <Variant title="Readonly">
      <BaseInput label="Campo Readonly" model-value="Apenas leitura" :readonly="true" />
    </Variant>

    <Variant title="Clearable">
      <BaseInput
        v-model="textValue"
        label="Com botão limpar"
        placeholder="Digite algo"
        :clearable="true"
      />
    </Variant>

    <Variant title="With Icon">
      <BaseInput v-model="withIcon" label="Buscar" placeholder="Digite para buscar" icon="search" />
    </Variant>

    <Variant title="With Prefix">
      <BaseInput v-model="withPrefix" label="Website" placeholder="seusite.com" prefix="https://" />
    </Variant>

    <Variant title="With Suffix">
      <BaseInput label="Salário" type="number" placeholder="0.00" prefix="R$" suffix=",00" />
    </Variant>

    <Variant title="Filled">
      <BaseInput
        label="Input Filled"
        placeholder="Estilo preenchido"
        :filled="true"
        :outlined="false"
      />
    </Variant>

    <Variant title="Dense">
      <BaseInput label="Input Compacto" placeholder="Versão compacta" :dense="true" />
    </Variant>

    <Variant title="Max Length">
      <BaseInput
        label="Username"
        placeholder="Máximo 10 caracteres"
        :maxlength="10"
        hint="Máximo 10 caracteres"
      />
    </Variant>
  </Story>
</template>
