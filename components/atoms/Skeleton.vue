<script setup lang="ts">
// Yükleme iskeleti. aspect verilirse genişliğe göre yükseklik alır (ürün görseli 2/3 gibi).
withDefaults(defineProps<{ width?: string; height?: string; aspect?: string }>(), {
  width: '100%',
  height: '1em',
  aspect: undefined,
})
</script>

<template>
  <span
    class="skeleton"
    aria-hidden="true"
    :style="aspect ? { width, aspectRatio: aspect } : { width, height }"
  />
</template>

<style scoped>
.skeleton {
  display: block;
  background: linear-gradient(90deg, #eee 25%, #f6f6f6 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
}
@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}
</style>
