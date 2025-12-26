<script setup lang="ts">
import { ref } from 'vue';
import { logEvent } from 'histoire/client';
import BaseModal from '../../components/base/BaseModal.vue';
import BaseButton from '../../components/base/BaseButton.vue';

const showDefault = ref(false);
const showPersistent = ref(false);
const showWithActions = ref(false);
const showMaximized = ref(false);
const showFullWidth = ref(false);

// Form fields
const formName = ref('');
const formEmail = ref('');
const formPosition = ref('');
const formDepartment = ref('');
</script>

<template>
  <Story title="Base/BaseModal" :layout="{ type: 'single', iframe: false }">
    <Variant title="Default Modal">
      <BaseButton label="Abrir Modal Padrão" @click="showDefault = true" />
      <BaseModal v-model="showDefault" title="Modal Padrão">
        <p>Este é um modal simples com conteúdo básico.</p>
        <p>Você pode clicar fora dele para fechar ou no X no canto superior direito.</p>
      </BaseModal>
    </Variant>

    <Variant title="Persistent Modal">
      <BaseButton label="Abrir Modal Persistente" @click="showPersistent = true" />
      <BaseModal v-model="showPersistent" title="Modal Persistente" :persistent="true">
        <p>Este modal não pode ser fechado clicando fora dele.</p>
        <p>Você deve usar o botão X ou o botão de ação para fechar.</p>
        <template #actions="{ close }">
          <BaseButton label="Fechar" flat @click="close" />
        </template>
      </BaseModal>
    </Variant>

    <Variant title="With Actions">
      <BaseButton label="Abrir Modal com Ações" @click="showWithActions = true" />
      <BaseModal v-model="showWithActions" title="Confirmação">
        <p>Você tem certeza que deseja realizar esta ação?</p>
        <p>Esta ação não pode ser desfeita.</p>
        <template #actions="{ close }">
          <BaseButton
            label="Cancelar"
            flat
            @click="
              close();
              logEvent('click', { action: 'Cancelar' });
            "
          />
          <BaseButton
            label="Confirmar"
            color="primary"
            @click="
              close();
              logEvent('click', { action: 'Confirmar' });
            "
          />
        </template>
      </BaseModal>
    </Variant>

    <Variant title="Maximized">
      <BaseButton label="Abrir Modal Maximizado" @click="showMaximized = true" />
      <BaseModal v-model="showMaximized" title="Modal Maximizado" :maximized="true">
        <p>Este modal ocupa toda a tela.</p>
        <p>Útil para formulários extensos ou visualizações detalhadas.</p>
        <template #actions="{ close }">
          <BaseButton label="Fechar" @click="close" />
        </template>
      </BaseModal>
    </Variant>

    <Variant title="Full Width">
      <BaseButton label="Abrir Modal Largura Completa" @click="showFullWidth = true" />
      <BaseModal v-model="showFullWidth" title="Modal Largura Completa" :full-width="true">
        <p>Este modal usa toda a largura disponível da tela.</p>
        <div style="background: #f0f0f0; padding: 20px; margin-top: 20px">
          <p>Conteúdo que aproveita toda a largura.</p>
        </div>
      </BaseModal>
    </Variant>

    <Variant title="Custom Header">
      <BaseButton label="Abrir Modal Header Custom" @click="showDefault = true" />
      <BaseModal v-model="showDefault">
        <template #header>
          <div style="display: flex; align-items: center; gap: 12px">
            <q-icon name="info" size="24px" color="primary" />
            <span class="text-h6">Cabeçalho Customizado</span>
          </div>
        </template>
        <p>Este modal tem um cabeçalho personalizado com ícone.</p>
      </BaseModal>
    </Variant>

    <Variant title="No Close Button">
      <BaseButton label="Sem Botão Fechar" @click="showWithActions = true" />
      <BaseModal v-model="showWithActions" title="Sem X" :show-close="false">
        <p>Este modal não tem o botão X no canto superior direito.</p>
        <template #actions="{ close }">
          <BaseButton label="OK" @click="close" />
        </template>
      </BaseModal>
    </Variant>

    <Variant title="Form Example">
      <BaseButton label="Abrir Formulário" color="primary" @click="showWithActions = true" />
      <BaseModal
        v-model="showWithActions"
        title="Novo Funcionário"
        :persistent="true"
        max-width="500px"
      >
        <div style="display: flex; flex-direction: column; gap: 16px">
          <q-input v-model="formName" outlined label="Nome Completo" />
          <q-input v-model="formEmail" outlined label="Email" type="email" />
          <q-input v-model="formPosition" outlined label="Cargo" />
          <q-select
            v-model="formDepartment"
            outlined
            label="Departamento"
            :options="['TI', 'RH', 'Financeiro']"
          />
        </div>
        <template #actions="{ close }">
          <BaseButton label="Cancelar" flat @click="close" />
          <BaseButton
            label="Salvar"
            color="primary"
            @click="
              close();
              logEvent('click', { action: 'Salvar' });
            "
          />
        </template>
      </BaseModal>
    </Variant>
  </Story>
</template>
