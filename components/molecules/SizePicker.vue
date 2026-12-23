<script setup lang="ts">
// Beden seçici. unavailable: seçili renkte stoğu olmayan bedenler.
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ sizes: string[]; unavailable?: string[] }>(), { unavailable: () => [] })
const emit = defineEmits<{ 'open-guide': [] }>()
</script>

<template>
  <div class="size-picker">
    <div class="size-picker__head">
      <span class="size-picker__label">Beden</span>
      <button type="button" class="size-picker__guide" @click="emit('open-guide')">Beden Tablosu</button>
    </div>
    <div class="size-picker__list" role="group" aria-label="Beden seçimi">
      <AtomSizeChip
        v-for="s in sizes"
        :key="s"
        :label="s"
        :selected="s === model"
        :disabled="unavailable.includes(s)"
        @select="model = s"
      />
    </div>
  </div>
</template>

<style scoped>
.size-picker__head {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--space-2);
  font-size: var(--fs-sm);
}
.size-picker__guide {
  border: 0;
  background: none;
  padding: 0;
  text-decoration: underline;
  font-size: var(--fs-xs);
}
.size-picker__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
</style>
