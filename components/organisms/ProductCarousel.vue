<script setup lang="ts">
// "İlginizi çekebilir" bölümü: masaüstünde altılı küçük kartlar, mobilde yatay kaydırma.
import type { ProductSummary } from '~/types'

defineProps<{ title: string; products: ProductSummary[] }>()
</script>

<template>
  <section v-if="products.length" class="related">
    <h2 class="related__title">{{ title }}</h2>
    <div class="related__track">
      <OrganismProductCard v-for="p in products" :key="p.id" :product="p" compact class="related__item" />
    </div>
  </section>
</template>

<style scoped>
.related {
  margin-top: 50px;
}
.related__title {
  margin: 0 0 24px;
  font-size: 14px;
  font-weight: 400;
}
.related__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 45%;
  gap: 4px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}
.related__item {
  scroll-snap-align: start;
}
@media (min-width: 1024px) {
  .related__track {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    grid-auto-flow: row;
    overflow: visible;
  }
}
</style>
