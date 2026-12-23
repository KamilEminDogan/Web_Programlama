<script setup lang="ts">
// Ürün galerisi. Seçili rengin görselleri gösterilir.
// Masaüstü (hedef sitedeki zikzak düzen, 2 sütun):
//   [görsel 1][ (boş: ürün bilgileri sayfada buraya yerleşir) ]
//   [  boş   ][görsel 2]
//   [görsel 3][görsel 4] …
// Mobil: yatay kaydırmalı (scroll-snap) + sayaç.
import type { ProductImage } from '~/types'

const props = defineProps<{ images: ProductImage[]; color: string; name: string }>()
const media = useMediaUrl()

const shown = computed(() => {
  const forColor = props.images.filter((i) => i.color === props.color)
  return forColor.length ? forColor : props.images
})

const track = ref<HTMLElement | null>(null)
const index = ref(0)

function onScroll(): void {
  const el = track.value
  if (!el) return
  index.value = Math.round(el.scrollLeft / el.clientWidth)
}

watch(
  () => props.color,
  () => {
    index.value = 0
    track.value?.scrollTo({ left: 0 })
  },
)
</script>

<template>
  <div class="gallery">
    <div ref="track" class="gallery__track" @scroll.passive="onScroll">
      <template v-for="(img, i) in shown" :key="img.url">
        <figure class="gallery__item">
          <img
            :src="media(img.url)"
            :alt="img.alt || `${name} ${i + 1}`"
            :loading="i < 2 ? 'eager' : 'lazy'"
            :fetchpriority="i === 0 ? 'high' : undefined"
            width="600"
            height="900"
          />
        </figure>
        <!-- Zikzak için masaüstünde 1. görselden sonra iki boş hücre -->
        <template v-if="i === 0">
          <span class="gallery__spacer" aria-hidden="true" />
          <span class="gallery__spacer" aria-hidden="true" />
        </template>
      </template>
    </div>
    <span class="gallery__counter" aria-hidden="true">{{ index + 1 }} / {{ shown.length }}</span>
  </div>
</template>

<style scoped>
.gallery {
  position: relative;
}
.gallery__track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.gallery__track::-webkit-scrollbar {
  display: none;
}
.gallery__item {
  flex: 0 0 100%;
  margin: 0;
  scroll-snap-align: start;
  background: var(--color-bg-soft);
}
.gallery__item img {
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.gallery__spacer {
  display: none;
  pointer-events: none;
}
.gallery__counter {
  position: absolute;
  right: var(--space-3);
  bottom: var(--space-3);
  padding: 2px var(--space-2);
  background: rgba(255, 255, 255, 0.9);
  font-size: var(--fs-xs);
}
@media (min-width: 1024px) {
  .gallery__track {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-1);
    overflow: visible;
  }
  .gallery__spacer {
    display: block;
  }
  .gallery__counter {
    display: none;
  }
}
</style>
