<script setup lang="ts">
// Kök eleman <input> olduğu için @focus, @keydown, autocomplete gibi
// ek nitelikler doğrudan input'a geçer.
const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    type?: 'text' | 'email' | 'password' | 'tel' | 'search' | 'number'
    invalid?: boolean
    size?: 'md' | 'lg'
  }>(),
  { type: 'text', invalid: false, size: 'md' },
)
</script>

<template>
  <input
    v-model="model"
    :type="type"
    class="input"
    :class="[`input--${size}`, { 'input--invalid': invalid }]"
    :aria-invalid="invalid || undefined"
  />
</template>

<style scoped>
.input {
  width: 100%;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-bg);
  color: var(--color-text);
  font-family: inherit;
  font-size: var(--fs-md);
  outline: none;
  transition: border-color 0.15s;
}
.input--md {
  height: 44px;
}
.input--lg {
  height: 52px;
}
.input:focus {
  border-color: var(--color-primary);
}
.input--invalid {
  border-color: var(--color-sale);
}
.input::placeholder {
  color: var(--color-text-muted);
}
</style>
