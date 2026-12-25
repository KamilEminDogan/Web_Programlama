<script setup lang="ts">
// Yıldızla puan seçimi (1–5). 0: henüz seçilmedi.
const model = defineModel<number>({ default: 0 })
</script>

<template>
  <div class="rating-input" role="radiogroup" aria-label="Puanınız">
    <button
      v-for="n in 5"
      :key="n"
      type="button"
      role="radio"
      class="rating-input__star"
      :class="{ 'rating-input__star--on': n <= model }"
      :aria-checked="n === model"
      :aria-label="`${n} yıldız`"
      @click="model = n"
    >
      <AtomIcon name="star" :size="28" />
    </button>
  </div>
</template>

<style scoped>
.rating-input {
  display: flex;
}
.rating-input__star {
  padding: 2px;
  border: 0;
  background: none;
  color: var(--color-text-muted);
}
.rating-input__star--on {
  color: var(--color-accent);
}
.rating-input__star--on :deep(path) {
  fill: currentColor;
}
</style>
