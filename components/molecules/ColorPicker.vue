<script setup lang="ts">
import type { ProductColor } from '~/types'

const model = defineModel<string>({ default: '' })
const props = defineProps<{ colors: ProductColor[] }>()
const selectedName = computed(() => props.colors.find((c) => c.code === model.value)?.name ?? '')
</script>

<template>
  <div class="color-picker">
    <p class="color-picker__label">
      Renk: <strong>{{ selectedName }}</strong>
    </p>
    <div class="color-picker__list" role="group" aria-label="Renk seçimi">
      <AtomColorSwatch
        v-for="c in colors"
        :key="c.code"
        :hex="c.hex"
        :name="c.name"
        :selected="c.code === model"
        @select="model = c.code"
      />
    </div>
  </div>
</template>

<style scoped>
.color-picker__label {
  margin: 0 0 var(--space-2);
  font-size: var(--fs-sm);
}
.color-picker__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
</style>
