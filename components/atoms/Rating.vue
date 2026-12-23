<script setup lang="ts">
// 0–5 arası puanı yıldızlarla gösterir; kesirli puanlar kısmi dolu yıldız olarak çizilir.
const props = withDefaults(defineProps<{ value: number; size?: number }>(), { size: 14 })
const percent = computed(() => `${Math.max(0, Math.min(5, props.value)) * 20}%`)
const STAR = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z'
</script>

<template>
  <span class="rating" role="img" :aria-label="`5 üzerinden ${value} puan`">
    <span class="rating__row rating__row--empty">
      <svg v-for="i in 5" :key="i" :width="size" :height="size" viewBox="0 0 24 24"><path :d="STAR" /></svg>
    </span>
    <span class="rating__row rating__row--full" :style="{ width: percent }">
      <svg v-for="i in 5" :key="i" :width="size" :height="size" viewBox="0 0 24 24"><path :d="STAR" /></svg>
    </span>
  </span>
</template>

<style scoped>
.rating {
  position: relative;
  display: inline-block;
  line-height: 0;
}
.rating__row {
  display: inline-flex;
  white-space: nowrap;
}
.rating__row--empty {
  fill: #d6d6d6;
}
.rating__row--full {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  fill: #f5a623;
}
.rating svg {
  flex-shrink: 0;
}
</style>
