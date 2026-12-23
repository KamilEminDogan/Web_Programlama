<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
withDefaults(defineProps<{ disabled?: boolean; invalid?: boolean }>(), { disabled: false, invalid: false })
</script>

<template>
  <label class="checkbox" :class="{ 'checkbox--disabled': disabled, 'checkbox--invalid': invalid }">
    <input v-model="model" type="checkbox" class="checkbox__input" :disabled="disabled" />
    <span class="checkbox__box" aria-hidden="true" />
    <span class="checkbox__label"><slot /></span>
  </label>
</template>

<style scoped>
.checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--space-2);
  cursor: pointer;
  font-size: var(--fs-sm);
  line-height: 18px;
}
.checkbox__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.checkbox__box {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border: 1px solid var(--color-text-muted);
  background: var(--color-bg);
}
.checkbox__input:checked + .checkbox__box {
  background: var(--color-primary)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3'%3E%3Cpath d='M5 12l5 5 9-10'/%3E%3C/svg%3E")
    center / 14px no-repeat;
  border-color: var(--color-primary);
}
.checkbox__input:focus-visible + .checkbox__box {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.checkbox--invalid .checkbox__box {
  border-color: var(--color-sale);
}
.checkbox--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
