<script setup lang="ts">
import { computed } from 'vue';

export interface BaseModalProps {
  modelValue: boolean;
  title?: string;
  persistent?: boolean;
  maximized?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
  position?: 'standard' | 'top' | 'right' | 'bottom' | 'left';
  showClose?: boolean;
  maxWidth?: string;
}

const props = withDefaults(defineProps<BaseModalProps>(), {
  persistent: false,
  maximized: false,
  fullWidth: false,
  fullHeight: false,
  position: 'standard',
  showClose: true,
  maxWidth: '700px',
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  show: [];
  hide: [];
}>();

const isOpen = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
});

const cardStyle = computed(() => ({
  maxWidth: props.fullWidth ? '100%' : props.maxWidth,
}));

const handleShow = () => {
  emit('show');
};

const handleHide = () => {
  emit('hide');
};

const close = () => {
  isOpen.value = false;
};

defineExpose({ close });
</script>

<template>
  <q-dialog
    v-model="isOpen"
    :persistent="persistent"
    :maximized="maximized"
    :full-width="fullWidth"
    :full-height="fullHeight"
    :position="position"
    @show="handleShow"
    @hide="handleHide"
  >
    <q-card :style="cardStyle">
      <!-- Header -->
      <q-card-section v-if="title || $slots.header || showClose" class="row items-center q-pb-none">
        <div class="text-h6">
          <slot name="header">
            {{ title }}
          </slot>
        </div>
        <q-space />
        <q-btn v-if="showClose" icon="close" flat round dense @click="close" />
      </q-card-section>

      <!-- Content -->
      <q-card-section class="q-pt-md">
        <slot />
      </q-card-section>

      <!-- Actions -->
      <q-card-actions v-if="$slots.actions" align="right">
        <slot name="actions" :close="close" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>
