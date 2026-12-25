<script setup lang="ts">
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ rows?: number; invalid?: boolean }>(), { rows: 4, invalid: false })
</script>

<template>
  <textarea
    v-model="model"
    :rows="rows"
    class="textarea"
    :class="{ 'textarea--invalid': invalid }"
    :aria-invalid="invalid || undefined"
  />
</template>

<style scoped>
.textarea {
  width: 100%;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  color: inherit;
  font: inherit;
  resize: vertical;
  outline: none;
}
.textarea:focus {
  border-color: var(--color-primary);
}
.textarea--invalid {
  border-color: var(--color-sale);
}
</style>
