<script setup lang="ts">
import type { IconName } from '~/types'

withDefaults(defineProps<{ icon?: IconName; title: string; text?: string }>(), { icon: 'info', text: undefined })
</script>

<template>
  <div class="empty">
    <AtomIcon :name="icon" :size="40" class="empty__icon" />
    <p class="empty__title">{{ title }}</p>
    <p v-if="text" class="empty__text">{{ text }}</p>
    <div v-if="$slots.default" class="empty__actions"><slot /></div>
  </div>
</template>

<style scoped>
.empty {
  display: grid;
  justify-items: center;
  gap: var(--space-2);
  padding: var(--space-12) var(--space-4);
  text-align: center;
}
.empty__icon {
  color: var(--color-text-muted);
}
.empty__title {
  margin: 0;
  font-weight: 700;
}
.empty__text {
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}
.empty__actions {
  margin-top: var(--space-4);
}
</style>
