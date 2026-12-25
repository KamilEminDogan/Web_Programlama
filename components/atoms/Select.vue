<script setup lang="ts">
import type { SelectOption } from '~/types'

const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ options: SelectOption[]; placeholder?: string; invalid?: boolean; size?: 'sm' | 'md' }>(), {
  placeholder: undefined,
  invalid: false,
  size: 'md',
})
</script>

<template>
  <select v-model="model" class="select" :class="[`select--${size}`, { 'select--invalid': invalid }]">
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option v-for="o in options" :key="o.value" :value="o.value" :disabled="o.disabled">{{ o.label }}</option>
  </select>
</template>

<style scoped>
.select {
  width: 100%;
  padding: 0 32px 0 var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-bg)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")
    right 8px center / 16px no-repeat;
  appearance: none;
  color: inherit;
  font: inherit;
  font-size: var(--fs-sm);
  cursor: pointer;
  outline: none;
}
.select--md {
  height: 44px;
}
.select--sm {
  height: 32px;
}
.select:focus {
  border-color: var(--color-primary);
}
.select--invalid {
  border-color: var(--color-sale);
}
</style>
