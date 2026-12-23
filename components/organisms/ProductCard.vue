<script setup lang="ts">
// Listeleme ürün kartı — hedef sitedeki sade düzen:
//  görsel (üzerine gelince ikinci görsel) · sol altta etiket · sağ altta yuvarlak "+" (hızlı ekle)
//  altında: ÜRÜN ADI ........ ♡
//           fiyat ........... ■ +2
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'
import type { ProductSummary } from '~/types'

const props = withDefaults(defineProps<{ product: ProductSummary; eager?: boolean }>(), { eager: false })

const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()
const media = useMediaUrl()

const primary = computed(() => props.product.images[0])
const secondary = computed(() => props.product.images[1])
const percent = computed(() => discountPercent(props.product.originalPrice, props.product.price))
const badge = computed(() => (percent.value ? `%${percent.value} indirim` : props.product.tags.includes('yeni') ? 'Yeni' : ''))
const isFav = computed(() => favorites.has(props.product.id))
const firstColor = computed(() => props.product.colors[0])
const moreColors = computed(() => props.product.colors.length - 1)

function toggleFavorite(): void {
  const added = favorites.toggle(props.product.id)
  toast.success(added ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerinizden çıkarıldı.')
}
</script>

<template>
  <article class="card">
    <div class="card__media">
      <NuxtLink :to="`/urun/${product.slug}`" class="card__link" :aria-label="product.name">
        <img
          :src="media(primary?.url)"
          :alt="primary?.alt ?? product.name"
          class="card__img"
          :loading="eager ? 'eager' : 'lazy'"
          width="600"
          height="900"
        />
        <img
          v-if="secondary"
          :src="media(secondary.url)"
          alt=""
          aria-hidden="true"
          class="card__img card__img--hover"
          loading="lazy"
          width="600"
          height="900"
        />
      </NuxtLink>
      <span v-if="badge" class="card__badge">{{ badge }}</span>
      <AtomIconButton
        label="Hızlı ekle"
        variant="circle"
        size="sm"
        class="card__quick"
        @click="ui.openModal('quick-view', product.slug)"
      >
        <AtomIcon name="plus" :size="14" />
      </AtomIconButton>
    </div>

    <div class="card__info">
      <div class="card__row">
        <NuxtLink :to="`/urun/${product.slug}`" class="card__name">{{ product.name }}</NuxtLink>
        <MoleculeFavoriteToggle :active="isFav" size="sm" class="card__fav" @toggle="toggleFavorite" />
      </div>
      <div class="card__row">
        <span class="card__price">
          <AtomPrice v-if="product.originalPrice" :value="product.originalPrice" variant="old" size="sm" />
          <AtomPrice :value="product.price" :variant="product.originalPrice ? 'sale' : 'current'" size="sm" />
        </span>
        <span v-if="firstColor" class="card__colors">
          <AtomColorSwatch :hex="firstColor.hex" :name="firstColor.name" size="xs" shape="square" :interactive="false" />
          <span v-if="moreColors > 0">+{{ moreColors }}</span>
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.card__media {
  position: relative;
  overflow: hidden;
  background: var(--color-bg-soft);
}
.card__link {
  display: block;
}
.card__img {
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}
.card__img--hover {
  position: absolute;
  inset: 0;
  height: 100%;
  opacity: 0;
  transition: opacity 0.3s;
}
@media (hover: hover) {
  .card__link:hover .card__img--hover {
    opacity: 1;
  }
}
.card__badge {
  position: absolute;
  left: var(--space-2);
  bottom: var(--space-2);
  padding: 2px 6px;
  background: rgba(255, 255, 255, 0.92);
  font-size: var(--fs-xxs);
  font-weight: var(--fw-regular);
  text-transform: uppercase;
}
.card .card__quick {
  position: absolute;
  right: var(--space-2);
  bottom: var(--space-2);
  width: 26px;
  height: 26px;
  background: #fff;
  border: 1px solid var(--color-text);
}
.card__info {
  display: grid;
  gap: 2px;
  padding: var(--space-2) 0 var(--space-6);
  text-transform: uppercase;
}
.card__row {
  min-width: 0; /* dar ekranda satır kartı taşırmasın (sayfa yatay kaymasın) */
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 18px;
}
.card__name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: var(--fs-xxs);
  font-weight: var(--fw-regular);
}
.card .card__fav {
  width: 20px;
  height: 20px;
}
.card__price {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: var(--space-2);
  min-width: 0;
}
.card__price :deep(.price) {
  font-size: var(--fs-sm);
}
.card__price :deep(.price--old) {
  font-size: var(--fs-xxs);
}
.card__colors {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: var(--fs-xxs);
}
</style>
