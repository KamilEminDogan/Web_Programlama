<script setup lang="ts">
const model = defineModel<number>({ default: 1 })
const props = withDefaults(defineProps<{ min?: number; max?: number; size?: 'sm' | 'md' }>(), {
  min: 1,
  max: 10,
  size: 'md',
})

function change(delta: number): void {
  model.value = Math.min(props.max, Math.max(props.min, model.value + delta))
}
</script>

<template>
  <div class="qty" :class="`qty--${size}`">
    <AtomIconButton label="Azalt" size="sm" :disabled="model <= min" @click="change(-1)">
      <AtomIcon name="minus" :size="16" />
    </AtomIconButton>
    <span class="qty__value" aria-live="polite">{{ model }}</span>
    <AtomIconButton label="Artır" size="sm" :disabled="model >= max" @click="change(1)">
      <AtomIcon name="plus" :size="16" />
    </AtomIconButton>
  </div>
</template>

<style scoped>
.qty {
  display: inline-flex;
  align-items: center;
  padding: 0 var(--space-2);
  border: 1px solid var(--color-border);
}
.qty--md {
  height: 44px;
}
.qty--sm {
  height: 32px;
}
.qty__value {
  min-width: 28px;
  text-align: center;
  font-size: var(--fs-sm);
  font-weight: 600;
}
.qty :deep(button:disabled) {
  opacity: 0.35;
  cursor: not-allowed;
}
</style>
