<script setup lang="ts">
import { computed } from 'vue';

export interface BaseInputProps {
  modelValue?: string | number | null;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  clearable?: boolean;
  outlined?: boolean;
  filled?: boolean;
  dense?: boolean;
  prefix?: string;
  suffix?: string;
  icon?: string;
  maxlength?: number;
}

const props = withDefaults(defineProps<BaseInputProps>(), {
  type: 'text',
  outlined: true,
  filled: false,
  dense: false,
  clearable: false,
  required: false,
  disabled: false,
  readonly: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number | null];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
}>();

const hasError = computed(() => !!props.error);

const rules = computed(() => {
  const validationRules = [];

  if (props.required) {
    validationRules.push((val: string) => (val && val.length > 0) || 'Campo obrigatório');
  }

  if (props.type === 'email') {
    validationRules.push((val: string) => {
      if (!val) return true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(val) || 'Email inválido';
    });
  }

  return validationRules;
});

const updateValue = (value: string | number | null) => {
  emit('update:modelValue', value);
};
</script>

<template>
  <q-input
    :model-value="modelValue"
    :label="label"
    :placeholder="placeholder"
    :type="type"
    :hint="hint"
    :error="hasError"
    :error-message="error"
    :disable="disabled"
    :readonly="readonly"
    :clearable="clearable"
    :outlined="outlined"
    :filled="filled"
    :dense="dense"
    :prefix="prefix"
    :suffix="suffix"
    :maxlength="maxlength"
    :rules="rules"
    @update:model-value="updateValue"
    @focus="(evt: Event) => emit('focus', evt as FocusEvent)"
    @blur="(evt: Event) => emit('blur', evt as FocusEvent)"
  >
    <template v-if="icon" #prepend>
      <q-icon :name="icon" />
    </template>
  </q-input>
</template>
