<script setup lang="ts">
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ value: string; name: string; disabled?: boolean }>(), { disabled: false })
</script>

<template>
  <label class="radio" :class="{ 'radio--checked': model === value, 'radio--disabled': disabled }">
    <input v-model="model" type="radio" class="radio__input" :name="name" :value="value" :disabled="disabled" />
    <span class="radio__dot" aria-hidden="true" />
    <span class="radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.radio {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  font-size: var(--fs-sm);
}
.radio__input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.radio__dot {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border: 1px solid var(--color-text-muted);
  border-radius: 50%;
}
.radio--checked .radio__dot {
  border: 5px solid var(--color-primary);
}
.radio__input:focus-visible + .radio__dot {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.radio--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
