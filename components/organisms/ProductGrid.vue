<script setup lang="ts">
// Ürün ızgarası. Görünümler:
//   editorial: 1 büyük + 2 yarım ürün, tekrarlanır (varsayılan)
//   2: iki sütun · 4: dört sütun (mobilde hepsi iki sütun)
import type { GridView, ProductSummary } from '~/types'

withDefaults(defineProps<{ products: ProductSummary[]; loading?: boolean; skeletonCount?: number; view?: GridView }>(), {
  loading: false,
  skeletonCount: 8,
  view: 4,
})
</script>

<template>
  <div v-if="loading" class="grid" :class="`grid--${view}`" aria-busy="true">
    <div v-for="i in skeletonCount" :key="i" class="grid__item grid__skeleton">
      <AtomSkeleton aspect="2 / 3" />
      <AtomSkeleton width="80%" height="12px" />
      <AtomSkeleton width="30%" height="12px" />
    </div>
  </div>
  <slot v-else-if="!products.length" name="empty">
    <MoleculeEmptyState icon="search" title="Ürün bulunamadı" text="Filtreleri değiştirerek tekrar deneyin." />
  </slot>
  <div v-else class="grid" :class="`grid--${view}`">
    <OrganismProductCard v-for="(p, i) in products" :key="p.id" :product="p" :eager="i < 3" class="grid__item" />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: var(--space-2);
}
.grid__skeleton {
  display: grid;
  gap: var(--space-2);
  padding-bottom: var(--space-6);
}
.grid--editorial .grid__item:nth-child(3n + 1) {
  grid-column: 1 / -1;
}
@media (min-width: 768px) {
  .grid {
    column-gap: 16px;
  }
}
@media (min-width: 1024px) {
  .grid--4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
