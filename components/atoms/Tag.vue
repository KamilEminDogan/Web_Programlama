<script setup lang="ts">
// Seçili filtreler için kaldırılabilir etiket ("Siyah ×").
withDefaults(defineProps<{ removable?: boolean }>(), { removable: false })
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="tag">
    <slot />
    <button v-if="removable" type="button" class="tag__remove" aria-label="Kaldır" @click="emit('remove')">×</button>
  </span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  height: 28px;
  padding: 0 var(--space-2);
  border: 1px solid var(--color-border);
  font-size: var(--fs-xs);
}
.tag__remove {
  border: 0;
  background: none;
  padding: 0 2px;
  font-size: 16px;
  line-height: 1;
}
</style>
