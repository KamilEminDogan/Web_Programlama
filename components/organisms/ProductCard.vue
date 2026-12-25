<script setup lang="ts">
// Ürün kartı: kaydırılabilir görseller, sağ altta "+" (kart içinde beden listesi açar),
// altında ad + kalp ve fiyat + renk sayısı. compact: benzer ürünlerde kalp görselin üstünde.
import { useFavoritesStore } from '~/stores/favorites'
import type { ProductSummary } from '~/types'

const props = withDefaults(defineProps<{ product: ProductSummary; eager?: boolean; compact?: boolean }>(), { eager: false, compact: false })

const favorites = useFavoritesStore()
const toast = useToast()
const media = useMediaUrl()

const sizesOpen = ref(false)
/** Kartta ilk rengin görselleri gösterilir. */
const images = computed(() => props.product.images.filter((i) => i.color === props.product.images[0]?.color))
const isFav = computed(() => favorites.has(props.product.id))
const firstColor = computed(() => props.product.colors[0])
const moreColors = computed(() => props.product.colors.length - 1)

function toggleFavorite(): void {
  const added = favorites.toggle(props.product.id)
  toast.success(added ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerinizden çıkarıldı.')
}
</script>

<template>
  <article class="card" :class="{ 'card--compact': compact }">
    <div class="card__media">
      <NuxtLink :to="`/urun/${product.slug}`" class="card__link" :aria-label="product.name">
        <img
          v-for="(img, i) in images"
          :key="img.url"
          :src="media(img.url)"
          :alt="i === 0 ? img.alt : ''"
          class="card__img"
          :loading="eager && i === 0 ? 'eager' : 'lazy'"
          width="600"
          height="900"
        />
      </NuxtLink>
      <MoleculeFavoriteToggle v-if="compact" :active="isFav" variant="circle" size="sm" class="card__fav-top" @toggle="toggleFavorite" />
      <button type="button" class="card__plus" :aria-label="`${product.name}: beden seç ve sepete ekle`" @click="sizesOpen = true">
        <AtomIcon name="plus" :size="14" />
      </button>
      <Transition name="sizes"><OrganismQuickSizePanel v-if="sizesOpen" :slug="product.slug" @close="sizesOpen = false" /></Transition>
    </div>

    <div class="card__info">
      <div class="card__row">
        <NuxtLink :to="`/urun/${product.slug}`" class="card__name">{{ product.name }}</NuxtLink>
        <MoleculeFavoriteToggle v-if="!compact" :active="isFav" size="sm" class="card__fav" @toggle="toggleFavorite" />
      </div>
      <div class="card__row">
        <span class="card__price">
          <AtomPrice v-if="product.originalPrice" :value="product.originalPrice" variant="old" size="sm" />
          <AtomPrice :value="product.price" :variant="product.originalPrice ? 'sale' : 'current'" size="sm" />
        </span>
        <span v-if="firstColor && moreColors > 0" class="card__colors">
          <AtomColorSwatch :hex="firstColor.hex" :name="firstColor.name" size="xs" :interactive="false" />+{{ moreColors }}
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  min-width: 0;
}
.card__media {
  position: relative;
  overflow: hidden;
  background: var(--color-bg-soft);
}
.card__link {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.card__link::-webkit-scrollbar {
  display: none;
}
.card__img {
  flex: 0 0 100%;
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  scroll-snap-align: start;
}
.card__plus {
  position: absolute;
  right: 10px;
  bottom: 10px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: var(--color-text);
  transition: transform 0.3s;
}
.card__plus:hover {
  transform: scale(1.15);
}
.card .card__fav-top {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 24px;
  height: 24px;
}
.card__info {
  display: grid;
  gap: 8px;
  padding: 32px 0 24px;
}
.card__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-width: 0;
  height: 12px;
}
.card__name {
  overflow: hidden;
  color: #393741;
  font-size: 10px;
  font-weight: 400;
  line-height: 12px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.card .card__fav {
  width: 24px;
  height: 24px;
}
.card__price {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.card__price :deep(.price--old) {
  font-size: 10px;
}
.card__colors {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding-right: 7px;
  font-size: 10px;
}
.card--compact .card__info {
  padding-top: 10px;
}
@media (max-width: 767px) {
  .card__info {
    padding-top: 14px;
  }
}
.sizes-enter-active,
.sizes-leave-active {
  transition: transform 0.3s;
}
.sizes-enter-from,
.sizes-leave-to {
  transform: translateY(100%);
}
</style>
