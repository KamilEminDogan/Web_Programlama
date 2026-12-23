<script setup lang="ts">
// Hızlı ekle / hızlı önizleme penceresi: ürün kartındaki "+" düğmesi açar.
// Ürün detayı tıklanınca istemcide çekilir; renk ve beden seçilip doğrudan sepete eklenir.
import { useUiStore } from '~/stores/ui'
import type { ApiResponse, Product } from '~/types'

const ui = useUiStore()
const { $api } = useNuxtApp()
const media = useMediaUrl()
const { addToCart } = useCart()

const isOpen = computed(() => ui.activeModal === 'quick-view' && !!ui.modalPayload)
const product = ref<Product | null>(null)
const loading = ref(false)
const failed = ref(false)
const color = ref('')
const size = ref('')

watch(
  () => (isOpen.value ? ui.modalPayload : null),
  async (slug) => {
    if (!slug) return
    loading.value = true
    failed.value = false
    product.value = null
    size.value = ''
    try {
      const res = await $api<ApiResponse<Product>>(`/api/products/${slug}`)
      product.value = res.data
      const inStock = res.data.colors.find((c) => res.data.variants.some((v) => v.color === c.code && v.stock > 0))
      color.value = inStock?.code ?? res.data.colors[0]?.code ?? ''
    } catch {
      failed.value = true
    } finally {
      loading.value = false
    }
  },
)

const image = computed(() => product.value?.images.find((i) => i.color === color.value) ?? product.value?.images[0])
const colorName = computed(() => product.value?.colors.find((c) => c.code === color.value)?.name ?? '')
const sizes = computed(() =>
  (product.value?.sizes ?? []).map((s) => {
    const v = product.value?.variants.find((x) => x.color === color.value && x.size === s)
    return { size: s, stock: v?.stock ?? 0 }
  }),
)

watch(color, () => (size.value = ''))

function add(s: string): void {
  if (!product.value) return
  size.value = s
  addToCart({ product: product.value, color: color.value, size: s })
}
</script>

<template>
  <MoleculeModal :open="isOpen" title="Hızlı Ekle" size="lg" @close="ui.closeModal()">
    <div v-if="loading" class="qa__loading"><AtomSpinner /></div>
    <MoleculeEmptyState v-else-if="failed" icon="info" title="Ürün yüklenemedi" />
    <div v-else-if="product" class="qa">
      <img :src="media(image?.url)" :alt="product.name" class="qa__img" />
      <div class="qa__info">
        <h3 class="qa__name">{{ product.name }}</h3>
        <MoleculeProductPrice :price="product.price" :original-price="product.originalPrice" :show-percent="false" />

        <p class="qa__label">Seçilen renk: <strong>{{ colorName }}</strong></p>
        <div class="qa__colors">
          <AtomColorSwatch
            v-for="c in product.colors"
            :key="c.code"
            :hex="c.hex"
            :name="c.name"
            shape="square"
            :selected="c.code === color"
            @select="color = c.code"
          />
        </div>

        <p class="qa__label">Beden seçiniz</p>
        <div class="qa__sizes">
          <AtomSizeChip
            v-for="s in sizes"
            :key="s.size"
            :label="s.size"
            :disabled="s.stock <= 0"
            :selected="s.size === size"
            @select="add(s.size)"
          />
        </div>
        <p class="qa__hint">Bedene tıklayınca ürün sepete eklenir.</p>

        <NuxtLink :to="`/urun/${product.slug}`" class="qa__detail" @click="ui.closeModal()">Ürün detayına git</NuxtLink>
      </div>
    </div>
  </MoleculeModal>
</template>

<style scoped>
.qa__loading {
  display: grid;
  place-items: center;
  min-height: 240px;
}
.qa {
  display: grid;
  gap: var(--space-6);
  text-transform: uppercase;
}
.qa__img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  background: var(--color-bg-soft);
}
.qa__info {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}
.qa__name {
  margin: 0;
  font-size: var(--fs-lg);
  font-weight: var(--fw-light);
}
.qa__label {
  margin: var(--space-2) 0 0;
  font-size: var(--fs-xs);
}
.qa__label strong {
  font-weight: var(--fw-medium);
}
.qa__colors,
.qa__sizes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.qa__hint {
  margin: 0;
  font-size: var(--fs-xxs);
  color: var(--color-text-muted);
  text-transform: none;
}
.qa__detail {
  margin-top: var(--space-4);
  font-size: var(--fs-xs);
  text-decoration: underline;
}
@media (min-width: 768px) {
  .qa {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
