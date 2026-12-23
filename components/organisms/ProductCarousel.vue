<script setup lang="ts">
// Yatay kaydırmalı ürün şeridi (benzer ürünler, öneriler). Masaüstünde ok düğmeleri.
import type { ProductSummary } from '~/types'

defineProps<{ title: string; products: ProductSummary[] }>()

const track = ref<HTMLElement | null>(null)
function scroll(dir: 1 | -1): void {
  const el = track.value
  if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
}
</script>

<template>
  <section v-if="products.length" class="carousel">
    <header class="carousel__head">
      <h2 class="carousel__title">{{ title }}</h2>
      <div class="carousel__nav">
        <AtomIconButton label="Önceki ürünler" @click="scroll(-1)"><AtomIcon name="chevron-left" /></AtomIconButton>
        <AtomIconButton label="Sonraki ürünler" @click="scroll(1)"><AtomIcon name="chevron-right" /></AtomIconButton>
      </div>
    </header>
    <div ref="track" class="carousel__track">
      <div v-for="p in products" :key="p.id" class="carousel__item">
        <OrganismProductCard :product="p" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.carousel {
  margin-top: var(--space-12);
}
.carousel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
}
.carousel__title {
  margin: 0;
  font-size: var(--fs-md);
  font-weight: var(--fw-light);
  text-transform: uppercase;
}
.carousel__nav {
  display: none;
}
.carousel__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 45%;
  gap: var(--space-2);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.carousel__track::-webkit-scrollbar {
  display: none;
}
.carousel__item {
  scroll-snap-align: start;
}
@media (min-width: 768px) {
  .carousel__track {
    grid-auto-columns: 30%;
    gap: var(--space-4);
  }
}
@media (min-width: 1024px) {
  .carousel__nav {
    display: flex;
  }
  .carousel__track {
    grid-auto-columns: calc((100% - 3 * var(--space-4)) / 4);
  }
}
</style>
