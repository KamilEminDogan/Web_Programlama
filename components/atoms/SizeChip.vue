<script setup lang="ts">
// Beden seçimi kutucuğu. Stokta yoksa üstü çizili ve seçilemez.
withDefaults(defineProps<{ label: string; selected?: boolean; disabled?: boolean }>(), {
  selected: false,
  disabled: false,
})
const emit = defineEmits<{ select: [] }>()
</script>

<template>
  <button
    type="button"
    class="size-chip"
    :class="{ 'size-chip--selected': selected, 'size-chip--disabled': disabled }"
    :disabled="disabled"
    :aria-pressed="selected"
    @click="emit('select')"
  >
    {{ label }}
  </button>
</template>

<style scoped>
.size-chip {
  min-width: 48px;
  height: 40px;
  padding: 0 var(--space-3);
  border-radius: var(--radius);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  font-size: var(--fs-sm);
}
.size-chip:hover:not(:disabled) {
  border-color: var(--color-primary);
}
.size-chip--selected {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-on-primary);
}
.size-chip--disabled {
  color: var(--color-text-muted);
  text-decoration: line-through;
  cursor: not-allowed;
  background: var(--color-bg-soft);
}
</style>
